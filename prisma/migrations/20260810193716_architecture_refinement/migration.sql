-- CreateEnum
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');

-- AlterTable
ALTER TABLE "Achievement" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "Certification" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "slug" TEXT,
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "ContactInquiry" ADD COLUMN     "isSpam" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "spamScore" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "Experience" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "LabEntry" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "contentStatus" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "Skill" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- AlterTable
ALTER TABLE "Testimonial" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "publishedAt" TIMESTAMP(3),
ADD COLUMN     "serviceId" TEXT,
ADD COLUMN     "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT';

-- CreateTable
CREATE TABLE "ProjectSkill" (
    "projectId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "contextLevel" "SkillLevel" NOT NULL,
    "context" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ProjectSkill_pkey" PRIMARY KEY ("projectId","skillId")
);

-- CreateTable
CREATE TABLE "ExperienceSkill" (
    "experienceId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "contextLevel" "SkillLevel" NOT NULL,
    "context" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ExperienceSkill_pkey" PRIMARY KEY ("experienceId","skillId")
);

-- CreateTable
CREATE TABLE "CertificationSkill" (
    "certificationId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "contextLevel" "SkillLevel" NOT NULL,

    CONSTRAINT "CertificationSkill_pkey" PRIMARY KEY ("certificationId","skillId")
);

-- CreateTable
CREATE TABLE "LabSkill" (
    "labEntryId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "contextLevel" "SkillLevel" NOT NULL,
    "context" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "LabSkill_pkey" PRIMARY KEY ("labEntryId","skillId")
);

-- CreateTable
CREATE TABLE "ServiceSkill" (
    "serviceId" TEXT NOT NULL,
    "skillId" TEXT NOT NULL,
    "contextLevel" "SkillLevel" NOT NULL,
    "context" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ServiceSkill_pkey" PRIMARY KEY ("serviceId","skillId")
);

-- CreateIndex
CREATE INDEX "ProjectSkill_projectId_idx" ON "ProjectSkill"("projectId");

-- CreateIndex
CREATE INDEX "ProjectSkill_skillId_idx" ON "ProjectSkill"("skillId");

-- CreateIndex
CREATE INDEX "ExperienceSkill_experienceId_idx" ON "ExperienceSkill"("experienceId");

-- CreateIndex
CREATE INDEX "ExperienceSkill_skillId_idx" ON "ExperienceSkill"("skillId");

-- CreateIndex
CREATE INDEX "CertificationSkill_certificationId_idx" ON "CertificationSkill"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationSkill_skillId_idx" ON "CertificationSkill"("skillId");

-- CreateIndex
CREATE INDEX "LabSkill_labEntryId_idx" ON "LabSkill"("labEntryId");

-- CreateIndex
CREATE INDEX "LabSkill_skillId_idx" ON "LabSkill"("skillId");

-- CreateIndex
CREATE INDEX "ServiceSkill_serviceId_idx" ON "ServiceSkill"("serviceId");

-- CreateIndex
CREATE INDEX "ServiceSkill_skillId_idx" ON "ServiceSkill"("skillId");

-- CreateIndex
CREATE INDEX "Achievement_status_idx" ON "Achievement"("status");

-- CreateIndex
CREATE INDEX "Achievement_deletedAt_idx" ON "Achievement"("deletedAt");

-- CreateIndex
CREATE INDEX "Certification_status_idx" ON "Certification"("status");

-- CreateIndex
CREATE INDEX "Certification_deletedAt_idx" ON "Certification"("deletedAt");

-- CreateIndex
CREATE INDEX "Experience_status_idx" ON "Experience"("status");

-- CreateIndex
CREATE INDEX "Experience_deletedAt_idx" ON "Experience"("deletedAt");

-- CreateIndex
CREATE INDEX "LabEntry_status_idx" ON "LabEntry"("status");

-- CreateIndex
CREATE INDEX "LabEntry_deletedAt_idx" ON "LabEntry"("deletedAt");

-- CreateIndex
CREATE INDEX "Project_contentStatus_idx" ON "Project"("contentStatus");

-- CreateIndex
CREATE INDEX "Project_deletedAt_idx" ON "Project"("deletedAt");

-- CreateIndex
CREATE INDEX "Service_status_idx" ON "Service"("status");

-- CreateIndex
CREATE INDEX "Service_deletedAt_idx" ON "Service"("deletedAt");

-- CreateIndex
CREATE INDEX "Skill_status_idx" ON "Skill"("status");

-- CreateIndex
CREATE INDEX "Skill_deletedAt_idx" ON "Skill"("deletedAt");

-- CreateIndex
CREATE INDEX "Testimonial_serviceId_idx" ON "Testimonial"("serviceId");

-- CreateIndex
CREATE INDEX "Testimonial_status_idx" ON "Testimonial"("status");

-- CreateIndex
CREATE INDEX "Testimonial_deletedAt_idx" ON "Testimonial"("deletedAt");

-- AddForeignKey
ALTER TABLE "Testimonial" ADD CONSTRAINT "Testimonial_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectSkill" ADD CONSTRAINT "ProjectSkill_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectSkill" ADD CONSTRAINT "ProjectSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExperienceSkill" ADD CONSTRAINT "ExperienceSkill_experienceId_fkey" FOREIGN KEY ("experienceId") REFERENCES "Experience"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExperienceSkill" ADD CONSTRAINT "ExperienceSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationSkill" ADD CONSTRAINT "CertificationSkill_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationSkill" ADD CONSTRAINT "CertificationSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabSkill" ADD CONSTRAINT "LabSkill_labEntryId_fkey" FOREIGN KEY ("labEntryId") REFERENCES "LabEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LabSkill" ADD CONSTRAINT "LabSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSkill" ADD CONSTRAINT "ServiceSkill_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "Service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSkill" ADD CONSTRAINT "ServiceSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- =========================================================================
-- CUSTOM DATA MIGRATION SECTION (Executed before dropping tables/columns)
-- =========================================================================

-- 1. Copy old 'published' values to new 'status' (and populate publishedAt)
UPDATE "Project" SET "contentStatus" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Project" SET "contentStatus" = 'DRAFT' WHERE "published" = false;

UPDATE "Skill" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Skill" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "Experience" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Experience" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "Certification" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Certification" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "Achievement" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Achievement" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "LabEntry" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "LabEntry" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "Service" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Service" SET "status" = 'DRAFT' WHERE "published" = false;

UPDATE "Testimonial" SET "status" = 'PUBLISHED', "publishedAt" = NOW() WHERE "published" = true;
UPDATE "Testimonial" SET "status" = 'DRAFT' WHERE "published" = false;

-- 2. Backfill unique Certification slugs using ID to prevent uniqueness constraint crashes
UPDATE "Certification" SET "slug" = 'cert-' || "id" WHERE "slug" IS NULL OR "slug" = '';

-- 3. Copy implicit many-to-many relations data to explicit join tables (setting contextLevel to a default of PROFICIENT)
INSERT INTO "ProjectSkill" ("projectId", "skillId", "contextLevel", "sortOrder")
SELECT "A", "B", 'PROFICIENT'::"SkillLevel", 0 FROM "_ProjectSkills";

INSERT INTO "ExperienceSkill" ("experienceId", "skillId", "contextLevel", "sortOrder")
SELECT "A", "B", 'PROFICIENT'::"SkillLevel", 0 FROM "_ExperienceSkills";

INSERT INTO "CertificationSkill" ("certificationId", "skillId", "contextLevel")
SELECT "A", "B", 'PROFICIENT'::"SkillLevel" FROM "_CertificationSkills";

INSERT INTO "LabSkill" ("labEntryId", "skillId", "contextLevel", "sortOrder")
SELECT "A", "B", 'PROFICIENT'::"SkillLevel", 0 FROM "_LabEntrySkills";

INSERT INTO "ServiceSkill" ("serviceId", "skillId", "contextLevel", "sortOrder")
SELECT "A", "B", 'PROFICIENT'::"SkillLevel", 0 FROM "_ServiceSkills";

-- =========================================================================
-- CUSTOM SCHEMA DESTRUCTION SECTION (Executed after data copy is verified)
-- =========================================================================

-- 1. Drop old published columns
ALTER TABLE "Project" DROP COLUMN "published";
ALTER TABLE "Skill" DROP COLUMN "published";
ALTER TABLE "Experience" DROP COLUMN "published";
ALTER TABLE "Certification" DROP COLUMN "published";
ALTER TABLE "Achievement" DROP COLUMN "published";
ALTER TABLE "LabEntry" DROP COLUMN "published";
ALTER TABLE "Service" DROP COLUMN "published";
ALTER TABLE "Testimonial" DROP COLUMN "published";

-- 2. Drop old implicit tables
DROP TABLE "_ProjectSkills";
DROP TABLE "_ExperienceSkills";
DROP TABLE "_CertificationSkills";
DROP TABLE "_LabEntrySkills";
DROP TABLE "_ServiceSkills";

-- 3. Enforce not null and unique index on slug for Certification now that we backfilled it
ALTER TABLE "Certification" ALTER COLUMN "slug" SET NOT NULL;
CREATE UNIQUE INDEX "Certification_slug_key" ON "Certification"("slug");
CREATE INDEX "Certification_slug_idx" ON "Certification"("slug");
