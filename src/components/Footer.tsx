"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold">
              Awais<span className="gradient-text">.Abbas</span>
            </p>
            <p className="mt-1 text-sm text-muted">Android Developer specializing in Kotlin, Jetpack Compose and modern mobile architecture.</p>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-start">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">Quick Links</p>
            <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="text-sm text-muted transition-colors hover:text-primary">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 sm:items-end">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">Connect</p>
            <div className="flex gap-3">
              <a href="https://github.com/malikawaisabbas7" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:scale-110">
                <FaGithub size={16} />
              </a>
              <a href="https://linkedin.com/in/malikawaisabbas7" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 ttransition-all duration-300 hover:-translate-y-1 hover:scale-110">
                <FaLinkedin size={16} />
              </a>
              <a href="mailto:malikawaisabbas7@gmail.com" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:scale-110">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()}  Designed & Developed by  Awais Abbas.
Built with Next.js, TypeScript & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
