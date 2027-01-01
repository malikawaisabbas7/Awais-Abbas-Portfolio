"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import ProjectModal from "./ProjectModal";
import ImageMagnifier from "./ImageMagnifier";
import { TiltCard } from "./MotionPrimitives";
import { easeOutExpo, springSnappy, viewportOnce } from "@/lib/motion";

const FEATURED_GRID_IDS = new Set([
  "meeting-alert",
  "spin-decision-wheel",
  "bluetooth-tracker",
  "local-music-player",
  "grocery-budget-manager",
  "weather-news-app",
  "contacts-call-log",
]);

function ProjectGridCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const currentShot = project.screenshots[activeShot] ?? project.screenshots[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={viewportOnce}
      transition={{
        duration: 0.4,
        delay: (index % 3) * 0.05,
        ease: easeOutExpo,
      }}
    >
      <TiltCard maxTilt={3.5} className="rounded-2xl">
        <div className="surface-card surface-card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
          {/* Top Visual Preview: Masked Grid + Glow + Optical Magnifier */}
          {currentShot ? (
            project.id === "meeting-alert" ? (
              <div className="relative flex min-h-[340px] flex-col justify-center overflow-hidden border-b border-[#46516B]/80 bg-[linear-gradient(145deg,#202A45,#151D32)] px-3 pb-5 pt-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 inset-y-6 rounded-full bg-primary/20 opacity-40 blur-[55px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 subtle-grid [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]"
                />
                <div className="relative z-10 flex items-end justify-center gap-2.5 sm:gap-3">
                  {[project.screenshots[1], project.screenshots[0], project.screenshots[2]].map(
                    (shot, shotIndex) =>
                      shot && (
                        <div
                          key={shot.src}
                          className={shotIndex === 1 ? "w-[100px] shrink-0 sm:w-[112px]" : "w-[64px] shrink-0 sm:w-[72px]"}
                        >
                          <div
                            className={
                              shotIndex === 1
                                ? "relative aspect-[9/19.5] overflow-hidden rounded-[1.15rem] border-[4px] border-[#46516B] bg-black shadow-xl"
                                : "relative aspect-[9/19.5] overflow-hidden rounded-[0.9rem] border-[3px] border-[#46516B] bg-black/90 opacity-90 shadow-lg"
                            }
                          >
                            <Image
                              src={shot.src}
                              alt={shot.alt}
                              fill
                              unoptimized
                              sizes={shotIndex === 1 ? "(max-width: 640px) 100px, 112px" : "(max-width: 640px) 64px, 72px"}
                              className="object-contain"
                            />
                          </div>
                          <p className="mt-2 line-clamp-2 text-center font-mono text-[9px] leading-tight text-muted">
                            {shotIndex === 1
                              ? "DASHBOARD"
                              : shotIndex === 0
                                ? "ALERTS"
                                : "SETTINGS"}
                          </p>
                        </div>
                      )
                  )}
                </div>
                <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                    Android app · In development
                  </span>
                </div>
              </div>
            ) : (
            <div className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden border-b border-[#46516B]/80 bg-[linear-gradient(145deg,#202A45,#151D32)] px-4 pt-7 pb-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 inset-y-6 rounded-full bg-primary/20 opacity-40 blur-[55px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 subtle-grid [mask-image:radial-gradient(75%_65%_at_50%_50%,black,transparent)]"
              />

              <div className="relative z-10 aspect-[9/19.5] w-[148px] overflow-hidden rounded-[1.35rem] border-[4px] border-[#46516B] bg-black shadow-xl transition-transform duration-300 group-hover:scale-[1.03]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentShot.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative h-full w-full"
                  >
                    <ImageMagnifier
                      src={currentShot.src}
                      alt={currentShot.alt}
                      zoom={2.2}
                      lensSize={110}
                    >
                      <Image
                        src={currentShot.src}
                        alt={currentShot.alt}
                        fill
                        sizes="140px"
                        unoptimized
                        className="object-contain"
                      />
                    </ImageMagnifier>
                  </motion.div>
                </AnimatePresence>
              </div>

              {project.screenshots.length > 1 && (
                <div className="relative z-10 mt-3 flex flex-wrap justify-center gap-1.5">
                  {project.screenshots.slice(0, 4).map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShot(idx)}
                      aria-label={`Preview ${project.title} screen ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        activeShot === idx
                          ? "w-5 bg-secondary"
                          : "w-1.5 bg-white/25 hover:bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            )
          ) : (
            <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden border-b border-[#46516B] bg-[#1A2239] p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 subtle-grid opacity-70"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-secondary">
                  <FolderGit2 size={14} />
                  Verified Code Module
                </span>
                <span className="rounded border border-[#46516B] bg-[#252F4B] px-2 py-0.5 font-mono text-[10px] text-muted">
                  Kotlin
                </span>
              </div>
              {project.moduleSummary && (
                <div className="relative z-10 space-y-2">
                  <p className="truncate font-mono text-[11px] text-foreground/90">
                    {project.moduleSummary.packagePath}
                  </p>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted">
                    {project.moduleSummary.components[0]}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Compact Card Body */}
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-secondary">
                {project.badge}
              </span>
              <span className="font-mono text-[10px] text-muted">
                {project.sdkRange.split(" ")[0]} {project.sdkRange.split(" ")[1]}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">
              {project.description}
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted/90">
              <Layers size={12} className="shrink-0 text-secondary" />
              <span className="truncate">{project.architecture}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#46516B] bg-[#1A2239] px-2 py-0.5 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="rounded border border-[#46516B] bg-[#1A2239] px-2 py-0.5 font-mono text-[11px] text-secondary">
                  +{project.tech.length - 4}
                </span>
              )}
            </div>

            <div className="relative z-20 mt-4 flex items-center justify-between gap-2 border-t border-[#46516B] pt-4">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground"
              >
                <FaGithub size={14} />
                GitHub
              </a>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1 rounded-lg bg-primary/15 px-3 py-1.5 text-xs font-semibold text-secondary transition-colors hover:bg-primary hover:text-[#1E2640] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                View Details
                <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<"featured" | "all" | "compose" | "xml">(
    "featured"
  );

  const visibleProjects = projects.filter((p) => {
    if (filter === "featured") return FEATURED_GRID_IDS.has(p.id);
    if (filter === "compose") {
      return p.tech.some((t) => t.toLowerCase().includes("compose"));
    }
    if (filter === "xml") {
      return !p.tech.some((t) => t.toLowerCase().includes("compose"));
    }
    return true;
  });

  return (
    <section
      id="projects"
      className="section-pad border-t border-[#46516B]/75 bg-[linear-gradient(180deg,rgba(37,47,75,0.38),rgba(30,38,64,0.12))]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Native Android Applications"
          subtitle="Explore real Kotlin Android apps built with Jetpack Compose, XML Views, MVVM, Room, Hilt/Koin, BLE, and Media3. Hover screenshots to magnify or click View Details for full case studies."
          align="center"
        />

        {/* Filter Bar */}
        <div className="mb-10 flex justify-center">
          <div
            role="group"
            aria-label="Filter Android projects"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#46516B] bg-[#252F4B] p-1"
          >
            {[
              { id: "featured", label: "Featured (7)" },
              { id: "all", label: `All Apps (${projects.length})` },
              { id: "compose", label: "Jetpack Compose" },
              { id: "xml", label: "XML & Platform" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setFilter(
                      tab.id as "featured" | "all" | "compose" | "xml"
                    )
                  }
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    active
                      ? "text-[#F3F4F8]"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={springSnappy}
                      className="absolute inset-0 rounded-lg bg-primary"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <ProjectGridCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
