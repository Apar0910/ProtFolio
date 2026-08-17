# AuRoneX — Database Architecture

This document describes the database schema, models, enums, indexing strategies, validation layers, and migration guidelines for **AuRoneX**.

---

## 1. System Design & Engine Settings
The database is built on **PostgreSQL** using **Prisma ORM** as the database mapping layer. 
Following the **Prisma 7 Specification**, environment variables and database URLs are decoupled from the schema file (`prisma/schema.prisma`) and centralized in the TypeScript configuration module `prisma.config.ts`.

---

## 2. Content Lifecycle

Publishable models utilize a standardized, reusable content lifecycle structure:
* **Entities:** `Project`, `Skill`, `Experience`, `Certification`, `Achievement`, `LabEntry`, `Service`, and `Testimonial`.
* **State Management Fields:**
  - `status`: `ContentStatus` (Enum) - Defaults to `DRAFT`.
  - `publishedAt`: `DateTime?` - Records the exact timestamp when the entity was set to `PUBLISHED`.
  - `deletedAt`: `DateTime?` - Supports non-destructive soft-delete (Trash/Restore workflow).
* **Enum values (`ContentStatus`):**
  - `DRAFT`: Local editor copy; excluded from public pages.
  - `PUBLISHED`: Active content; rendered on public client pages.
  - `ARCHIVED`: Retained historically but hidden from standard lists.

### Soft Delete Strategy
To protect user records, delete operations update `deletedAt` with the current timestamp instead of issuing a SQL `DELETE`. Public queries must explicitly filter records:
```typescript
const projects = await prisma.project.findMany({
  where: {
    contentStatus: 'PUBLISHED',
    deletedAt: null,
  }
});
```

---

## 3. Models & Fields

The schema defines 21 models (16 core entities + 5 explicit join models):

### Profile
Stores professional highlights for the primary site owner.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `headline`: `String`
  - `shortBio`: `String` (Text)
  - `longBio`: `String` (Text)
  - `heroStatement`: `String` (Text)
  - `profileImage`: `String?`
  - `location`: `String`
  - `availability`: `String?`
  - `contactEmail`: `String`
  - `resume`: `String?`

### SkillCategory
Tracks distinct structural taxonomies of skills.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `slug`: `String` (Unique)
  - `description`: `String?`
  - `icon`: `String?`
  - `sortOrder`: `Int`
  - `published`: `Boolean`

### Skill
A specific skill belonging to a `SkillCategory`.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `slug`: `String` (Unique)
  - `description`: `String?`
  - `categoryId`: `String` (FK -> SkillCategory.id)
  - `level`: `SkillLevel` (Enum)
  - `yearsExperience`: `Float?`
  - `icon`: `String?`
  - `featured`: `Boolean`
  - `sortOrder`: `Int`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Project
Multi-disciplinary showcase items (Mechanical Engineering, CAD, IoT, Software).
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `title`: `String`
  - `slug`: `String` (Unique)
  - `shortDescription`: `String` (Text)
  - `fullDescription`: `String` (Text)
  - `category`: `String?`
  - `date`: `DateTime`
  - `role`: `String?`
  - `team`: `String?`
  - `client`: `String?`
  - `problem`: `String?`
  - `approach`: `String?`
  - `solution`: `String?`
  - `results`: `String?`
  - `status`: `ProjectStatus` (Enum)
  - `featured`: `Boolean`
  - `githubUrl`: `String?`
  - `liveUrl`: `String?`
  - `contentStatus`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Technology
Software framework or hardware tool used in projects and experiments.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `slug`: `String` (Unique)
  - `category`: `String?`
  - `icon`: `String?`
  - `description`: `String?`

### Media
Central catalog of image, video, document, or 3D assets.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `url`: `String`
  - `publicId`: `String?` (Cloudinary ID)
  - `type`: `MediaType` (Enum)
  - `title`: `String?`
  - `description`: `String?`
  - `altText`: `String?`
  - `thumbnailUrl`: `String?`
  - `width`: `Int?`
  - `height`: `Int?`
  - `metadata`: `Json?` (Holds Draco configurations, polycounts, file sizes, etc.)

### Experience
Career timeline listing organizations, roles, and dates.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `organization`: `String`
  - `position`: `String`
  - `location`: `String?`
  - `startDate`: `DateTime`
  - `endDate`: `DateTime?`
  - `current`: `Boolean`
  - `description`: `String` (Text)
  - `responsibilities`: `String?`
  - `achievements`: `String?`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Education
Academic history, institutions, and degrees.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `institution`: `String`
  - `degree`: `String`
  - `field`: `String`
  - `startDate`: `DateTime`
  - `endDate`: `DateTime?`
  - `grade`: `String?`
  - `description`: `String?`
  - `published`: `Boolean`

### Certification
Professional credentials linked to skills.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `slug`: `String` (Unique)
  - `issuer`: `String`
  - `issueDate`: `DateTime`
  - `expiryDate`: `DateTime?`
  - `credentialId`: `String?`
  - `credentialUrl`: `String?`
  - `certificateMedia`: `String?`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Achievement
Awards, hackathon wins, or key technical recognitions.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `title`: `String`
  - `description`: `String` (Text)
  - `organization`: `String?`
  - `date`: `DateTime`
  - `category`: `String?`
  - `featured`: `Boolean`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### LabEntry
Engineering log capturing experiments, hardware concepts, and research papers.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `title`: `String`
  - `slug`: `String` (Unique)
  - `type`: `LabType` (Enum)
  - `description`: `String` (Text)
  - `hypothesis`: `String?`
  - `process`: `String?`
  - `outcome`: `String?`
  - `lessons`: `String?`
  - `date`: `DateTime`
  - `featured`: `Boolean`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Service
Freelance client-facing offerings.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `slug`: `String` (Unique)
  - `description`: `String` (Text)
  - `detailedDescription`: `String?`
  - `icon`: `String?`
  - `startingPrice`: `Float?`
  - `featured`: `Boolean`
  - `availability`: `String?`
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### Testimonial
Reviews from client projects or service scopes.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `designation`: `String?`
  - `organization`: `String?`
  - `quote`: `String` (Text)
  - `photo`: `String?`
  - `projectId`: `String?` (FK -> Project.id)
  - `serviceId`: `String?` (FK -> Service.id)
  - `status`: `ContentStatus` (Enum)
  - `publishedAt`: `DateTime?`
  - `deletedAt`: `DateTime?`

### SocialLink
Connect configurations for personal handles.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `platform`: `SocialPlatform` (Enum)
  - `url`: `String`
  - `username`: `String?`
  - `icon`: `String?`
  - `displayOrder`: `Int`
  - `enabled`: `Boolean`

### ContactInquiry
Contact logs submitted via the site, including spam checks.
* **Fields:**
  - `id`: `String` (UUID) - Primary Key
  - `name`: `String`
  - `email`: `String`
  - `phone`: `String?`
  - `company`: `String?`
  - `subject`: `String?`
  - `message`: `String` (Text)
  - `service`: `String?`
  - `status`: `InquiryStatus` (Enum)
  - `isSpam`: `Boolean` (Default: false)
  - `spamScore`: `Float?` (Honeypot/Shield verification parameters)

### SiteSettings
General configurations for managing global layouts.
* **Fields:**
  - `id`: `String` (Default: "primary") - Primary Key (Strictly restricted to single record)
  - `siteName`: `String`
  - `tagline`: `String?`
  - `logo`: `String?`
  - `favicon`: `String?`
  - `defaultSEO`: `Json?`
  - `socialPreviewImage`: `String?`
  - `contactEmail`: `String?`
  - `maintenanceMode`: `Boolean`
  - `analyticsSettings`: `Json?`

---

## 4. Context-Aware Explicit Skill Joins
Implicit many-to-many arrays for skill links are replaced by **Explicit Join Tables**. This allows metadata tracking of how a skill was applied in a specific professional context:

### ProjectSkill
* **Fields:**
  - `projectId`: `String` (FK -> Project, Cascade Delete)
  - `skillId`: `String` (FK -> Skill, Cascade Delete)
  - `contextLevel`: `SkillLevel` (Enum) - Defines skill usage level in the project.
  - `context`: `String?` - Explains what was achieved using this skill.
  - `sortOrder`: `Int`
  - Primary Key: `[projectId, skillId]`

### ExperienceSkill
* **Fields:**
  - `experienceId`: `String` (FK -> Experience, Cascade Delete)
  - `skillId`: `String` (FK -> Skill, Cascade Delete)
  - `contextLevel`: `SkillLevel` (Enum)
  - `context`: `String?`
  - `sortOrder`: `Int`
  - Primary Key: `[experienceId, skillId]`

### CertificationSkill
* **Fields:**
  - `certificationId`: `String` (FK -> Certification, Cascade Delete)
  - `skillId`: `String` (FK -> Skill, Cascade Delete)
  - `contextLevel`: `SkillLevel` (Enum)
  - Primary Key: `[certificationId, skillId]`

### LabSkill
* **Fields:**
  - `labEntryId`: `String` (FK -> LabEntry, Cascade Delete)
  - `skillId`: `String` (FK -> Skill, Cascade Delete)
  - `contextLevel`: `SkillLevel` (Enum)
  - `context`: `String?`
  - `sortOrder`: `Int`
  - Primary Key: `[labEntryId, skillId]`

### ServiceSkill
* **Fields:**
  - `serviceId`: `String` (FK -> Service, Cascade Delete)
  - `skillId`: `String` (FK -> Skill, Cascade Delete)
  - `contextLevel`: `SkillLevel` (Enum)
  - `context`: `String?`
  - `sortOrder`: `Int`
  - Primary Key: `[serviceId, skillId]`

---

## 5. Slugs Strategy
Clean, unique, URL-safe slugs are configured for entities that maps to detail pages:
* **Entities:** `Project`, `Service`, `LabEntry`, and `Certification`.
* **Slug Rules:** Slugs are alphanumeric-lowercase strings containing hyphens only (e.g. `cert-solidworks-professional`). Enforced via unique indexes. During initial migration, any empty fields are backfilled using `cert-{id}` placeholders.

---

## 6. Indexing Strategy
* **Lifecycle Indexes:** Added `@@index([status])` and `@@index([deletedAt])` on all publishable tables to optimize filtering routines.
* **Slug Indexes:** Added `@@index([slug])` and unique indices to accelerate router lookups.
* **Junction Indexes:** Indexes on individual fields in join models (e.g., `projectId`, `skillId`) to accelerate relational table scans.

---

## 7. Data Validation (Zod)
Validation schemas in **[validation.ts](file:///C:/Users/Apar%20swaroop/Desktop/AuRoneX/src/lib/validation.ts)** enforce inputs:
- Date coercion for `publishedAt` and lifecycle timestamps.
- Regex validations on slug paths to guarantee URL friendliness.
- Enum validation matching the custom `ContentStatus` schemas.
