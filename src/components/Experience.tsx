"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, Award } from "lucide-react";
import { experiences, education } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

export default function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-[#46516B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Experience & Education"
          title="Internships, Independent Builds & Academic Foundation"
          subtitle="Hands-on Android internships alongside independent native app development and a Software Engineering degree."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          {/* Experience Timeline with Animated Line */}
          <div className="relative space-y-6 pl-6">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.85, ease: easeOutExpo }}
              style={{ transformOrigin: "top" }}
              className="absolute top-2 bottom-2 left-[9px] w-px bg-gradient-to-b from-primary via-secondary/60 to-white/10"
            />

            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: easeOutExpo,
                }}
                whileHover={{ y: -3 }}
                className="surface-card surface-card-hover relative rounded-2xl p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-6 flex h-5 w-5 items-center justify-center rounded-full border border-primary/50 bg-[#252F4B]"
                >
                  <span className="h-2 w-2 rounded-full bg-secondary" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={15} className="text-primary" />
                      <span className="font-mono text-xs text-secondary">
                        {exp.organization}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-foreground sm:text-xl">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#46516B] bg-[#252F4B] px-3 py-1 font-mono text-xs text-muted">
                      <Calendar size={12} className="text-primary" />
                      {exp.period}
                    </span>
                    <span className="font-mono text-[11px] text-muted/80">
                      {exp.status}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-muted sm:text-sm"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#46516B] bg-[#252F4B] px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Education Card */}
          <div>
            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: 0.1, ease: easeOutExpo }}
              whileHover={{ y: -4 }}
              className="surface-card surface-card-hover sticky top-24 rounded-2xl p-7"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/10 text-secondary">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                    Education
                  </p>
                  <h3 className="text-lg font-bold text-foreground">
                    Academic Degree
                  </h3>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[#46516B] bg-[#252F4B] p-4">
                <div>
                  <p className="text-base font-bold text-foreground">
                    {education.degree}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {education.institution}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#46516B] pt-3 font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <Calendar size={13} className="text-primary" />
                    {education.period}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-semibold text-foreground">
                      <Award size={13} className="text-secondary" />
                      CGPA: {education.cgpa}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#46516B] bg-[#252F4B] px-2.5 py-1 font-semibold text-muted">
                      Final semester: {education.finalSemesterGpa}
                    </span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
