/**
 * Client-safe Constants mirroring Prisma Enums.
 * Using these constants in client components avoids importing '@prisma/client' directly,
 * preventing Webpack/Turbopack build failures (index-browser module resolution issues) on Vercel.
 */

export const ContentStatus = {
  DRAFT: 'DRAFT',
  PUBLISHED: 'PUBLISHED',
  ARCHIVED: 'ARCHIVED',
} as const;
export type ContentStatus = typeof ContentStatus[keyof typeof ContentStatus];

export const ProjectStatus = {
  CONCEPT: 'CONCEPT',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  ON_HOLD: 'ON_HOLD',
} as const;
export type ProjectStatus = typeof ProjectStatus[keyof typeof ProjectStatus];

export const SkillLevel = {
  FAMILIAR: 'FAMILIAR',
  WORKING: 'WORKING',
  PROFICIENT: 'PROFICIENT',
  ADVANCED: 'ADVANCED',
  EXPERT: 'EXPERT',
} as const;
export type SkillLevel = typeof SkillLevel[keyof typeof SkillLevel];

export const MediaType = {
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  PDF: 'PDF',
  MODEL_3D: 'MODEL_3D',
  DOCUMENT: 'DOCUMENT',
} as const;
export type MediaType = typeof MediaType[keyof typeof MediaType];

export const LabType = {
  EXPERIMENT: 'EXPERIMENT',
  PROTOTYPE: 'PROTOTYPE',
  RESEARCH: 'RESEARCH',
  CONCEPT: 'CONCEPT',
  LEARNING: 'LEARNING',
} as const;
export type LabType = typeof LabType[keyof typeof LabType];

export const SocialPlatform = {
  LINKEDIN: 'LINKEDIN',
  GITHUB: 'GITHUB',
  INSTAGRAM: 'INSTAGRAM',
  FACEBOOK: 'FACEBOOK',
  WHATSAPP: 'WHATSAPP',
  EMAIL: 'EMAIL',
  OTHER: 'OTHER',
} as const;
export type SocialPlatform = typeof SocialPlatform[keyof typeof SocialPlatform];

export const InquiryStatus = {
  NEW: 'NEW',
  CONTACTED: 'CONTACTED',
  IN_PROGRESS: 'IN_PROGRESS',
  CLOSED: 'CLOSED',
  ARCHIVED: 'ARCHIVED',
} as const;
export type InquiryStatus = typeof InquiryStatus[keyof typeof InquiryStatus];
