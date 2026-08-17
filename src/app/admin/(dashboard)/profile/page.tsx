import React from 'react';
import { prisma } from '@/lib/db';
import { saveProfile } from './actions';
import ProfileForm from './ProfileForm';

export const dynamic = 'force-dynamic';

export default async function ProfileAdminPage() {
  const profile = await prisma.profile.findFirst();

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Profile Settings
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Modify global personal identity bio details and contacts
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#12161a] p-6 shadow-md">
        <ProfileForm profile={profile} saveAction={saveProfile} />
      </div>
    </div>
  );
}
