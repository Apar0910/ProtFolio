'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { SiteSettingsSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';

export async function saveSiteSettings(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const rawData = {
      id: 'primary',
      siteName: formData.get('siteName') as string,
      tagline: (formData.get('tagline') as string) || null,
      logo: (formData.get('logo') as string) || null,
      favicon: (formData.get('favicon') as string) || null,
      socialPreviewImage: (formData.get('socialPreviewImage') as string) || null,
      contactEmail: (formData.get('contactEmail') as string) || null,
      maintenanceMode: formData.get('maintenanceMode') === 'true',
      defaultSEO: {}, // Managed server-side as JSON placeholder
      analyticsSettings: {}, // Managed server-side as JSON placeholder
    };

    const result = SiteSettingsSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Upsert key settings record using hardcoded primary ID
    await prisma.siteSettings.upsert({
      where: { id: 'primary' },
      update: {
        ...validated,
        defaultSEO: (validated.defaultSEO || {}) as any,
        analyticsSettings: (validated.analyticsSettings || {}) as any,
      },
      create: {
        ...validated,
        defaultSEO: (validated.defaultSEO || {}) as any,
        analyticsSettings: (validated.analyticsSettings || {}) as any,
      },
    });

    revalidatePath('/admin/settings');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save SiteSettings error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}
