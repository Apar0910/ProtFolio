import React from 'react';
import { prisma } from '@/lib/db';
import { saveService, deleteService } from './actions';
import ServiceManager from './ServiceManager';

export const dynamic = 'force-dynamic';

export default async function ServicesAdminPage() {
  const [services, skills] = await Promise.all([
    prisma.service.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
      include: {
        skills: true,
      },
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
          Freelance Services
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Publish engineering consultation services, pricing guides, and details
        </p>
      </div>

      <ServiceManager
        services={services}
        skills={skills}
        saveAction={saveService}
        deleteAction={deleteService}
      />
    </div>
  );
}
