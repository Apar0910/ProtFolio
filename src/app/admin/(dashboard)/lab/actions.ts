'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { LabEntrySchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus, LabType, SkillLevel } from '@prisma/client';

export async function saveLabEntry(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(title);

    const rawData = {
      title,
      slug,
      type: (formData.get('type') as LabType) || LabType.EXPERIMENT,
      description: formData.get('description') as string,
      hypothesis: (formData.get('hypothesis') as string) || null,
      process: (formData.get('process') as string) || null,
      outcome: (formData.get('outcome') as string) || null,
      lessons: (formData.get('lessons') as string) || null,
      date: formData.get('date') as string,
      featured: formData.get('featured') === 'true',
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = LabEntrySchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Parse relationship inputs
    const skillIds = formData.getAll('skills') as string[];
    const techIds = formData.getAll('technologies') as string[];
    const mediaIds = formData.getAll('media') as string[];

    // SECURITY: Validate referenced Skill, Technology, and Media IDs exist
    if (skillIds.length > 0) {
      const dbSkills = await prisma.skill.count({
        where: { id: { in: skillIds }, deletedAt: null },
      });
      if (dbSkills !== skillIds.length) {
        return { error: 'One or more referenced skills are invalid or archived.' };
      }
    }

    if (techIds.length > 0) {
      const dbTechs = await prisma.technology.count({
        where: { id: { in: techIds } },
      });
      if (dbTechs !== techIds.length) {
        return { error: 'One or more referenced technologies are invalid.' };
      }
    }

    if (mediaIds.length > 0) {
      const dbMedia = await prisma.media.count({
        where: { id: { in: mediaIds } },
      });
      if (dbMedia !== mediaIds.length) {
        return { error: 'One or more referenced media files are invalid.' };
      }
    }

    // Check slug uniqueness
    const conflict = await prisma.labEntry.findFirst({
      where: {
        slug: validated.slug,
        deletedAt: null,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another active lab entry.` };
    }

    // Manage publishedAt state transition server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.labEntry.findUnique({ where: { id } });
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
      let labEntryId = id;

      if (id) {
        await tx.labEntry.update({
          where: { id },
          data: {
            ...validated,
            publishedAt,
            technologies: {
              set: techIds.map((techId) => ({ id: techId })),
            },
            media: {
              set: mediaIds.map((mediaId) => ({ id: mediaId })),
            },
          },
        });
      } else {
        const created = await tx.labEntry.create({
          data: {
            ...validated,
            publishedAt,
            technologies: {
              connect: techIds.map((techId) => ({ id: techId })),
            },
            media: {
              connect: mediaIds.map((mediaId) => ({ id: mediaId })),
            },
          },
        });
        labEntryId = created.id;
      }

      // Sync explicit LabSkill links
      await tx.labSkill.deleteMany({
        where: { labEntryId },
      });

      if (skillIds.length > 0) {
        await tx.labSkill.createMany({
          data: skillIds.map((skillId) => ({
            labEntryId,
            skillId,
            contextLevel: SkillLevel.PROFICIENT,
          })),
        });
      }
    });

    revalidatePath('/admin/lab');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save LabEntry error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteLabEntry(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Lab entry ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.labEntry.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/lab');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete LabEntry error:', error);
    return { error: error.message || 'Failed to soft-delete lab entry.' };
  }
}
