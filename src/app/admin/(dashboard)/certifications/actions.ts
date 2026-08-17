'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { CertificationSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus, SkillLevel } from '@prisma/client';

export async function saveCertification(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(name);

    const rawData = {
      name,
      slug,
      issuer: formData.get('issuer') as string,
      issueDate: formData.get('issueDate') as string,
      expiryDate: (formData.get('expiryDate') as string) || null,
      credentialId: (formData.get('credentialId') as string) || null,
      credentialUrl: (formData.get('credentialUrl') as string) || null,
      certificateMedia: (formData.get('certificateMedia') as string) || null,
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = CertificationSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Check slug uniqueness (excluding soft-deleted certifications)
    const conflict = await prisma.certification.findFirst({
      where: {
        slug: validated.slug,
        deletedAt: null,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another active certification.` };
    }

    // Load existing record to manage publishedAt safely server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.certification.findUnique({ where: { id } });
      if (existing) {
        publishedAt = existing.publishedAt;
        if (validated.status === ContentStatus.PUBLISHED && existing.status !== ContentStatus.PUBLISHED) {
          publishedAt = new Date();
        }
      }
    } else {
      if (validated.status === ContentStatus.PUBLISHED) {
        publishedAt = new Date();
      }
    }

    // Load checked skill IDs
    const skillIds = formData.getAll('skills') as string[];
    // Perform database operations inside a safe transaction to avoid partial bindings
    await prisma.$transaction(async (tx) => {
      let certificationId = id;

      if (id) {
        await tx.certification.update({
          where: { id },
          data: {
            ...validated,
            publishedAt,
          },
        });
      } else {
        const created = await tx.certification.create({
          data: {
            ...validated,
            publishedAt,
          },
        });
        certificationId = created.id;
      }

      // Sync explicit skill relationships
      await tx.certificationSkill.deleteMany({
        where: { certificationId },
      });

      if (skillIds.length > 0) {
        await tx.certificationSkill.createMany({
          data: skillIds.map((skillId) => ({
            certificationId,
            skillId,
            contextLevel: SkillLevel.PROFICIENT,
          })),
        });
      }
    });

    revalidatePath('/admin/certifications');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Certification error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteCertification(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Certification ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.certification.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/certifications');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Certification error:', error);
    return { error: error.message || 'Failed to soft-delete certification.' };
  }
}
