import React from 'react';
import type { SkillCategory, Skill, Technology } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';

interface SkillCategoryWithRelations extends SkillCategory {
  skills: Skill[];
}

interface CapabilitiesSectionProps {
  categories: SkillCategoryWithRelations[];
  technologies: Technology[];
}

export default function CapabilitiesSection({ categories, technologies }: CapabilitiesSectionProps) {
  // Exclude empty categories
  const activeCategories = categories.filter((cat) => cat.skills.length > 0);

  if (activeCategories.length === 0 && technologies.length === 0) return null;

  return (
    <section id="skills" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Core Capabilities"
          title="Taxonomy &amp; Skills"
          description="High-precision technical categories, frameworks, and programming proficiencies."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Block: Categories (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {activeCategories.map((cat) => (
              <div key={cat.id} className="space-y-4">
                <h3 className="text-xs font-mono font-bold tracking-widest text-primary uppercase flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-primary"></span>
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="text-[11px] text-muted-foreground max-w-xl">{cat.description}</p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="rounded-lg border border-border bg-surface p-4 flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-foreground uppercase">{skill.name}</span>
                        <span className="font-mono text-[9px] text-muted-foreground/60 uppercase">
                          {skill.level.toLowerCase()}
                        </span>
                      </div>
                      
                      {/* Simulating progress telemetry bar */}
                      <div className="mt-3 h-1 w-full bg-slate-100 dark:bg-slate-900 rounded overflow-hidden">
                        <div
                          className={`h-full bg-primary/70 transition-all ${
                            skill.level === 'EXPERT'
                              ? 'w-full'
                              : skill.level === 'ADVANCED'
                              ? 'w-10/12'
                              : skill.level === 'PROFICIENT'
                              ? 'w-8/12'
                              : 'w-6/12'
                           }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Block: Tech Inventory (4 cols) */}
          {technologies.length > 0 && (
            <div className="lg:col-span-4 rounded-xl border border-border bg-surface/50 p-6 space-y-6 h-fit">
              <div className="space-y-1">
                <h3 className="text-xs font-mono font-bold tracking-wider text-foreground uppercase">
                  Tech Inventory
                </h3>
                <p className="text-[10px] text-muted-foreground">Frameworks, libraries, and design utilities in active rotation.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech.id}
                    className="rounded border border-border bg-surface px-2.5 py-1 text-[10px] font-mono text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
