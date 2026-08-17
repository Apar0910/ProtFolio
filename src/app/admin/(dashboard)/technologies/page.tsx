import React from 'react';
import { prisma } from '@/lib/db';
import { saveTechnology, deleteTechnology } from './actions';
import TechnologyManager from './TechnologyManager';

export const dynamic = 'force-dynamic';

export default async function TechnologiesAdminPage() {
  const technologies = await prisma.technology.findMany({
    orderBy: { name: 'asc' },
  });

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Technologies Registry
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Manage core software frameworks, libraries, and hardware platforms
        </p>
      </div>

      <TechnologyManager
        technologies={technologies}
        saveAction={saveTechnology}
        deleteAction={deleteTechnology}
      />
    </div>
  );
}
