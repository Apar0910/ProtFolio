'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { EducationSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';

export async function saveEducation(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;

    const rawData = {
      institution: formData.get('institution') as string,
      degree: formData.get('degree') as string,
      field: formData.get('field') as string,
      startDate: formData.get('startDate') as string,
      endDate: (formData.get('endDate') as string) || null,
      grade: (formData.get('grade') as string) || null,
      description: (formData.get('description') as string) || null,
      published: formData.get('published') === 'true',
    };

    const result = EducationSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    if (id) {
      await prisma.education.update({
        where: { id },
        data: validated,
      });
    } else {
      await prisma.education.create({
        data: validated,
      });
    }

    revalidatePath('/admin/education');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Education error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteEducation(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Education ID is required.' };
    }

    // Hard delete since Education does not have deletedAt in schema
    await prisma.education.delete({
      where: { id },
    });

    revalidatePath('/admin/education');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Education error:', error);
    return { error: error.message || 'Failed to delete education record.' };
  }
}
