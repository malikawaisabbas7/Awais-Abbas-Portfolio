"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ExternalLink,
  Layers,
  Cpu,
  Smartphone,
  CheckCircle2,
  Play,
  Images,
  FolderGit2,
  AlertCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import type { Project } from "@/data/projects";
import ImageMagnifier from "./ImageMagnifier";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <ProjectModalDialog key={project.id} project={project} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}

function ProjectModalDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDemoGif, setShowDemoGif] = useState(false);

  const currentScreenshot =
    project.screenshots.length > 0
      ? project.screenshots[activeIndex] ?? project.screenshots[0]
      : null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#D8C9AE] bg-[#E5D3AF] shadow-2xl"
      >
        {/* Sticky Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C9AE] bg-[#E5D3AF]/90 px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
              {project.badge}
            </span>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-xl font-bold text-foreground sm:text-2xl"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D8C9AE] bg-white/5 text-muted transition-colors hover:border-[#790D16]/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.25fr]">
            {/* Left: Visual Showcase (Screenshots / Demo GIF or Verified Module Summary) */}
            <div className="space-y-4">
              {currentScreenshot ? (
                <>
                  <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#D8C9AE] bg-[#E5D3AF] p-4">
                    {/* Media Mode Switcher if demo GIF is available */}
                    {project.demoGif && (
                      <div className="mb-3 flex items-center gap-2 rounded-lg border border-[#D8C9AE] bg-[#E5D3AF] p-1">
                        <button
                          type="button"
                          onClick={() => setShowDemoGif(false)}
                          className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                            !showDemoGif
                              ? "bg-primary text-[#29231C]"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          <Images size={13} /> Screenshots
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowDemoGif(true)}
                          className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                            showDemoGif
                              ? "bg-primary text-[#29231C]"
                              : "text-muted hover:text-foreground"
                          }`}
                        >
                          <Play size={13} /> Live Demo GIF
                        </button>
                      </div>
                    )}

                    <div className="relative aspect-[9/19.5] w-full max-w-[235px] overflow-hidden rounded-[1.75rem] border-[6px] border-[#D8C9AE] bg-black shadow-2xl">
                      {showDemoGif && project.demoGif ? (
                        <Image
                          src={project.demoGif}
                          alt={`${project.title} live demonstration`}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      ) : (
                        <ImageMagnifier
                          src={currentScreenshot.src}
                          alt={currentScreenshot.alt}
                          zoom={2.3}
                          lensSize={132}
                        >
                          <Image
                            src={currentScreenshot.src}
                            alt={currentScreenshot.alt}
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 235px, 260px"
                            className="object-contain"
                          />
                        </ImageMagnifier>
                      )}
                    </div>

                    <p className="mt-3 text-center text-xs text-muted">
                      {showDemoGif
                        ? `Recorded walkthrough from ${project.repoLabel}`
                        : currentScreenshot.caption}
                    </p>
                  </div>

                  {/* Thumbnails */}
                  {!showDemoGif && project.screenshots.length > 1 && (
                    <div className="flex flex-wrap justify-center gap-2">
                      {project.screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                          className={`relative h-16 w-9 overflow-hidden rounded-lg border transition-all ${
                            activeIndex === idx
                              ? "border-secondary ring-2 ring-secondary/40"
                              : "border-[#D8C9AE] opacity-60 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            unoptimized
                            sizes="40px"
                            className="object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-2xl border border-[#D8C9AE] bg-[#E5D3AF] p-6">
                  <div className="mb-3 flex items-center gap-2 text-secondary">
                    <FolderGit2 size={18} />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      Verified Repository Module
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {project.title}
                  </p>
                  {project.moduleSummary && (
                    <>
                      <p className="mt-2 break-all rounded-lg border border-[#D8C9AE] bg-[#E5D3AF] px-3 py-2 font-mono text-xs text-muted">
                        {project.moduleSummary.packagePath}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {project.moduleSummary.components.map((comp) => (
                          <li
                            key={comp}
                            className="flex items-start gap-2 text-xs text-muted"
                          >
                            <CheckCircle2
                              size={14}
                              className="mt-0.5 shrink-0 text-secondary"
                            />
                            <span>{comp}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}

              {/* Quick Technical Metadata */}
              <div className="space-y-2.5 rounded-xl border border-[#D8C9AE] bg-[#E5D3AF] p-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Smartphone size={15} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <span className="font-mono text-[11px] uppercase text-muted">
                      UI Toolkit
                    </span>
                    <p className="mt-0.5 font-medium text-foreground">
                      {project.uiToolkit}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers size={15} className="mt-0.5 shrink-0 text-secondary" />
                  <div>
                    <span className="font-mono text-[11px] uppercase text-muted">
                      Architecture
                    </span>
                    <p className="mt-0.5 font-medium text-foreground">
                      {project.architecture}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Cpu size={15} className="mt-0.5 shrink-0 text-primary" />
                  <div>
                    <span className="font-mono text-[11px] uppercase text-muted">
                      Platform Target
                    </span>
                    <p className="mt-0.5 font-medium text-foreground">
                      {project.sdkRange}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Problem, Solution, Features, Highlights, Tech */}
            <div className="space-y-6">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#D8C9AE] bg-[#E5D3AF] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-primary">
                    Problem Statement
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {project.problemStatement}
                  </p>
                </div>
                <div className="rounded-xl border border-[#D8C9AE] bg-[#E5D3AF] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-secondary">
                    Solution
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Key Features
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 rounded-lg border border-[#D8C9AE] bg-white/[0.02] p-2.5 text-xs text-muted"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Engineering & Implementation Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {project.implementationHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.scopeNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-secondary/25 bg-secondary/5 p-3.5 text-xs text-muted">
                  <AlertCircle
                    size={16}
                    className="mt-0.5 shrink-0 text-secondary"
                  />
                  <span>{project.scopeNote}</span>
                </div>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-secondary">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#D8C9AE] bg-[#E5D3AF] px-2.5 py-1 font-mono text-xs text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#D8C9AE] pt-5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-[#29231C] transition-colors hover:bg-primary/90"
                >
                  <FaGithub size={16} />
                  View Repository on GitHub
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[#D8C9AE] bg-white/5 px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
