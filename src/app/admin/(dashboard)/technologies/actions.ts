'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { TechnologySchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';

export async function saveTechnology(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const name = formData.get('name') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(name);

    const rawData = {
      name,
      slug,
      category: (formData.get('category') as string) || null,
      icon: (formData.get('icon') as string) || null,
      description: (formData.get('description') as string) || null,
    };

    const result = TechnologySchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Check slug uniqueness
    const conflict = await prisma.technology.findFirst({
      where: {
        slug: validated.slug,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another technology.` };
    }

    if (id) {
      await prisma.technology.update({
        where: { id },
        data: validated,
      });
    } else {
      await prisma.technology.create({
        data: validated,
      });
    }

    revalidatePath('/admin/technologies');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Technology error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteTechnology(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Technology ID is required.' };
    }

    // Hard delete since Technology does not support soft-delete in schema
    await prisma.technology.delete({
      where: { id },
    });

    revalidatePath('/admin/technologies');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Technology error:', error);
    return { error: error.message || 'Failed to delete technology.' };
  }
}
