'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { ServiceSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus, SkillLevel } from '@prisma/client';

export async function saveService(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(name);

    const rawData = {
      name,
      slug,
      description: formData.get('description') as string,
      detailedDescription: (formData.get('detailedDescription') as string) || null,
      icon: (formData.get('icon') as string) || null,
      startingPrice: formData.get('startingPrice') ? parseFloat(formData.get('startingPrice') as string) : null,
      featured: formData.get('featured') === 'true',
      availability: (formData.get('availability') as string) || null,
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = ServiceSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Parse relationship inputs
    const skillIds = formData.getAll('skills') as string[];

    // SECURITY: Validate referenced Skill IDs exist
    if (skillIds.length > 0) {
      const dbSkills = await prisma.skill.count({
        where: { id: { in: skillIds }, deletedAt: null },
      });
      if (dbSkills !== skillIds.length) {
        return { error: 'One or more referenced skills are invalid or archived.' };
      }
    }

    // Check slug uniqueness
    const conflict = await prisma.service.findFirst({
      where: {
        slug: validated.slug,
        deletedAt: null,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another active service.` };
    }

    // Manage publishedAt state transition server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.service.findUnique({ where: { id } });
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

    // Perform database operations inside a transaction to prevent partial bindings
    await prisma.$transaction(async (tx) => {
      let serviceId = id;

      if (id) {
        await tx.service.update({
          where: { id },
          data: {
            ...validated,
            publishedAt,
          },
        });
      } else {
        const created = await tx.service.create({
          data: {
            ...validated,
            publishedAt,
          },
        });
        serviceId = created.id;
      }

      // Sync explicit ServiceSkill links
      await tx.serviceSkill.deleteMany({
        where: { serviceId },
      });

      if (skillIds.length > 0) {
        await tx.serviceSkill.createMany({
          data: skillIds.map((skillId) => ({
            serviceId,
            skillId,
            contextLevel: SkillLevel.PROFICIENT,
          })),
        });
      }
    });

    revalidatePath('/admin/services');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Service error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteService(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Service ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.service.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/services');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Service error:', error);
    return { error: error.message || 'Failed to soft-delete service.' };
  }
}
