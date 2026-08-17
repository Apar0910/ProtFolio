import React from 'react';
import { Metadata } from 'next';
import { prisma } from '@/lib/db';

// Section imports
import HeroSection from '@/components/public/HeroSection';
import ProfileSection from '@/components/public/ProfileSection';
import FeaturedProjects from '@/components/public/FeaturedProjects';
import LabPreview from '@/components/public/LabPreview';
import CapabilitiesSection from '@/components/public/CapabilitiesSection';
import ExperiencePreview from '@/components/public/ExperiencePreview';
import EducationSection from '@/components/public/EducationSection';
import CertificationsSection from '@/components/public/CertificationsSection';
import ServicesPreview from '@/components/public/ServicesPreview';
import TestimonialsPreview from '@/components/public/TestimonialsPreview';
import FinalCTA from '@/components/public/FinalCTA';

export const dynamic = 'force-dynamic';

interface SEOMetadata {
  title?: string;
  description?: string;
}

// Next.js 16 Server Component metadata generation
export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings.findFirst();
  const defaultSEO = (settings?.defaultSEO as unknown as SEOMetadata) || {};

  return {
    title: defaultSEO.title || settings?.siteName || 'AuRoneX — Portfolio',
    description: defaultSEO.description || settings?.tagline || 'Immersive Mechanical Design & Software Engineering Portfolio',
    openGraph: {
      title: defaultSEO.title || settings?.siteName || 'AuRoneX',
      description: defaultSEO.description || settings?.tagline || undefined,
      images: settings?.socialPreviewImage ? [{ url: settings.socialPreviewImage }] : [],
    },
  };
}

export default async function PublicHomePage() {
  // Query all database resources concurrently to prevent page blockages
  const [
    profile,
    projects,
    labEntries,
    categories,
    technologies,
    experiences,
    education,
    certifications,
    services,
    testimonials
  ] = await Promise.all([
    // Profile Singleton
    prisma.profile.findFirst(),
    
    // Featured Published Projects
    prisma.project.findMany({
      where: { contentStatus: 'PUBLISHED', featured: true, deletedAt: null },
      orderBy: { date: 'desc' },
      take: 4,
      include: {
        technologies: true,
        media: true,
      },
    }),

    // Featured Lab Entries
    prisma.labEntry.findMany({
      where: { status: 'PUBLISHED', featured: true, deletedAt: null },
      orderBy: { date: 'desc' },
      take: 3,
      include: {
        technologies: true,
      },
    }),

    // Category-grouped Skills
    prisma.skillCategory.findMany({
      where: { published: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        skills: {
          where: { status: 'PUBLISHED', deletedAt: null },
          orderBy: { sortOrder: 'asc' },
        },
      },
    }),

    // Active Technologies List
    prisma.technology.findMany({
      orderBy: { name: 'asc' },
      take: 24,
    }),

    // Published Career Experience
    prisma.experience.findMany({
      where: { status: 'PUBLISHED', deletedAt: null },
      orderBy: { startDate: 'desc' },
    }),

    // Published Academic Education
    prisma.education.findMany({
      where: { published: true },
      orderBy: { startDate: 'desc' },
    }),

    // Published Technical Certifications
    prisma.certification.findMany({
      where: { status: 'PUBLISHED', deletedAt: null },
      orderBy: { issueDate: 'desc' },
    }),

    // Published Consultancies
    prisma.service.findMany({
      where: { status: 'PUBLISHED', deletedAt: null },
      take: 3,
    }),

    // Published Client Endorsements
    prisma.testimonial.findMany({
      where: { status: 'PUBLISHED', deletedAt: null },
      take: 3,
    }),
  ]);

  return (
    <div className="space-y-8 divide-y divide-border/20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* 01. Hero Greeting Banner */}
      <HeroSection profile={profile} />

      {/* 02. Biography Profile Description */}
      <div className="pt-8">
        <ProfileSection profile={profile} />
      </div>

      {/* 03. Selected Projects Grid */}
      <div className="pt-8">
        <FeaturedProjects projects={projects} />
      </div>

      {/* 04. Engineering Sandbox Lab Preview */}
      <div className="pt-8">
        <LabPreview entries={labEntries} />
      </div>

      {/* 05. Taxonomy Skills Matrix */}
      <div className="pt-8">
        <CapabilitiesSection categories={categories} technologies={technologies} />
      </div>

      {/* 06. Career Experience Timeline */}
      <div className="pt-8">
        <ExperiencePreview experiences={experiences} />
      </div>

      {/* 07. Education & Qualifications Section */}
      <div className="pt-8">
        <EducationSection education={education} />
      </div>

      {/* 08. Certifications Section */}
      <div className="pt-8">
        <CertificationsSection certifications={certifications} />
      </div>

      {/* 09. Freelance Services */}
      <div className="pt-8">
        <ServicesPreview services={services} />
      </div>

      {/* 10. Client Endorsements */}
      <div className="pt-8">
        <TestimonialsPreview testimonials={testimonials} />
      </div>

      {/* 11. Final Contact CTA */}
      <div className="pt-8">
        <FinalCTA contactEmail={profile?.contactEmail || undefined} />
      </div>
    </div>
  );
}
