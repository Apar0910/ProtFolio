import React from 'react';
import { prisma } from '@/lib/db';
import { saveTestimonial, deleteTestimonial } from './actions';
import TestimonialManager from './TestimonialManager';

export const dynamic = 'force-dynamic';

export default async function TestimonialsAdminPage() {
  const [testimonials, projects, services] = await Promise.all([
    prisma.testimonial.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
      include: {
        project: true,
        service: true,
      },
    }),
    prisma.project.findMany({
      where: { deletedAt: null },
      orderBy: { title: 'asc' },
    }),
    prisma.service.findMany({
      where: { deletedAt: null },
      orderBy: { name: 'asc' },
    }),
  ]);

  return (
    <div className="space-y-8 font-sans selection:bg-teal-500/20 selection:text-teal-300">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-mono font-bold tracking-wider text-slate-200 uppercase">
          Client Testimonials
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Manage client quotes and bind testimonials to showcase projects or services
        </p>
      </div>

      <TestimonialManager
        testimonials={testimonials}
        projects={projects}
        services={services}
        saveAction={saveTestimonial}
        deleteAction={deleteTestimonial}
      />
    </div>
  );
}
