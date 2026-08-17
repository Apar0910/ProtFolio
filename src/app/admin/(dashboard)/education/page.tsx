import React from 'react';
import { prisma } from '@/lib/db';
import { saveEducation, deleteEducation } from './actions';
import EducationManager from './EducationManager';

export const dynamic = 'force-dynamic';

export default async function EducationAdminPage() {
  const education = await prisma.education.findMany({
    orderBy: { startDate: 'desc' },
  });

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Education History
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Configure degree pathways, institutions, and dates
        </p>
      </div>

      <EducationManager
        education={education}
        saveAction={saveEducation}
        deleteAction={deleteEducation}
      />
    </div>
  );
}
