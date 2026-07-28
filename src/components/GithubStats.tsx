"use client";

import { motion } from "framer-motion";
import { GitFork, Star, Users, Activity } from "lucide-react";
import { githubStats } from "@/data/content";
import SectionHeading from "./SectionHeading";
import { FaGithub } from "react-icons/fa";

const cards = [
  { icon: GitFork, label: "Repositories", value: githubStats.repos },
  { icon: Users, label: "Followers", value: githubStats.followers },
  { icon: Star, label: "Stars Earned", value: githubStats.stars },
  { icon: Activity, label: "Contributions", value: githubStats.contributions },
];

export default function GithubStats() {
  return (
    <section className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow="GitHub" title="Open-source activity" />

        <div className="glass rounded-2xl p-6 sm:p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                <FaGithub size={20} />
              </div>
              <div>
                <p className="font-semibold">@{githubStats.username}</p>
                <p className="text-xs text-muted">Activity summary</p>
              </div>
            </div>
            <a
              href={`https://github.com/${githubStats.username}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              View Profile
            </a>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
              >
                <c.icon className="mx-auto mb-2 text-primary" size={18} />
                <p className="text-xl font-bold">{c.value}</p>
                <p className="text-xs text-muted">{c.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Contribution graph placeholder */}
          <div
            className="grid gap-1 overflow-hidden"
            style={{ gridTemplateColumns: "repeat(26, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 182 }).map((_, i) => {
              const intensity = (i * 37) % 5;
              const colors = [
                "bg-white/5",
                "bg-primary/25",
                "bg-primary/45",
                "bg-primary/70",
                "bg-primary",
              ];
              return (
                <div
                  key={i}
                  className={`h-3 w-3 rounded-sm ${colors[intensity]}`}
                  title="contribution"
                />
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted">Contribution graph (illustrative placeholder)</p>
        </div>
      </div>
    </section>
  );
}
