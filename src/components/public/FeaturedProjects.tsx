import React from 'react';
import type { Project, Technology, Media } from '@prisma/client';
import { SectionHeading } from './UIPrimitives';
import ProjectCard from './ProjectCard';

interface ProjectWithRelations extends Project {
  technologies: Technology[];
  media: Media[];
}

interface FeaturedProjectsProps {
  projects: ProjectWithRelations[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  if (projects.length === 0) return null; // Hide section gracefully if no projects are found

  return (
    <section id="projects" className="py-16 border-b border-border/60 font-sans">
      <div className="space-y-10">
        <SectionHeading
          tag="Output Registry"
          title="Selected Projects"
          description="Detailed product engineering case studies, mechanical prototypes, and full-stack software repositories."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
