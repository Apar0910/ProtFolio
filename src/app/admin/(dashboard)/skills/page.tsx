import React from 'react';
import { prisma } from '@/lib/db';
import { saveSkill, deleteSkill } from './actions';
import SkillManager from './SkillManager';

export const dynamic = 'force-dynamic';

export default async function SkillsAdminPage() {
  const [skills, categories] = await Promise.all([
    prisma.skill.findMany({
      where: { deletedAt: null }, // Exclude soft-deleted skills
      orderBy: { sortOrder: 'asc' },
      include: { category: true },
    }),
    prisma.skillCategory.findMany({
      orderBy: { sortOrder: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Skills Registry
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Configure expert skills and proficiency levels tied to categories
        </p>
      </div>

      <SkillManager
        skills={skills}
        categories={categories}
        saveAction={saveSkill}
        deleteAction={deleteSkill}
      />
    </div>
  );
}
