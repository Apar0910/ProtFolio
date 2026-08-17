import React from 'react';
import type { Profile } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';

interface ProfileSectionProps {
  profile: Profile | null;
}

export default function ProfileSection({ profile }: ProfileSectionProps) {
  if (!profile) return null;

  const shortBio = profile.shortBio || 'Aerospace engineering designs and full-stack software development.';
  const longBio = profile.longBio || 'Detailing deep technical architectures and product implementation pathways.';
  const availability = profile.availability || 'Open for select engineering consultancies.';

  return (
    <section id="about" className="py-16 border-b border-border/60 font-sans">
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        {/* Left Column: Heading (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <SectionHeading
            tag="System Config"
            title="Engineering Profile"
            description="Multi-disciplinary professional statement."
          />
          
          <div className="rounded-lg border border-border bg-surface/50 p-4 space-y-3 font-mono text-[10px] text-muted-foreground">
            <div className="flex justify-between">
              <span className="text-muted-foreground/60 uppercase">Availability:</span>
              <span className="text-primary font-bold">{availability}</span>
            </div>
            {profile.headline && (
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground/60 uppercase whitespace-nowrap">Focus:</span>
                <span className="text-foreground text-right">{profile.headline}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground/60 uppercase">Location:</span>
              <span className="text-foreground">{profile.location}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Bio details (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase font-mono">
            [Biographical Readout]
          </h3>
          
          <p className="text-sm leading-relaxed text-foreground font-medium">
            {shortBio}
          </p>

          <p className="text-xs leading-relaxed text-muted-foreground whitespace-pre-wrap">
            {longBio}
          </p>

          {/* Quick core values list */}
          <div className="grid gap-4 sm:grid-cols-3 pt-6 border-t border-border/60 font-sans text-xs">
            <div className="space-y-1">
              <h5 className="font-mono font-bold text-foreground text-[10px] uppercase">[01_STRUCTURAL_ACCURACY]</h5>
              <p className="text-[11px] text-muted-foreground leading-relaxed">Evaluating engineering constraints and optimizing material boundaries for mechanical prototyping.</p>
            </div>
            <div className="space-y-1">
              <h5 className="font-mono font-bold text-foreground text-[10px] uppercase">[02_SYSTEMIC_INTERACTION]</h5>
              <p className="text-[11px] text-muted-foreground leading-relaxed">Designing robust IoT pipelines connecting physical telemetry nodes to cloud databases.</p>
            </div>
            <div className="space-y-1">
              <h5 className="font-mono font-bold text-foreground text-[10px] uppercase">[03_FULL_STACK_INTEGRITY]</h5>
              <p className="text-[11px] text-muted-foreground leading-relaxed">Writing type-safe, optimized code ensuring smooth rendering and minimal browser footprints.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
