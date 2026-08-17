import { z } from 'zod';

// ==========================================
// ENUM VALIDATIONS
// ==========================================

export const SkillLevelSchema = z.enum([
  'FAMILIAR',
  'WORKING',
  'PROFICIENT',
  'ADVANCED',
  'EXPERT',
]);

export const ProjectStatusSchema = z.enum([
  'CONCEPT',
  'IN_PROGRESS',
  'COMPLETED',
  'ON_HOLD',
]);

export const MediaTypeSchema = z.enum([
  'IMAGE',
  'VIDEO',
  'PDF',
  'MODEL_3D',
  'DOCUMENT',
]);

export const LabTypeSchema = z.enum([
  'EXPERIMENT',
  'PROTOTYPE',
  'RESEARCH',
  'CONCEPT',
  'LEARNING',
]);

export const SocialPlatformSchema = z.enum([
  'LINKEDIN',
  'GITHUB',
  'INSTAGRAM',
  'FACEBOOK',
  'WHATSAPP',
  'EMAIL',
  'OTHER',
]);

export const InquiryStatusSchema = z.enum([
  'NEW',
  'CONTACTED',
  'IN_PROGRESS',
  'CLOSED',
  'ARCHIVED',
]);

export const ContentStatusSchema = z.enum([
  'DRAFT',
  'PUBLISHED',
  'ARCHIVED',
]);

// ==========================================
// ENTITY VALIDATIONS
// ==========================================

export const ProfileSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Name is required'),
  headline: z.string().min(1, 'Headline is required'),
  shortBio: z.string().min(1, 'Short bio is required'),
  longBio: z.string().min(1, 'Long bio is required'),
  heroStatement: z.string().min(1, 'Hero statement is required'),
  profileImage: z.string().url('Invalid profile image URL').nullable().optional(),
  location: z.string().min(1, 'Location is required'),
  availability: z.string().nullable().optional(),
  contactEmail: z.string().email('Invalid contact email address'),
  resume: z.string().url('Invalid resume URL').nullable().optional(),
});

export const SkillCategorySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Category name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  description: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  sortOrder: z.number().int().default(0),
  published: z.boolean().default(true),
});

export const SkillSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Skill name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  description: z.string().nullable().optional(),
  categoryId: z.string().uuid('Category ID must be a valid UUID'),
  level: SkillLevelSchema,
  yearsExperience: z.number().nonnegative().nullable().optional(),
  icon: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  status: ContentStatusSchema.default('DRAFT'),
});

export const ProjectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1, 'Project title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  shortDescription: z.string().min(1, 'Short description is required'),
  fullDescription: z.string().min(1, 'Full description is required'),
  category: z.string().nullable().optional(),
  date: z.coerce.date('Invalid project date'),
  role: z.string().nullable().optional(),
  team: z.string().nullable().optional(),
  client: z.string().nullable().optional(),
  problem: z.string().nullable().optional(),
  approach: z.string().nullable().optional(),
  solution: z.string().nullable().optional(),
  results: z.string().nullable().optional(),
  status: ProjectStatusSchema,
  featured: z.boolean().default(false),
  githubUrl: z.string().url('Invalid GitHub URL').nullable().or(z.literal('')).optional(),
  liveUrl: z.string().url('Invalid Live URL').nullable().or(z.literal('')).optional(),
  contentStatus: ContentStatusSchema.default('DRAFT'),
});

export const TechnologySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Technology name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  category: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
});

export const MediaSchema = z.object({
  id: z.string().uuid().optional(),
  url: z.string().url('Invalid media asset URL'),
  publicId: z.string().nullable().optional(),
  type: MediaTypeSchema,
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  altText: z.string().nullable().optional(),
  thumbnailUrl: z.string().url('Invalid thumbnail URL').nullable().optional(),
  width: z.number().int().positive().nullable().optional(),
  height: z.number().int().positive().nullable().optional(),
  metadata: z.record(z.string(), z.any()).nullable().optional(), // maps to Json in database
});

export const ExperienceSchema = z.object({
  id: z.string().uuid().optional(),
  organization: z.string().min(1, 'Organization is required'),
  position: z.string().min(1, 'Position is required'),
  location: z.string().nullable().optional(),
  startDate: z.coerce.date('Invalid start date'),
  endDate: z.coerce.date('Invalid end date').nullable().optional(),
  current: z.boolean().default(false),
  description: z.string().min(1, 'Description is required'),
  responsibilities: z.string().nullable().optional(),
  achievements: z.string().nullable().optional(),
  status: ContentStatusSchema.default('DRAFT'),
}).refine((data) => data.current || !!data.endDate, {
  message: 'End date is required if this experience is not current',
  path: ['endDate'],
});

export const EducationSchema = z.object({
  id: z.string().uuid().optional(),
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  field: z.string().min(1, 'Field of study is required'),
  startDate: z.coerce.date('Invalid start date'),
  endDate: z.coerce.date('Invalid end date').nullable().optional(),
  grade: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  published: z.boolean().default(true),
});

export const CertificationSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Certification name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  issuer: z.string().min(1, 'Issuer is required'),
  issueDate: z.coerce.date('Invalid issue date'),
  expiryDate: z.coerce.date('Invalid expiry date').nullable().optional(),
  credentialId: z.string().nullable().optional(),
  credentialUrl: z.string().url('Invalid credential URL').nullable().optional(),
  certificateMedia: z.string().nullable().optional(),
  status: ContentStatusSchema.default('DRAFT'),
});

export const AchievementSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1, 'Achievement title is required'),
  description: z.string().min(1, 'Description is required'),
  organization: z.string().nullable().optional(),
  date: z.coerce.date('Invalid date'),
  category: z.string().nullable().optional(),
  featured: z.boolean().default(false),
  status: ContentStatusSchema.default('DRAFT'),
});

export const LabEntrySchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(1, 'Lab entry title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  type: LabTypeSchema,
  description: z.string().min(1, 'Description is required'),
  hypothesis: z.string().nullable().optional(),
  process: z.string().nullable().optional(),
  outcome: z.string().nullable().optional(),
  lessons: z.string().nullable().optional(),
  date: z.coerce.date('Invalid date'),
  featured: z.boolean().default(false),
  status: ContentStatusSchema.default('DRAFT'),
});

export const ServiceSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Service name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lower-case alphanumeric and hyphens only'),
  description: z.string().min(1, 'Description is required'),
  detailedDescription: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  startingPrice: z.number().positive().nullable().optional(),
  featured: z.boolean().default(false),
  availability: z.string().nullable().optional(),
  status: ContentStatusSchema.default('DRAFT'),
});

export const TestimonialSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Client name is required'),
  designation: z.string().nullable().optional(),
  organization: z.string().nullable().optional(),
  quote: z.string().min(1, 'Quote is required'),
  photo: z.string().url('Invalid photo URL').nullable().optional(),
  projectId: z.string().uuid('Project ID must be a valid UUID').nullable().optional(),
  serviceId: z.string().uuid('Service ID must be a valid UUID').nullable().optional(),
  status: ContentStatusSchema.default('DRAFT'),
});

export const SocialLinkSchema = z.object({
  id: z.string().uuid().optional(),
  platform: SocialPlatformSchema,
  url: z.string().url('Invalid social link URL'),
  username: z.string().nullable().optional(),
  icon: z.string().nullable().optional(),
  displayOrder: z.number().int().default(0),
  enabled: z.boolean().default(true),
});

export const ContactInquirySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().nullable().optional(),
  company: z.string().nullable().optional(),
  subject: z.string().nullable().optional(),
  message: z.string().min(1, 'Message is required'),
  service: z.string().nullable().optional(),
  status: InquiryStatusSchema.default('NEW'),
});

export const SiteSettingsSchema = z.object({
  id: z.literal('primary').default('primary'),
  siteName: z.string().min(1, 'Site name is required'),
  tagline: z.string().nullable().optional(),
  logo: z.string().nullable().optional(),
  favicon: z.string().nullable().optional(),
  defaultSEO: z.record(z.string(), z.any()).nullable().optional(),
  socialPreviewImage: z.string().url('Invalid image URL').nullable().optional(),
  contactEmail: z.string().email('Invalid contact email').nullable().optional(),
  maintenanceMode: z.boolean().default(false),
  analyticsSettings: z.record(z.string(), z.any()).nullable().optional(),
});
