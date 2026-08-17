'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { ExperienceSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus, SkillLevel } from '@prisma/client';

export async function saveExperience(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const current = formData.get('current') === 'true';

    const rawData = {
      organization: formData.get('organization') as string,
      position: formData.get('position') as string,
      location: (formData.get('location') as string) || null,
      startDate: formData.get('startDate') as string,
      endDate: current ? null : ((formData.get('endDate') as string) || null),
      current,
      description: formData.get('description') as string,
      responsibilities: (formData.get('responsibilities') as string) || null,
      achievements: (formData.get('achievements') as string) || null,
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = ExperienceSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Load checked skill IDs
    const skillIds = formData.getAll('skills') as string[];

    // Check existing record to manage publishedAt safely server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.experience.findUnique({ where: { id } });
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

    // Perform database operations inside a safe transaction to avoid partial bindings
    await prisma.$transaction(async (tx) => {
      let experienceId = id;

      // Save core experience record
      if (id) {
        await tx.experience.update({
          where: { id },
          data: {
            ...validated,
            publishedAt,
          },
        });
      } else {
        const created = await tx.experience.create({
          data: {
            ...validated,
            publishedAt,
          },
        });
        experienceId = created.id;
      }

      // Sync explicit skill relationships
      await tx.experienceSkill.deleteMany({
        where: { experienceId },
      });

      if (skillIds.length > 0) {
        await tx.experienceSkill.createMany({
          data: skillIds.map((skillId) => ({
            experienceId,
            skillId,
            contextLevel: SkillLevel.PROFICIENT, // Default level
          })),
        });
      }
    });

    revalidatePath('/admin/experience');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Experience error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteExperience(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Experience ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.experience.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/experience');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Experience error:', error);
    return { error: error.message || 'Failed to soft-delete experience.' };
  }
}
