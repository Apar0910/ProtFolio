import React from 'react';
import type { Project, Technology, Media } from '@prisma/client';
import { Badge } from './UIPrimitives';

interface ProjectWithRelations extends Project {
  technologies: Technology[];
  media: Media[];
}

interface ProjectCardProps {
  project: ProjectWithRelations;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Find the first media of type IMAGE to use as card thumbnail, ignoring 3D models or document formats
  const imageMedia = project.media?.find((m) => m.type === 'IMAGE');
  const thumbnail = imageMedia?.url || null;

  return (
    <article className="group flex flex-col h-full rounded-xl border border-border bg-surface overflow-hidden hover:border-primary/40 transition-colors duration-300 font-sans">
      {/* Visual Area */}
      <div className="relative aspect-video w-full bg-slate-100 dark:bg-[#07090c] border-b border-border/80 overflow-hidden flex items-center justify-center">
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt={`Render of ${project.title}`}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          // Cyber blueprint placeholder
          <div className="absolute inset-0 tech-grid opacity-30 flex items-center justify-center p-6 text-center select-none" aria-hidden="true">
            <div className="absolute inset-0 tech-dot opacity-25" />
            <div className="border border-dashed border-border p-4 rounded bg-surface/80 font-mono text-[9px] text-muted-foreground uppercase tracking-widest">
              [Blueprint Not Bound]
              <div className="text-[8px] text-muted-foreground/80 mt-1 font-mono">ID: {project.slug}</div>
            </div>
          </div>
        )}

        {/* Project Status Indicator */}
        <div className="absolute top-3 right-3">
          <Badge variant="outline" className="bg-surface/80 backdrop-blur-sm">
            {project.status.toLowerCase().replace('_', ' ')}
          </Badge>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {project.category && (
            <span className="text-[9px] font-mono font-bold tracking-widest text-primary uppercase block">
              {project.category}
            </span>
          )}
          <h3 className="text-sm font-bold text-foreground uppercase tracking-wide group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Badges & Links */}
        <div className="space-y-4 pt-4 border-t border-border/40">
          {project.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech.id}
                  className="rounded bg-slate-100 dark:bg-slate-900 border border-border/60 px-1.5 py-0.5 text-[8px] font-mono text-muted-foreground uppercase"
                >
                  {tech.name}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="text-[8px] font-mono text-muted-foreground/60 self-center">
                  +{project.technologies.length - 4} More
                </span>
              )}
            </div>
          )}

          {/* Repository Links */}
          <div className="flex justify-between items-center text-[10px] font-mono">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground hover:underline flex items-center gap-1"
              >
                <span>&gt;</span> CODE_REPO
              </a>
            ) : (
              <span className="text-muted-foreground/40">[CLOSE_SOURCE]</span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 hover:underline flex items-center gap-1"
              >
                <span>&gt;</span> LIVE_RUN
              </a>
            ) : (
              <span className="text-muted-foreground/40">[LOCAL_ONLY]</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
