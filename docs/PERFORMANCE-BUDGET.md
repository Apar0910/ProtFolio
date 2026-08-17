# AuRoneX — Performance Budget & Guidelines

This document defines initial performance budgets, visual constraints, accessibility targets, and development guidelines for the **AuRoneX** platform.

---

## 1. Target Metrics

To guarantee optimal operation across low-end mobile devices and slower networks (e.g. mobile 3G), development must adhere to the following metrics:

| Metric | Target Value | Measurement Context |
| :--- | :--- | :--- |
| **Lighthouse Performance Score** | `≥ 85` | Mobile Device Simulation (Moto G4 on slow 4G) |
| **First Contentful Paint (FCP)** | `≤ 1.5s` | Desktop & Mobile |
| **Largest Contentful Paint (LCP)** | `≤ 2.5s` | Desktop & Mobile |
| **Cumulative Layout Shift (CLS)** | `≤ 0.1` | Visual stability during assets loading |
| **Hero 3D Asset File Size** | `≤ 2.0 MB` | Draco-compressed `.glb`/`.gltf` mesh |
| **Initial JavaScript Payload** | `≤ 150 kB` | First load JS size (gzip) |

---

## 2. 3D & Graphics Guidelines

Immersive 3D experiences must not compromise basic page usability.
* **Progressive Enhancement:** The site must remain fully readable and usable even if WebGL is disabled or fails to initialize. Navigation, project links, contact forms, and resume downloads must be standard semantic HTML elements.
* **Assets Compression:** All WebGL models must utilize Draco compression and mesh optimization tools (e.g. `gltf-pipeline`, `glTF-Transform`) to keep file sizes within the **2 MB budget**.
* **Shared Textures:** Maximize performance by using low-resolution texture sheets (e.g. 1024x1024) and shared materials to limit GPU draw calls.
* **Lazy Loading Canvas:** Heavy modules (`Three.js`, `React Three Fiber`, `@react-three/drei`) must be dynamically imported via Next.js `next/dynamic` (`ssr: false`) to ensure they do not block initial DOM painting.

---

## 3. Server-Side Rendering (SSR) Priority
* **Text Accessibility:** All project text, headlines, bios, and timeline events must be pre-rendered on the server (RSC) to ensure search crawlers (SEO) and screen readers (a11y) can immediately parse information without executing complex client-side JS or 3D loops.

---

## 4. Animation & Motion Budgets

* **User Motion Preferences:** Respect system settings. If `prefers-reduced-motion` is active, disable all non-essential kinetic scroll behaviors, camera shifts, and UI slider animations. Provide clean static fallbacks.
* **Operational Boundary separation:**
  - **GSAP:** Solely manages WebGL camera motions and large scroll triggers.
  - **Framer Motion:** Restricted to micro-interactions on UI nodes (e.g., hover scaling, slide-out menus).

---

## 5. Development Code Splitting
* Ensure that large graphical libraries do not enter the bundle path of non-3D routes (e.g. contact forms or plain-text case studies). Use route-based dynamic splitting.
