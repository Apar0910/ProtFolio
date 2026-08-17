import React from 'react';
import type { Testimonial } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';

interface TestimonialsPreviewProps {
  testimonials: Testimonial[];
}

export default function TestimonialsPreview({ testimonials }: TestimonialsPreviewProps) {
  if (testimonials.length === 0) return null; // Hide if empty

  return (
    <section id="testimonials" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Client Feedback"
          title="Endorsements"
          description="Verified feedback from engineering project collaborations and consultancy deliveries."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="rounded-xl border border-border bg-surface/50 p-6 flex flex-col justify-between"
            >
              <blockquote className="text-xs italic leading-relaxed text-foreground/90 pl-3 border-l-2 border-primary/45">
                &ldquo;{test.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                {test.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={test.photo}
                    alt={test.name}
                    className="h-8 w-8 rounded-full border border-border object-cover"
                    loading="lazy"
                  />
                )}
                <div>
                  <h4 className="text-xs font-bold text-foreground uppercase">{test.name}</h4>
                  <span className="font-mono text-[9px] text-muted-foreground/65 uppercase block">
                    {test.designation} {test.organization && `• ${test.organization}`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
