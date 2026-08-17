import React from 'react';
import { prisma } from '@/lib/db';
import { saveSkillCategory, deleteSkillCategory } from './actions';
import SkillCategoryManager from './SkillCategoryManager';

export const dynamic = 'force-dynamic';

export default async function SkillCategoriesAdminPage() {
  const categories = await prisma.skillCategory.findMany({
    orderBy: { sortOrder: 'asc' },
  });

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Skill Categories
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Organize technical skill taxonomies and grouping weights
        </p>
      </div>

      <SkillCategoryManager
        categories={categories}
        saveAction={saveSkillCategory}
        deleteAction={deleteSkillCategory}
      />
    </div>
  );
}
