import React from 'react';
import { prisma } from '@/lib/db';
import { saveSiteSettings } from './actions';
import SettingsManager from './SettingsManager';

export const dynamic = 'force-dynamic';

export default async function SiteSettingsAdminPage() {
  const settings = await prisma.siteSettings.findFirst();

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Site Settings
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Modify global site name, tagline branding, favicons, and maintenance modes
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <SettingsManager settings={settings} saveAction={saveSiteSettings} />
      </div>
    </div>
  );
}
