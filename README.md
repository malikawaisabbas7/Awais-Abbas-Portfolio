# Malik Awais Abbas — Portfolio

A premium, production-ready personal portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Tech Stack
- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- Framer Motion (animations)
- lucide-react + react-icons (icons)
- EmailJS-ready contact form

## Getting Started

    npm install
    npm run dev

Open http://localhost:3000.

## Project Structure

    src/
      app/
        layout.tsx        # Root layout, fonts, metadata
        page.tsx           # Assembles all sections
        globals.css        # Design tokens, theme, animations
      components/
        Navbar.tsx, Hero.tsx, About.tsx, Stats.tsx, Skills.tsx,
        Projects.tsx, Experience.tsx, Certifications.tsx,
        GithubStats.tsx, Testimonials.tsx, Contact.tsx, Footer.tsx,
        CustomCursor.tsx, ScrollProgress.tsx, BackToTop.tsx, Loader.tsx,
        ThemeProvider.tsx, MagneticButton.tsx, SectionHeading.tsx
      data/
        content.ts          # Skills, stats, timeline, certifications, testimonials
        projects.ts          # Project showcase data

## Customize

- Profile photo: replace the placeholder in src/components/Hero.tsx (the "MA" block) with an <Image> pointing at /public/profile.jpg.
- Resume: drop your PDF at public/resume.pdf — the Navbar and Hero buttons already link to it.
- Project images: add real screenshots to public/projects/ and swap the gradient placeholders in src/components/Projects.tsx.
- Contact form: wire up EmailJS (already installed) or your own API route inside src/components/Contact.tsx — the handleSubmit function has a commented-out EmailJS call ready to uncomment.
- Colors: all palette tokens live at the top of src/app/globals.css (--color-primary, --color-secondary, etc.).
- Copy: update src/data/content.ts and src/data/projects.ts with your real details.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: Next.js (auto-detected). No extra config needed.
4. Click Deploy.

Or via CLI:

    npm i -g vercel
    vercel

## Scripts

- npm run dev — start dev server
- npm run build — production build
- npm run start — run the production build
- npm run lint — lint the project
