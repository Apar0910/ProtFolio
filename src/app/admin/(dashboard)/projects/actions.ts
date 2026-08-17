'use server';

import { prisma } from '@/lib/db';
import { checkAdminAuth, generateSlug } from '@/lib/admin-utils';
import { ProjectSchema } from '@/lib/validation';
import { revalidatePath } from 'next/cache';
import { ContentStatus, ProjectStatus, SkillLevel } from '@prisma/client';

export async function saveProject(prevState: any, formData: FormData) {
  try {
    await checkAdminAuth();

    const id = formData.get('id') as string;
    const title = formData.get('title') as string;
    const rawSlug = formData.get('slug') as string;
    const slug = rawSlug ? generateSlug(rawSlug) : generateSlug(title);

    const rawData = {
      title,
      slug,
      shortDescription: formData.get('shortDescription') as string,
      fullDescription: formData.get('fullDescription') as string,
      category: (formData.get('category') as string) || null,
      date: formData.get('date') as string,
      role: (formData.get('role') as string) || null,
      team: (formData.get('team') as string) || null,
      client: (formData.get('client') as string) || null,
      problem: (formData.get('problem') as string) || null,
      approach: (formData.get('approach') as string) || null,
      solution: (formData.get('solution') as string) || null,
      results: (formData.get('results') as string) || null,
      status: (formData.get('status') as ProjectStatus) || ProjectStatus.CONCEPT,
      featured: formData.get('featured') === 'true',
      githubUrl: (formData.get('githubUrl') as string) || null,
      liveUrl: (formData.get('liveUrl') as string) || null,
      contentStatus: (formData.get('contentStatus') as ContentStatus) || ContentStatus.DRAFT,
    };

    const result = ProjectSchema.safeParse(rawData);
    if (!result.success) {
      const errorMap = result.error.flatten().fieldErrors;
      const firstError = Object.values(errorMap)[0]?.[0];
      return { error: firstError || 'Validation failed.' };
    }

    const validated = result.data;

    // Parse relationship inputs
    const skillIds = formData.getAll('skills') as string[];
    const techIds = formData.getAll('technologies') as string[];
    const mediaIds = formData.getAll('media') as string[];

    // SECURITY: Validate referenced Skill, Technology, and Media IDs exist
    if (skillIds.length > 0) {
      const dbSkills = await prisma.skill.count({
        where: { id: { in: skillIds }, deletedAt: null },
      });
      if (dbSkills !== skillIds.length) {
        return { error: 'One or more referenced skills are invalid or archived.' };
      }
    }

    if (techIds.length > 0) {
      const dbTechs = await prisma.technology.count({
        where: { id: { in: techIds } },
      });
      if (dbTechs !== techIds.length) {
        return { error: 'One or more referenced technologies are invalid.' };
      }
    }

    if (mediaIds.length > 0) {
      const dbMedia = await prisma.media.count({
        where: { id: { in: mediaIds } },
      });
      if (dbMedia !== mediaIds.length) {
        return { error: 'One or more referenced media files are invalid.' };
      }
    }

    // Check slug uniqueness
    const conflict = await prisma.project.findFirst({
      where: {
        slug: validated.slug,
        deletedAt: null,
        NOT: id ? { id } : undefined,
      },
    });

    if (conflict) {
      return { error: `Slug "${validated.slug}" is already in use by another active project.` };
    }

    // Manage publishedAt state transition server-side
    let publishedAt: Date | null = null;
    if (id) {
      const existing = await prisma.project.findUnique({ where: { id } });
      if (existing) {
        publishedAt = existing.publishedAt;
        if (validated.contentStatus === ContentStatus.PUBLISHED && existing.contentStatus !== ContentStatus.PUBLISHED) {
          publishedAt = new Date();
        }
      }
    } else {
      if (validated.contentStatus === ContentStatus.PUBLISHED) {
        publishedAt = new Date();
      }
    }

    // Perform database operations inside a safe transaction to avoid partial bindings
    await prisma.$transaction(async (tx) => {
      let projectId = id;

      if (id) {
        await tx.project.update({
          where: { id },
          data: {
            ...validated,
            publishedAt,
            technologies: {
              set: techIds.map((techId) => ({ id: techId })),
            },
            media: {
              set: mediaIds.map((mediaId) => ({ id: mediaId })),
            },
          },
        });
      } else {
        const created = await tx.project.create({
          data: {
            ...validated,
            publishedAt,
            technologies: {
              connect: techIds.map((techId) => ({ id: techId })),
            },
            media: {
              connect: mediaIds.map((mediaId) => ({ id: mediaId })),
            },
          },
        });
        projectId = created.id;
      }

      // Sync explicit ProjectSkill links
      await tx.projectSkill.deleteMany({
        where: { projectId },
      });

      if (skillIds.length > 0) {
        await tx.projectSkill.createMany({
          data: skillIds.map((skillId) => ({
            projectId,
            skillId,
            contextLevel: SkillLevel.PROFICIENT,
          })),
        });
      }
    });

    revalidatePath('/admin/projects');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Save Project error:', error);
    return { error: error.message || 'An unexpected server error occurred.' };
  }
}

export async function deleteProject(id: string) {
  try {
    await checkAdminAuth();

    if (!id) {
      return { error: 'Project ID is required.' };
    }

    // SOFT DELETE: Enforced server-side
    await prisma.project.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        contentStatus: ContentStatus.ARCHIVED,
      },
    });

    revalidatePath('/admin/projects');
    return { success: true };
  } catch (error: any) {
    console.error('❌ [AuRoneX] Delete Project error:', error);
    return { error: error.message || 'Failed to soft-delete project.' };
  }
}
