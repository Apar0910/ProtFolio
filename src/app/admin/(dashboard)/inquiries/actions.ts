'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth } from '@/lib/admin-utils';
import { revalidatePath } from 'next/cache';
import { InquiryStatus } from '@prisma/client';

export async function updateInquiryStatus(id: string, status: InquiryStatus) {
  try {
    await checkAdminAuth();

    if (!id || !status) {
      return { error: 'Inquiry ID and Status are required.' };
    }

    // Verify record exists before modifying
    const existing = await prisma.contactInquiry.findUnique({ where: { id } });
    if (!existing) {
      return { error: 'Contact inquiry not found.' };
    }

    await prisma.contactInquiry.update({
      where: { id },
      data: { status },
    });

    revalidatePath('/admin/inquiries');
    revalidatePath('/admin'); // Revalidate dashboard
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Update Inquiry Status error:', error);
    return { error: error.message || 'Failed to update status.' };
  }
}

export async function toggleInquirySpam(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Inquiry ID is required.' };
    }

    const existing = await prisma.contactInquiry.findUnique({ where: { id } });
    if (!existing) {
      return { error: 'Contact inquiry not found.' };
    }

    await prisma.contactInquiry.update({
      where: { id },
      data: { isSpam: !existing.isSpam },
    });

    revalidatePath('/admin/inquiries');
    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Toggle Inquiry Spam error:', error);
    return { error: error.message || 'Failed to toggle spam status.' };
  }
}
