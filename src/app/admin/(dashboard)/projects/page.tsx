import React from 'react';
import { prisma } from '@/lib/db';
import { saveProject, deleteProject } from './actions';
import ProjectManager from './ProjectManager';

export const dynamic = 'force-dynamic';

export default async function ProjectsAdminPage() {
  const [projects, skills, technologies, media] = await Promise.all([
    prisma.project.findMany({
      where: { deletedAt: null },
      orderBy: { date: 'desc' },
      include: {
        skills: true,
        technologies: true,
        media: true,
      },
    }),
    prisma.skill.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    }),
    prisma.technology.findMany({
      orderBy: { name: 'asc' },
    }),
    prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Project Showcase
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Publish and organize engineering projects, case studies, and details
        </p>
      </div>

      <ProjectManager
        projects={projects}
        skills={skills}
        technologies={technologies}
        media={media}
        saveAction={saveProject}
        deleteAction={deleteProject}
      />
    </div>
  );
}
