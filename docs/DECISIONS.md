# AuRoneX — Architecture & Design Decisions

This document records the architectural, technical, and design decisions made throughout the lifecycle of the **AuRoneX** project.

---

## Technical Stack & Architecture Decisions

### AD-001: Deferral of Framework & Tech Stack Selection
* **Status:** `SUPERSEDED` by AD-002
* **Date:** 2026-08-11
* **Context:** The project requires a dynamic frontend (with 3D and scroll animations) and a secure CMS/backend. There are several options: Next.js with React Three Fiber, Vite (Vanilla or React/Vue), Nuxt, or separate client-server architectures.
* **Decision:** Initial decision to defer was superseded by Phase 1A architecture definitions outlining the core tech stack.
* **Consequences:** Documentation expanded to finalize target architecture options. No packages will be installed until initialization phases are fully completed.

### AD-002: Core Frontend Framework Selection
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** High performance, SEO optimizations, server-side data fetching capability, and dynamic component rendering are required.
* **Decision:** Standardize on **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.
* **Consequences:** Allows seamless Server Component (RSC) usage for fast initial paint and standard pages, while Client Components (RCC) handle visual interactivity.

### AD-003: 3D Rendering & Animation Engine Selection
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Needs high-quality WebGL rendering, optimized assets, smooth scroll-linked path animations, and slick component transition animations.
* **Decision:** Adopt **Three.js** with **React Three Fiber (R3F)** and **@react-three/drei** for 3D interactions. Use **GSAP** for scroll-triggered and camera-spline animations, and **Framer Motion** for 2D UI element transitions.
* **Consequences:** Enforces a distinction in animation scope: GSAP targets canvas objects and global scroll tracks; Framer Motion handles standard DOM UI components to prevent layout engine collisions.

### AD-004: Database, ORM & Authentication Selection
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Relational database support is needed for projects, skills, and administration assets. A secure administration panel requires standard authentication checks.
* **Decision:** Use **PostgreSQL** for persistence, **Prisma** as the ORM, and **Auth.js** (NextAuth) for administrative session guard-rails.
* **Consequences:** Relational schema definition in a unified prisma model file allows type-safe query generation and version-controlled migration paths.

### AD-005: Media Service and Deployment Hosting
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Heavy graphic portfolios require fast asset CDNs, optimized format transforms, and scalable serverless web execution environments.
* **Decision:** Deploy the application to **Vercel** with continuous git deployment integration, using **Cloudinary** for image/video assets, and structured object buckets (e.g., S3 or Vercel Blob) for Draco-compressed 3D models.
* **Consequences:** Automated building, serverless endpoint execution, global CDN distribution, and optimized media delivery.

### AD-006: Decentralized Database Configurations (Prisma 7)
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Prisma 7 moved database connection credentials out of the core schema configuration file (`schema.prisma`).
* **Decision:** Decouple schema structure from server configs. Set up `prisma.config.ts` loading dotenv variables, and initialize database clients using `PrismaPg` adapter connected via `pg` Pool.
* **Consequences:** Compliance with Prisma 7 structure. Standalone scripts (like seed execution) and application runs require explicit pool initialization.

### AD-007: Relational Normalization vs. JSON Storage
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Multi-dimensional links exist across skills, projects, certifications, experiences, and lab entries.
* **Decision:** Normalize relationships through database-level foreign keys and implicit join tables. Restrict JSON type usage strictly to schema metadata fields (e.g., `SiteSettings.defaultSEO` and `Media.metadata`) where keys are highly dynamic.
* **Consequences:** Guarantees referential integrity, supports cascaded delete behaviors, and enables relational query indexes for high performance.

### AD-008: Database Host Provider Selection (Supabase PostgreSQL)
* **Status:** `APPROVED` (Verified)
* **Date:** 2026-08-11
* **Context:** Decoupled hosting requires a reliable cloud-hosted PostgreSQL service.
* **Decision:** Select **Supabase** as the hosting provider for the PostgreSQL database instance. Verified migration and seed routines successfully.
* **Consequences:** Connects serverless edge and local client requests to Supabase via pooled connections and direct migration streams, ensuring zero maintenance requirements and automatic backups.

### AD-009: Single-Admin CMS Architecture (No RBAC)
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Portfolio management needs are single-user focused for Apar Swaroop.
* **Decision:** Restrict Admin CMS authentication to a single administrative account. Do not implement complex multi-role authorization layers (RBAC), user permission tables, or multi-author workflows.
* **Consequences:** Minimizes database complexity. Admin routes are guarded by a single secure profile matching verified OAuth or admin settings.

### AD-010: Simplified Content Publishing Workflow
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Streamlining content creation and editing.
* **Decision:** Implement a direct `DRAFT` -> `PUBLISHED` -> `ARCHIVED` publishing flow and `SOFT DELETE` -> `TRASH` -> `RESTORE` trash flow using the `ContentStatus` enum, `publishedAt`, and `deletedAt` timestamps. Defer scheduled releases and revision histories.
* **Consequences:** Satisfies all lifecycle needs without complex triggers, version storage bloat, or cron tracking logic.

### AD-011: Animation Library Scoping (GSAP vs Framer Motion)
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Combining GSAP and Framer Motion can lead to layout thrashing if their animation triggers collide on the same DOM nodes.
* **Decision:** Enforce strict boundary rules: GSAP controls scroll-linked choreography, path camera curves, and 3D canvas properties. Framer Motion is restricted to 2D UI React components (hover states, modular sliders, side navigation triggers).
* **Consequences:** Zero structural interferences, predictable UI frames, and easier maintenance.

### AD-012: Media Asset Schema & Unification Strategy
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Dynamic portfolio contains high-fidelity raster renders, videos, documents, and 3D models.
* **Decision:** Maintain a single consolidated `Media` table with a discriminator `type` column. Type-specific properties are stored dynamically in the `metadata` JSON field.
* **Consequences:** Standardizes media links across projects and experiments while maintaining flexible configurations for different formats (dimensions, polygon count, compression, etc.).

### AD-013: Credentials-Only Administrative Authentication (No OAuth)
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** The security model for V1 must support single-user admin authentication with zero OAuth or registry overhead.
* **Decision:** Implement email-and-password validation matching `ADMIN_EMAIL` and `ADMIN_PASSWORD_HASH` environment variables. Timing attacks are mitigated by executing a dummy bcrypt comparison on invalid emails.
* **Consequences:** Ensures no database query or public login overhead. Safe against external configuration drops andTiming Attacks.

### AD-014: Next.js 16 proxy.ts Request Interception
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Next.js 16 transitions from `middleware.ts` to `proxy.ts` request interception running on the Node.js runtime.
* **Decision:** Enforce route-protection boundaries for `/admin/*` and `/api/admin/*` using `src/proxy.ts` exporting the `proxy` function.
* **Consequences:** Centralizes auth redirect logic. Automatically returns 401 JSON codes for API requests and 302 login redirects for page requests.

### AD-015: Absolute Session Lifetime Control
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** Keep sessions safe without dynamic session extensions on page activities.
* **Decision:** Enforce an absolute 24-hour expiration token inside callbacks (`maxAge: 24 * 60 * 60`). The token lifecycle is absolute from the time of issue and does not sliding-refresh.
* **Consequences:** Decreases session leakage risk and conforms strictly to security policy requirements.

---

## Design System Decisions

### DD-001: Digital & Product Aesthetic Integration
* **Status:** `APPROVED`
* **Date:** 2026-08-11
* **Context:** The site must display both digital (Software/AI) and physical (Mechanical/CAD/3D Printing) assets.
* **Decision:** The design system should marry futuristic, high-tech software visual cues (e.g., dark mode, neon/accent glow, crisp typography) with clean, structured industrial design aesthetics (e.g., grid alignments, technical schematics, high contrast, clean mechanical rendering frames).

### DD-002: Non-Blocking Theme Switching script
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** Ensure the dark/light theme toggle transitions correctly without a visual layout flash or hydration mismatches in Next.js 16/React 19.
* **Decision:** Inject an inline IIFE script inside `RootLayout` `<head>` executing immediately during DOM parsing to read `localStorage` / system preferences and set the document `classList`. Add `suppressHydrationWarning` to the `<html>` element.
* **Consequences:** Layout styling matches user preference prior to hydration. Prevents standard Next.js compilation layout flashes.

### DD-003: Centralized CSS Variables & Tailwind v4 `@theme`
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** Hardcoded grey/slate background and text values inhibit consistent light/dark transitions across sections.
* **Decision:** Move all colors to semantic variables in `globals.css` (`--background`, `--foreground`, `--surface`, `--border`, etc.) and override under `.dark`. Reference these variables inside Tailwind CSS `@theme` mapping.
* **Consequences:** Components are styled dynamically using standard tailwind utility classes (`bg-surface`, `text-foreground`, `border-border`) without hardcoded overrides.

### DD-004: Public Component-CMS Integration for Education & Certifications
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** The database stores professional certifications (e.g., CSWP SolidWorks) and academic records which were missing from the initial public landing page queries.
* **Decision:** Concurrently query `education` and `certification` tables in the home page router, and build dynamic `EducationSection` and `CertificationsSection` components to render the records.
* **Consequences:** The landing page now represents the complete spectrum of professional engineering profiles. Gracefully returns null if the CMS database is empty.

### DD-005: Contact Inquiry Management via Server Actions
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** Public contact requests require a secure backend handler to store visitor inquiries in the `ContactInquiry` table using Prisma.
* **Decision:** Implement a Server Action (`submitContactForm`) in the contact directory that reads headers, handles database insertion, and revalidates paths `/admin` and `/admin/inquiries` upon successful completion.
* **Consequences:** Avoids public API endpoint exposure and aligns with existing Server Action paradigms utilized elsewhere in the CMS dashboard.

### DD-006: Lightweight Contact Honeypot and Rate Limiting
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** Public submission routes require protection against automated spam and brute-force flooding attacks.
* **Decision:** Implement an offscreen honeypot input field (`website`) checked inside the Server Action, alongside client IP rate limiting via the existing `InMemoryRateLimiter` from `src/lib/rate-limiter.ts`.
* **Consequences:** Abusive bots are silently rejected without exhausting database query pools.

### DD-007: Email Notification Deferral
* **Status:** `APPROVED`
* **Date:** 2026-08-17
* **Context:** A production contact flow usually alerts the host owner via email, but no SMTP or transactional email provider (like SendGrid/Resend) is configured in the current project scope.
* **Decision:** Defer email notifications for V1. Log incoming submissions securely in PostgreSQL via Prisma where the host owner can inspect and manage them directly via the protected `/admin/inquiries` panel.
* **Consequences:** Eliminates external service dependencies for Phase 4B while preserving architecture sockets to insert transactional transport layers later.


