import React from 'react';
import { prisma } from '@/lib/db';
import { saveSocialLink, deleteSocialLink } from './actions';
import SocialLinkManager from './SocialLinkManager';

export const dynamic = 'force-dynamic';

export default async function SocialLinksAdminPage() {
  const socialLinks = await prisma.socialLink.findMany({
    orderBy: { displayOrder: 'asc' },
  });

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Social Links Configuration
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Modify links, usernames, and icons rendered across footer channels
        </p>
      </div>

      <SocialLinkManager
        socialLinks={socialLinks}
        saveAction={saveSocialLink}
        deleteAction={deleteSocialLink}
      />
    </div>
  );
}
