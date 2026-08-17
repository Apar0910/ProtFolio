# AuRoneX — Phase 1A Technical Architecture

This document outlines the proposed systems architecture, technology decisions, and integration strategies for the **AuRoneX** portfolio and management platform.

---

## 1. System Overview

AuRoneX is structured as a unified, data-driven application composed of a public-facing cinematic presentation layer and a private content management dashboard. 

The architecture guarantees that all portfolio content (skills, projects, experiences) is retrieved from a dynamic database layer, separating visual layout from database entities.

```mermaid
graph TD
    %% Core client layer
    Client[Web Client: App Router] --> PublicUI[2D Portfolio & Lab UI]
    Client --> WebGL[3D WebGL Canvas R3F]
    Client --> AdminUI[Admin CMS Dashboard]

    %% Next.js Boundary
    subgraph NextJS [Next.js App Server]
        PublicUI -.-> RSC[React Server Components]
        AdminUI --> ServerActions[Server Actions & API Routes]
        RSC --> API[Internal Data Fetching]
        ServerActions --> Middleware[Auth.js Middleware]
    end

    %% Storage & Infrastructure
    Middleware --> Prisma[Prisma ORM]
    API --> Prisma
    Prisma --> DB[(PostgreSQL Database)]

    %% Media Optimization
    PublicUI --> Cloudinary[Cloudinary CDN]
    WebGL --> ObjectStorage[Asset Storage / S3 / Vercel Blob]
```

---

## 2. Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Framework** | Next.js 14+ (App Router) | React Server Components for SEO/performance; Server Actions for secure DB updates. |
| **Language** | TypeScript | Strong typing across data schemas, components, and 3D vector logic. |
| **Styling** | Tailwind CSS & shadcn/ui | Design speed, tokenized theme control, and accessible accessible primitives. |
| **3D Rendering** | Three.js / React Three Fiber / @react-three/drei | Immersive WebGL integrations with react-friendly declarative composition. |
| **Animations** | GSAP & Framer Motion | GSAP for high-performance scroll triggers; Framer Motion for micro-interactions. |
| **Database** | PostgreSQL | Robust relational data handling for projects, categories, and audit logs. |
| **ORM** | Prisma | Safe migrations, auto-generated TypeScript clients, and developer velocity. |
| **Authentication**| Auth.js (NextAuth.js) | Flexible authentication, credential security, and middleware integration. |
| **Media Service** | Cloudinary | Auto-optimization of image/video assets, cropping, and lightning-fast delivery. |
| **Deployment** | Vercel | Seamless Next.js deployments, global CDN edge, and preview branch features. |

---

## 3. Frontend Architecture

The client side leverages the Next.js App Router paradigm, enforcing a clean separation between static server components and interactive client containers.

### Component Taxonomy
* **Server Components (RSC):** Utilized for structural shells, SEO meta tags, navigation menus, and standard textual data presentation (e.g., project descriptions, timeline lists).
* **Client Components (RCC):** Used for interactive cards, forms, canvas integrations, and animation timelines. Declared with `"use client"`.

### Layout & Theme System
* **Theme Control:** Managed via Tailwind CSS variables integrated with CSS custom properties to allow smooth transition toggling (e.g., light, technical dark).
* **Component Kit:** UI controls constructed using Radix UI primitives styled with Tailwind via the `shadcn/ui` template.

### State Management
* **Global State:** Minimal global state is utilized. A lightweight Zustand store is used to synchronize the state between the 3D Canvas environment (e.g., current camera target, selected active 3D node) and the 2D HTML overlays.

---

## 4. Backend Architecture

The Next.js backend leverages serverless compute endpoints, providing efficient communication interfaces for content management and contact submission.

* **Server Actions:** Primary channel for administrative actions (e.g., creating, updating, deleting database items). Enforces schema verification via `zod`.
* **API Endpoints (`/app/api/...`):** Exposes JSON feeds for potential integrations and handles cross-origin webhooks (e.g., Cloudinary media status reports).
* **Data Flow Protection:** Secure endpoints utilize Middleware verification hooks to validate active administrative sessions before executing mutations.

---

## 5. Database Direction

A relational database design in PostgreSQL maintains clean links between skill graphs, portfolio objects, and professional experiences.

```mermaid
erDiagram
    SKILL ||--o{ PROJECT_SKILL : requires
    PROJECT ||--o{ PROJECT_SKILL : features
    PROJECT ||--o{ PROJECT_MEDIA : includes
    PROJECT {
        string id PK
        string title
        string slug
        string description
        string category
        date completedDate
        string projectUrl
        string githubUrl
        boolean featured
    }
    SKILL {
        string id PK
        string name
        string category
        int proficiency
        boolean featured
    }
    EXPERIENCE {
        string id PK
        string company
        string role
        string location
        date startDate
        date endDate
        string description
    }
    INQUIRY {
        string id PK
        string clientName
        string clientEmail
        string message
        date submittedAt
        string status
    }
```

* **Prisma Schema:** Kept in control under the `/prisma/schema.prisma` configuration file.
* **Migrations:** Managed through Prisma Migrations (`prisma migrate dev`) to ensure version-controlled schema modifications.

---

## 6. Authentication Direction

Administrative routes (`/admin/*`) are blocked behind security protocols to prevent unauthorized data tampering.

* **Core Engine:** Auth.js (NextAuth.js) manages administration identity validation.
* **Authentication Provider:** Secured via a strict OAuth login workflow (e.g., linking directly to Apar's GitHub profile) or standard credentials with rate-limiting, restricting user registration to a single administrator profile.
* **Session Lifecycle:** Managed via JSON Web Tokens (JWT) stored in secure, `HttpOnly`, `SameSite=Lax` cookies.

---

## 7. Media & Storage Direction

Optimized media pipelines avoid performance issues caused by loading heavy graphical elements.

* **Cloudinary Pipelines:** All static raster images (e.g., screenshots, render previews) are offloaded to Cloudinary. Frontend elements request optimized formats (WebP/AVIF) and resolution breakpoints automatically.
* **3D Asset Management:** High-density 3D models (`.glb`, `.gltf`) and texture maps are stored in optimized storage buckets (e.g., AWS S3 or Vercel Blob). These assets are dynamically fetched by the client's Three.js environment on-demand.

---

## 8. 3D Architecture Direction

The immersive showcase uses React Three Fiber (R3F) within isolated render boxes.

```mermaid
graph TD
    R3F[React Three Fiber Canvas] --> Lights[Custom Lighting & Shadows]
    R3F --> Controls[Camera & Orbit Controls]
    R3F --> Suspense[React.Suspense Boundary]
    Suspense --> Loader[Asset Loader: useGLTF]
    Loader --> CompressedMesh[Compressed GLTF Models / Draco]
    CompressedMesh --> Shader[Custom Shaders / Materials]
```

* **Asset Loading Optimization:** Models are optimized utilizing Draco compression to decrease binary footprints.
* **Lazy Loading:** Canvas modules are loaded using dynamic imports (`next/dynamic` with `ssr: false`) to prevent rendering delays on pages that do not immediately feature 3D layouts.
* **Device Fallback:** A device capabilities check runs before initialization. If the system reports low GPU performance, high-density WebGL meshes degrade to static images or simplified 2D layouts.

---

## 9. Animation Architecture

To prevent layout recalculation issues and visual jittering, animations are split by operational scope.

* **Scroll-Triggered Motion (GSAP & ScrollTrigger):** Drives complex animations such as camera movements along spline paths, page-wide parallax timelines, and coordinated transformations of 3D entities based on scroll position.
* **Interactive UI Transitions (Framer Motion):** Controls component transitions such as sliding panels, modal window popups, hover states on cards, and filtering transitions.
* **Coordination Rule:** Framer Motion deals exclusively with CSS transforms and opacity on standard DOM components. GSAP directly manipulates the properties of Three.js objects inside the Canvas or page-level container transformations.

---

## 10. Deployment Architecture

AuRoneX is configured to compile and run in a serverless cloud environment.

* **Hosting Environment:** Vercel deploys the application code, optimizing page-rendering via Next.js ISR (Incremental Static Regeneration) where possible.
* **Asset Distribution:** Client assets, fonts, and scripts are delivered via the global Vercel CDN network.
* **Deploy Lifecycles:** Continuous Integration pipelines automatically validate linting rules and run build procedures when code is committed to GitHub.

---

## 11. Security Considerations

A foundational focus on application integrity reduces vector surfaces for potential exploits.

* **Input Sanitization:** Validate all client payloads using `zod` schemas. Ensure that administrative markdown blocks are sanitized before rendering to mitigate XSS (Cross-Site Scripting).
* **API Protection:** Impose strict rate-limiting on sensitive API endpoints, such as the portfolio's `/api/contact` route.
* **Access Control:** Enforce middleware checks on `/admin/*` routes to block unauthorized data manipulation.

---

## 12. Performance Considerations

Immersive presentations must operate smoothly on mobile web browsers.

* **RSC Optimization:** Deliver standard pages as pre-rendered static HTML structures, keeping JS bundle sizes small.
* **3D Optimization:** Keep polygon counts of models low, utilize shared texture sheets, and dynamically reduce render passes depending on frame rates.
* **Asset Optimization:** Enforce standard layouts with modern web fonts using `next/font` for local font caching.

---

## 13. Future Scalability Considerations

* **Modular CMS Exporters:** Keep the database schemas independent of Next.js conventions to allow decoupling the CMS into a dedicated admin microservice if needed.
* **External 3D Asset Sinks:** Standardize model ingestion pipelines so that future 3D meshes can be registered and fetched from remote bucket locations seamlessly.

---

## 14. Major Architectural Risks

| Risk Name | Description | Mitigation Strategy |
| :--- | :--- | :--- |
| **WebGL Performance Lag** | Low-end mobile screens experience frame rate drops during 3D scroll triggers. | Automatically disable shadow maps and reduce rendering resolution if the frame rate drops below 30 FPS. Provide a user-facing toggle to disable WebGL. |
| **DOM Engine Conflicts** | GSAP and Framer Motion animating the same elements, leading to layout thrashing. | Maintain strict separation of concerns. GSAP controls WebGL objects and scroll splines; Framer Motion handles standard UI transitions. |
| **SEO and Core Web Vitals** | Heavy JS packages (GSAP, Three.js) impacting PageSpeed scores. | Dynamic import of all 3D canvas modules. The initial page load features static Server Components. |

---

## 15. Open Questions

1. **Database Hosting Location:** Which PostgreSQL host (e.g., Supabase, Neon, Vercel Postgres) will be utilized for the live development and production cycles?
2. **CAD Asset Ingestion Pipeline:** Will CAD files be exported manually to `.glb` format by Apar Swaroop, or does the pipeline require support for automated file conversions (e.g., `.step` or `.obj` files converted on upload)?
3. **Admin Registration Process:** Should the first run of the application allow a one-time credential initialization, or will administration profiles be hardcoded in environment variables mapping to specific OAuth profiles (e.g., GitHub User IDs)?
