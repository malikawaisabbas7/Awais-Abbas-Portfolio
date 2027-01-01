import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/data/content";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#46516B] bg-[#182139] py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold text-foreground">
              {siteConfig.name}
            </p>
            <p className="mt-1 max-w-md text-sm text-muted">
              Android Developer specializing in Kotlin, Jetpack Compose, XML
              Views, and maintainable native Android applications.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#46516B] bg-[#252F4B] text-muted transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#46516B] bg-[#252F4B] text-muted transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email Awais Abbas"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#46516B] bg-[#252F4B] text-muted transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#46516B] pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Awais Abbas. All rights reserved.</p>
          <p className="font-mono">Built with Next.js, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
