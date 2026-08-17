'use server';

import { prisma } from '@/lib/db';
import { ContactInquirySchema } from '@/lib/validation';
import { rateLimiter } from '@/lib/rate-limiter';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';

export interface FormState {
  success?: boolean;
  error?: string;
  errors?: Record<string, string[]>;
}

export async function submitContactForm(prevState: FormState | null, formData: FormData): Promise<FormState> {
  try {
    // 1. Abuse/Spam Mitigation: Honeypot Protection
    const honeypot = formData.get('website') as string;
    if (honeypot && honeypot.trim() !== '') {
      // Silently discard submission to mitigate bot retries
      console.log('🤖 [AuRoneX] Honeypot submission blocked.');
      return { success: true };
    }

    // 2. Abuse/Spam Mitigation: IP Rate Limiting
    const headerList = await headers();
    const ip = headerList.get('x-forwarded-for') || headerList.get('x-real-ip') || '127.0.0.1';
    
    const isAllowed = await rateLimiter.isAllowed(ip);
    if (!isAllowed) {
      console.warn(`🛑 [AuRoneX] Submission rate limit exceeded for IP: ${ip}`);
      return { error: 'Too many submissions. Please wait 15 minutes and try again.' };
    }

    // Record submission attempt (fail rate limiter if invalid input or DB write error, success if successful)
    // Actually, record attempt with success=false initially, and success=true when we write successfully.
    await rateLimiter.recordAttempt(ip, false);

    // 3. Extract & Trim Fields
    const data = {
      name: (formData.get('name') as string)?.trim() || '',
      email: (formData.get('email') as string)?.trim() || '',
      phone: (formData.get('phone') as string)?.trim() || null,
      company: (formData.get('company') as string)?.trim() || null,
      subject: (formData.get('subject') as string)?.trim() || '',
      service: (formData.get('service') as string)?.trim() || null,
      message: (formData.get('message') as string)?.trim() || '',
    };

    // 4. Server-side validation using existing Zod schema
    const validation = ContactInquirySchema.safeParse(data);
    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      const formattedErrors: Record<string, string[]> = {};
      for (const [key, value] of Object.entries(fieldErrors)) {
        if (value) formattedErrors[key] = value;
      }
      return { errors: formattedErrors };
    }

    // 5. Database Write
    await prisma.contactInquiry.create({
      data: {
        name: validation.data.name,
        email: validation.data.email,
        phone: validation.data.phone || null,
        company: validation.data.company || null,
        subject: validation.data.subject || 'No Subject',
        service: validation.data.service || null,
        message: validation.data.message,
        status: 'NEW',
        isSpam: false,
      },
    });

    // 6. Success telemetry - reset rate-limiting locks
    await rateLimiter.recordAttempt(ip, true);

    // 7. Refresh Cache on admin endpoints
    revalidatePath('/admin/inquiries');
    revalidatePath('/admin');

    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Contact Form Submission error:', error);
    // Never expose stack traces or raw database messages to client side
    return { error: 'Failed to transmit message. Please try again later.' };
  }
}
