"use client";

import { motion } from "framer-motion";
import { GraduationCap, Smartphone, Target, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";

const highlights = [
  {
    icon: GraduationCap,
title: "Software Engineering Graduate",
desc: "BS Software Engineering graduate with a strong foundation in software design, problem solving, and Android application development.",
  },
  {
    icon: Smartphone,
    title: "Android Developer",
    desc: "Building modern Android applications using Kotlin, Jetpack Compose, MVVM, Room Database, Firebase, and REST APIs.",
  },
  {
    icon: Sparkles,
    title: "Clean Code Advocate",
    desc: "Focused on writing clean, maintainable, and efficient code while following Android development best practices.", 
  },
  {
    icon: Target,
    title: "Career Goal",
    desc: "Growing as a professional Android Engineer and contributing to innovative mobile applications that solve real-world problems.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Building Modern Android Applications"
          subtitle="Software Engineering graduate specializing in Android development with Kotlin. Passionate about building scalable, user-friendly mobile applications using modern Android technologies."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass group rounded-2xl p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white transition-transform group-hover:scale-110">
                <item.icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
