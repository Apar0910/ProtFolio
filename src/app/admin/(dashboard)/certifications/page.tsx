import React from 'react';
import { prisma } from '@/lib/db';
import { saveCertification, deleteCertification } from './actions';
import CertificationManager from './CertificationManager';

export const dynamic = 'force-dynamic';

export default async function CertificationsAdminPage() {
  const [certifications, skills] = await Promise.all([
    prisma.certification.findMany({
      where: { deletedAt: null },
      orderBy: { issueDate: 'desc' },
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
          Certifications & Achievements
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Configure professional credentials, issuers, and skills
        </p>
      </div>

      <CertificationManager
        certifications={certifications}
        skills={skills}
        saveAction={saveCertification}
        deleteAction={deleteCertification}
      />
    </div>
  );
}
