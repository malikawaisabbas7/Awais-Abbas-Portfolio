"use client";

import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects that show how I think"
          subtitle="A selection of Android applications spanning budgeting, fitness, and language learning — each built with clean architecture and a focus on real user needs."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass flex flex-col overflow-hidden rounded-2xl"
            >
             <div className="relative h-56 overflow-hidden">

  <Image
    src={project.image}
    alt={project.title}
    fill
    className="object-cover transition-transform duration-700 group-hover:scale-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

  {project.featured && (
    <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white shadow-lg">
      Featured
    </span>
  )}
<div className="absolute bottom-5 left-5">
    <h3 className="text-2xl font-bold text-white">
        {project.title}
    </h3>
</div>
</div>

              <div className="flex flex-1 flex-col p-6">
             
                <p className="mb-4 flex-1 text-sm text-muted">{project.description}</p>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-hover
                    className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <FaGithub size={14} /> Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover
                      className="flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <ExternalLink size={14} /> Live
                    </a>
                  )}
                  <button
                    data-cursor-hover
                    className="ml-auto flex items-center gap-1 text-xs font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    Details <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
