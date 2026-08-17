import { prisma } from '@/lib/db';
import { auth } from '@/auth';

export interface DashboardStats {
  publishedProjects: number;
  draftContent: number;
  publishedServices: number;
  unreadInquiries: number;
  recentActivity: Array<{
    id: string;
    type: 'Project' | 'Skill' | 'Experience' | 'Certification' | 'LabEntry' | 'Service' | 'Testimonial';
    title: string;
    status: string;
    updatedAt: Date;
  }>;
  recentInquiries: Array<{
    id: string;
    name: string;
    email: string;
    subject: string | null;
    createdAt: Date;
    isSpam: boolean;
  }>;
}

export async function getDashboardData(): Promise<DashboardStats> {
  const session = await auth();
  if (!session || !session.user?.email || session.user.email !== process.env.ADMIN_EMAIL) {
    throw new Error('Unauthorized');
  }

  // Optimize using Promise.all to query concurrently and avoid sequential delays
  const [
    publishedProjects,
    publishedServices,
    unreadInquiries,
    draftProjectCount,
    draftSkillCount,
    draftExperienceCount,
    draftCertCount,
    draftAchievementCount,
    draftLabCount,
    draftServiceCount,
    draftTestimonialCount,
    recentProjects,
    recentLabs,
    recentInquiries
  ] = await Promise.all([
    // Active counts (excluding soft-deleted)
    prisma.project.count({ where: { contentStatus: 'PUBLISHED', deletedAt: null } }),
    prisma.service.count({ where: { status: 'PUBLISHED', deletedAt: null } }),
    prisma.contactInquiry.count({ where: { status: 'NEW', isSpam: false } }),

    // Draft counts (excluding soft-deleted)
    prisma.project.count({ where: { contentStatus: 'DRAFT', deletedAt: null } }),
    prisma.skill.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.experience.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.certification.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.achievement.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.labEntry.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.service.count({ where: { status: 'DRAFT', deletedAt: null } }),
    prisma.testimonial.count({ where: { status: 'DRAFT', deletedAt: null } }),

    // Recently updated content (excluding soft-deleted)
    prisma.project.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: 'desc' },
      take: 3,
      select: { id: true, title: true, contentStatus: true, updatedAt: true }
    }),
    prisma.labEntry.findMany({
      where: { deletedAt: null },
      orderBy: { updatedAt: 'desc' },
      take: 3,
      select: { id: true, title: true, status: true, updatedAt: true }
    }),

    // Recent unread, non-spam inquiries
    prisma.contactInquiry.findMany({
      where: { status: 'NEW', isSpam: false },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { id: true, name: true, email: true, subject: true, createdAt: true, isSpam: true }
    })
  ]);

  const totalDrafts =
    draftProjectCount +
    draftSkillCount +
    draftExperienceCount +
    draftCertCount +
    draftAchievementCount +
    draftLabCount +
    draftServiceCount +
    draftTestimonialCount;

  // Merge, sort, and slice recent activity items
  const recentActivity = [
    ...recentProjects.map(p => ({
      id: p.id,
      type: 'Project' as const,
      title: p.title,
      status: p.contentStatus,
      updatedAt: p.updatedAt
    })),
    ...recentLabs.map(l => ({
      id: l.id,
      type: 'LabEntry' as const,
      title: l.title,
      status: l.status,
      updatedAt: l.updatedAt
    }))
  ]
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 5);

  return {
    publishedProjects,
    draftContent: totalDrafts,
    publishedServices,
    unreadInquiries,
    recentActivity,
    recentInquiries
  };
}
