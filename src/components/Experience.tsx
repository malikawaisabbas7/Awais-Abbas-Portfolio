"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Journey"
          title="My growth as an engineer"
          subtitle="From first lines of code to shipping full mobile applications — here's the timeline."
        />

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent sm:left-1/2" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className={`relative flex flex-col gap-4 pl-12 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0 ${
                  i % 2 === 0 ? "" : "sm:[direction:rtl]"
                }`}
              >
                <span className="absolute left-2.5 top-1 h-3 w-3 -translate-x-1/2 rounded-full bg-gradient-to-br from-primary to-secondary ring-4 ring-background sm:left-1/2" />

                <div className={`hidden sm:block ${i % 2 === 0 ? "" : "[direction:ltr]"}`} />

                <div className={`glass rounded-2xl p-6 ${i % 2 === 0 ? "" : "[direction:ltr]"}`}>
                  <span className="gradient-text text-sm font-bold">{item.year}</span>
                  <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
