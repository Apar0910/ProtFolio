import React from 'react';
import { prisma } from '@/lib/db';
import { saveExperience, deleteExperience } from './actions';
import ExperienceManager from './ExperienceManager';

export const dynamic = 'force-dynamic';

export default async function ExperienceAdminPage() {
  const [experiences, skills] = await Promise.all([
    prisma.experience.findMany({
      where: { deletedAt: null },
      orderBy: { startDate: 'desc' },
      include: { skills: true },
    }),
    prisma.skill.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Work Experience
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Configure work experience timeline logs, roles, and skills
        </p>
      </div>

      <ExperienceManager
        experiences={experiences}
        skills={skills}
        saveAction={saveExperience}
        deleteAction={deleteExperience}
      />
    </div>
  );
}
