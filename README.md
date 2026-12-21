# Awais Abbas — Android Developer Portfolio

Personal portfolio website for **Awais Abbas**, showcasing native Android applications built with **Kotlin**, **Jetpack Compose**, **XML Views**, and modern Android architecture (**MVVM**, **Hilt/Koin**, **Room**, **BLE**, **Media3**).

**Live Site:** https://awaisabbas.vercel.app/

---

## Key Features

- **Project Showcase & Interactive Modal:** 9+ native Android projects with architecture breakdowns, tech stacks, screenshots, GIF demos, image magnification, and GitHub links.
- **Dedicated Skill Pages (`/skills/[slug]`):** 24 statically generated pages detailing core Android skills, tools, and related projects.
- **Live GitHub Integration:** Fetches repository metadata from GitHub with curated fallback data.
- **Experience, Education & Certifications:** Timeline covering MindByte Studios, CodeAlpha, independent Android engineering, and downloadable certificates/resume.
- **Contact Form:** EmailJS-powered contact form with direct email, phone, GitHub, and LinkedIn links.
- **SEO & Performance:** Static Site Generation (SSG), Open Graph / Twitter metadata, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** `lucide-react`, `react-icons`
- **Contact:** `@emailjs/browser`
- **Deployment:** Vercel

---

## Project Structure

```text
src/
  app/
    layout.tsx                  # Root layout, fonts, SEO metadata, JSON-LD
    page.tsx                    # Main landing page
    globals.css                 # Tailwind v4 theme tokens and utilities
    robots.ts                   # Robots metadata route
    sitemap.ts                  # Sitemap metadata route
    skills/[slug]/page.tsx      # Dynamic SSG skill detail pages
  components/
    Navbar.tsx, Hero.tsx, TechMarquee.tsx, About.tsx, WhatICanDo.tsx,
    Skills.tsx, SkillIcon.tsx, Projects.tsx, ProjectModal.tsx,
    ImageMagnifier.tsx, Experience.tsx, Certifications.tsx,
    GithubStats.tsx, Contact.tsx, Footer.tsx, SectionHeading.tsx,
    MotionPrimitives.tsx, CustomCursor.tsx, ScrollProgress.tsx, BackToTop.tsx
  data/
    content.ts                  # Profile, skills, experience, education, certifications
    projects.ts                 # Android project details, highlights, screenshots
    skillsDetail.ts             # Detailed skill page content
  lib/
    motion.ts                   # Shared Framer Motion variants and transitions
public/
  profile.png                   # Profile photo
  resume.pdf                    # Downloadable CV
  certificates/                 # Certificate PDFs
  projects/                     # Project screenshots and demo GIFs
```

---

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Environment Variables (Optional — for Contact Form)

Create a `.env.local` file in the root directory if you want EmailJS enabled locally (set these same variables in Vercel **Project Settings → Environment Variables**):

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build the production bundle
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint

---

## Connect

- **Portfolio:** https://awaisabbas.vercel.app/
- **GitHub:** https://github.com/malikawaisabbas7
- **LinkedIn:** https://www.linkedin.com/in/awaisabbas7/
