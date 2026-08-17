'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { SocialLinkSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { SocialPlatform } from '@prisma/client';

export async function saveSocialLink(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;

    const rawData = {
      platform: formData.get('platform') as SocialPlatform,
      url: formData.get('url') as string,
      username: (formData.get('username') as string) || null,
      icon: (formData.get('icon') as string) || null,
      displayOrder: parseInt(formData.get('displayOrder') as string) || 0,
      enabled: formData.get('enabled') === 'true',
    };

    const result = SocialLinkSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    if (id) {
      await prisma.socialLink.update({
        where: { id },
        data: validated,
      });
    } else {
      await prisma.socialLink.create({
        data: validated,
      });
    }

    revalidatePath('/admin/social-links');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save SocialLink error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteSocialLink(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Social link ID is required.' };
    }

    await prisma.socialLink.delete({
      where: { id },
    });

    revalidatePath('/admin/social-links');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete SocialLink error:', error);
    return { error: error.message || 'Failed to delete social link.' };
  }
}
