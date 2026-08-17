'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { ProfileSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';

export async function saveProfile(prevState: any, formData: FormData) {
  try {
    // 1. Enforce admin authentication
    await checkAdminAuth();

    // 2. Extract fields
    const rawData = {
      name: formData.get('name') as string,
      headline: formData.get('headline') as string,
      shortBio: formData.get('shortBio') as string,
      longBio: formData.get('longBio') as string,
      heroStatement: formData.get('heroStatement') as string,
      profileImage: (formData.get('profileImage') as string) || null,
      location: formData.get('location') as string,
      availability: (formData.get('availability') as string) || null,
      contactEmail: formData.get('contactEmail') as string,
      resume: (formData.get('resume') as string) || null,
    };

    // 3. Server-side Zod validation
    const result = ProfileSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // 4. Upsert (find first and update, or create if empty)
    const existing = await prisma.profile.findFirst();

    if (existing) {
      await prisma.profile.update({
        where: { id: existing.id },
        data: validated,
      });
    } else {
      await prisma.profile.create({
        data: validated,
      });
    }

    revalidatePath('/admin/profile');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Profile error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}
