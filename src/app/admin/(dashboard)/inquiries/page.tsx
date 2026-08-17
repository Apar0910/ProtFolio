import React from 'react';
import { prisma } from '@/lib/db';
import { updateInquiryStatus, toggleInquirySpam } from './actions';
import InquiriesManager from './InquiriesManager';

export const dynamic = 'force-dynamic';

export default async function InquiriesAdminPage() {
  const inquiries = await prisma.contactInquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Contact Inquiries
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Monitor incoming client messages, filter spam, and manage status
        </p>
      </div>

      <InquiriesManager
        inquiries={inquiries}
        updateStatusAction={updateInquiryStatus}
        toggleSpamAction={toggleInquirySpam}
      />
    </div>
  );
}
