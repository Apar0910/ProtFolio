'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { SkillSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { SkillLevel, ContentStatus } from '@prisma/client';

export async function saveSkill(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(name);

    const rawData = {
      name,
      slug,
      description: (formData.get('description') as string) || null,
      categoryId: formData.get('categoryId') as string,
      level: (formData.get('level') as SkillLevel) || SkillLevel.FAMILIAR,
      yearsExperience: formData.get('yearsExperience') ? parseFloat(formData.get('yearsExperience') as string) : null,
      icon: (formData.get('icon') as string) || null,
      featured: formData.get('featured') === 'true',
      sortOrder: parseInt(formData.get('sortOrder') as string) || 0,
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = SkillSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Check slug uniqueness
    const conflict = await prisma.skill.findFirst({
      where: {
        slug: validated.slug,
        deletedAt: null, // Exclude soft-deleted items from uniqueness checks
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another active skill.` };
    }

    // Load existing record to manage publishedAt transitions safely server-side
    let publishedAt: Date | null = null;

    if (id) {
      const existing = await prisma.skill.findUnique({
        where: { id },
      });
      if (existing) {
        publishedAt = existing.publishedAt;
        // If transitioning from DRAFT/ARCHIVED to PUBLISHED, set publishedAt server-side
        if (validated.status === ContentStatus.PUBLISHED && existing.status !== ContentStatus.PUBLISHED) {
          publishedAt = new Date();
        }
      }
    } else {
      if (validated.status === ContentStatus.PUBLISHED) {
        publishedAt = new Date();
      }
    }

    if (id) {
      await prisma.skill.update({
        where: { id },
        data: {
          ...validated,
          publishedAt,
        },
      });
    } else {
      await prisma.skill.create({
        data: {
          ...validated,
          publishedAt,
        },
      });
    }

    revalidatePath('/admin/skills');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Skill error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteSkill(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Skill ID is required.' };
    }

    // ENFORCE SOFT DELETE: Set deletedAt, change status to ARCHIVED, never hard delete.
    await prisma.skill.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/skills');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Skill error:', error);
    return { error: error.message || 'Failed to soft-delete skill.' };
  }
}
