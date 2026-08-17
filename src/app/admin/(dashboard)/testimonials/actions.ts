'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { TestimonialSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus } from '@prisma/client';

export async function saveTestimonial(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const projectId = (formData.get('projectId') as string) || null;
    const serviceId = (formData.get('serviceId') as string) || null;

    const rawData = {
      name: formData.get('name') as string,
      designation: (formData.get('designation') as string) || null,
      organization: (formData.get('organization') as string) || null,
      quote: formData.get('quote') as string,
      photo: (formData.get('photo') as string) || null,
      projectId,
      serviceId,
      status: (formData.get('status') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = TestimonialSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // SECURITY: Validate referenced Project ID if provided
    if (projectId) {
      const dbProject = await prisma.project.count({
        where: { id: projectId, deletedAt: null },
      });
      if (dbProject === 0) {
        return { error: 'The selected project is invalid or archived.' };
      }
    }

    // SECURITY: Validate referenced Service ID if provided
    if (serviceId) {
      const dbService = await prisma.service.count({
        where: { id: serviceId, deletedAt: null },
      });
      if (dbService === 0) {
        return { error: 'The selected service is invalid or archived.' };
      }
    }

    // Manage publishedAt state transition server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.testimonial.findUnique({ where: { id } });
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

    if (id) {
      await prisma.testimonial.update({
        where: { id },
        data: {
          ...validated,
          publishedAt,
        },
      });
    } else {
      await prisma.testimonial.create({
        data: {
          ...validated,
          publishedAt,
        },
      });
    }

    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Testimonial error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteTestimonial(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Testimonial ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.testimonial.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        status: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Testimonial error:', error);
    return { error: error.message || 'Failed to soft-delete testimonial.' };
  }
}
