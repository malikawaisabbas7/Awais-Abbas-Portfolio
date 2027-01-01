# Awais Abbas — Android Developer Portfolio

A personal portfolio website for **Awais Abbas**, a Software Engineering graduate and Android Developer focused on native Android applications with **Kotlin**, **Jetpack Compose**, **Android SDK**, and maintainable application architecture.

**Portfolio:** https://awaisabbas.vercel.app/

> The website redesign is being developed on the `portfolio/electric-blue-obsidian-redesign` branch. Production deployment has not been part of this work.

## Featured work

### Meeting Alert — in development

A Kotlin and Jetpack Compose Android application with configurable meeting profiles, keyword rules, caption-text evaluation, alert workflows, and local history.

<table>
  <tr>
    <td width="33%" align="center">
      <img src="https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/g_reg_home.png" alt="Meeting Alert dashboard" width="100%" />
      <sub><b>Dashboard</b></sub>
    </td>
    <td width="33%" align="center">
      <img src="https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/d3_alerts_active.png" alt="Meeting Alert active alerts" width="100%" />
      <sub><b>Alert Center</b></sub>
    </td>
    <td width="33%" align="center">
      <img src="https://raw.githubusercontent.com/malikawaisabbas7/MeetingAlertApp/main/docs/ui-ux/audit_screenshots/e_notification_settings.png" alt="Meeting Alert notification settings" width="100%" />
      <sub><b>Notification Settings</b></sub>
    </td>
  </tr>
</table>

**Development status is intentionally explicit:** these are screenshots of the current development UI, not a final release. Live Google Meet caption capture is not implemented. The caption simulator is a debug-only development tool. Firebase integration source in the repository does not imply that cloud services are deployed or production-verified. Meeting Alert is not presented as a released product.

Other portfolio projects include Spin Decision Wheel, Bluetooth Tracker, Local Music Player, Grocery List & Budget Manager, FitTrack Pro, LinguaFlow, Flashcard Quiz, Random Quote Generator, Weather & News, Contacts & Call Log, and Firebase Push Notifications.

## Website features

- Data-driven project showcase with project details, technology stacks, screenshots, and repository links.
- Dedicated skill detail pages generated from structured content.
- GitHub repository metadata with curated fallback content and bounded loading behavior.
- Experience, education, and certificate sections.
- EmailJS contact form with validation and a mail-client fallback when EmailJS is not configured.
- Responsive navigation, keyboard focus states, reduced-motion support, and dark-only Electric Blue + Obsidian visual design.
- Search metadata, Open Graph/Twitter metadata, JSON-LD, sitemap, and robots metadata.

## Tech stack

- **Framework:** Next.js 16 App Router
- **UI:** React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion
- **Icons:** lucide-react, react-icons
- **Contact:** @emailjs/browser
- **Deployment platform:** Vercel

## Project structure

```text
src/
  app/
    layout.tsx                  # Root layout, fonts, metadata, JSON-LD
    page.tsx                    # Portfolio landing page
    globals.css                 # Theme tokens and global styles
    robots.ts
    sitemap.ts
    skills/[slug]/page.tsx      # Static skill detail pages
  components/                   # Portfolio sections and reusable UI
  data/
    content.ts                  # Profile, skills, experience, education, certificates
    projects.ts                 # Project case-study content
    skillsDetail.ts             # Skill detail page content
  lib/
    motion.ts                   # Shared animation variants
public/
  profile.png                   # Existing profile photograph
  resume.pdf                    # Existing CV
  certificates/
  projects/                     # Real project screenshots and demo assets
```

## Run locally

Requirements: Node.js compatible with the installed Next.js version and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

The contact form uses EmailJS when all three public configuration values are provided. Without them, the form validates the message and offers a mail-client fallback; it does not claim that a message was sent.

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Configure the same values in the appropriate Vercel environment only when preparing a separately approved deployment. Never commit private credentials.

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint

Run the scripts locally before treating the current branch as release-ready.

## Connect

- **Portfolio:** https://awaisabbas.vercel.app/
- **GitHub:** https://github.com/malikawaisabbas7
- **LinkedIn:** https://www.linkedin.com/in/awaisabbas7/
- **Email:** malikawaisabbas7@gmail.com
