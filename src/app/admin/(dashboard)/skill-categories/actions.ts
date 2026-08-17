'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { SkillCategorySchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';

export async function saveSkillCategory(prevState: any, formData: FormData) {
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
      icon: (formData.get('icon') as string) || null,
      sortOrder: parseInt(formData.get('sortOrder') as string) || 0,
      published: formData.get('published') === 'true',
    };

    const result = SkillCategorySchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Check slug uniqueness
    const conflict = await prisma.skillCategory.findFirst({
      where: {
        slug: validated.slug,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another category.` };
    }

    if (id) {
      await prisma.skillCategory.update({
        where: { id },
        data: validated,
      });
    } else {
      await prisma.skillCategory.create({
        data: validated,
      });
    }

    revalidatePath('/admin/skill-categories');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save SkillCategory error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteSkillCategory(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Category ID is required.' };
    }

    // Hard delete since SkillCategory does not have soft delete deletedAt in schema
    await prisma.skillCategory.delete({
      where: { id },
    });

    revalidatePath('/admin/skill-categories');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete SkillCategory error:', error);
    return { error: error.message || 'Failed to delete category.' };
  }
}
