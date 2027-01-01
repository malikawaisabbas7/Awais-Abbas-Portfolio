"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Code2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  fallbackGithubRepos,
  siteConfig,
  type FallbackGithubRepo,
} from "@/data/content";
import SectionHeading from "./SectionHeading";
import {
  easeOutExpo,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "@/lib/motion";

interface GithubProfile {
  login: string;
  public_repos: number;
  html_url: string;
  bio: string | null;
}

const FEATURED_REPO_NAMES = new Set([
  "SpinDecisionWheel",
  "Bluetooth-Tracker-App",
  "Music-Player-App",
  "GroceryBudgetApp",
  "Internship_Tasks",
  "Fitness-Tracker-App",
  "Language-Learning-App",
  "Flashcard-Quiz-App",
  "Random-Quote-Generator-App",
]);

export default function GithubStats() {
  const [profile, setProfile] = useState<GithubProfile | null>(null);
  const [repos, setRepos] = useState<FallbackGithubRepo[]>(fallbackGithubRepos);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 8000);

    async function loadGithubData() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${siteConfig.githubUsername}`, {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          }),
          fetch(
            `https://api.github.com/users/${siteConfig.githubUsername}/repos?sort=updated&per_page=100`,
            {
              signal: controller.signal,
              headers: { Accept: "application/vnd.github+json" },
            }
          ),
        ]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error(
            `GitHub API returned ${profileRes.status}/${reposRes.status}`
          );
        }

        const profileData = (await profileRes.json()) as GithubProfile;
        const reposData = (await reposRes.json()) as FallbackGithubRepo[];

        const filteredRepos = reposData
          .filter((repo) => FEATURED_REPO_NAMES.has(repo.name))
          .slice(0, 9);

        setProfile(profileData);
        if (filteredRepos.length > 0) {
          setRepos(filteredRepos);
        }
        setUsingFallback(false);
      } catch (err) {
        if ((err as Error).name !== "AbortError" || timedOut) {
          setUsingFallback(true);
        }
      } finally {
        window.clearTimeout(timeoutId);
        setLoading(false);
      }
    }

    loadGithubData();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const kotlinCount = repos.filter((r) => r.language === "Kotlin").length;

  return (
    <section id="github" className="section-pad border-t border-[#46516B]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="GitHub"
          title="Public Repositories & Code"
          subtitle="Verified Android repositories from github.com/malikawaisabbas7 — inspect the Kotlin source code, Gradle setup, and README documentation directly."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.48, ease: easeOutExpo }}
          className="surface-card rounded-2xl p-6 sm:p-8"
        >
          {/* Profile Summary Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#46516B] pb-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-foreground">
                <FaGithub size={22} />
              </div>
              <div>
                <p className="font-display text-base font-bold text-foreground">
                  @{siteConfig.githubUsername}
                </p>
                <p className="font-mono text-xs text-muted">
                  {loading
                    ? "Syncing public repository metadata..."
                    : `${profile?.public_repos ?? 13} public repositories · ${kotlinCount} Android Kotlin apps shown`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={`${siteConfig.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-white/5 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
              >
                <FaGithub size={14} />
                GitHub Repositories
                <ExternalLink size={13} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#46516B] bg-white/5 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary sm:text-sm"
              >
                <FaLinkedin size={14} />
                LinkedIn Profile
                <ExternalLink size={13} />
              </motion.a>
            </div>
          </div>

          {usingFallback && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#46516B] bg-[#1A2239] px-3.5 py-2 text-xs text-muted">
              <AlertCircle size={14} className="shrink-0 text-secondary" />
              <span>
                Showing verified repository snapshot (GitHub public API rate limit
                or network fallback).
              </span>
            </div>
          )}

          {/* Repository Grid */}
          {loading ? (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-36 animate-pulse rounded-xl border border-[#46516B] bg-[#1A2239]/70 p-4"
                />
              ))}
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {repos.map((repo) => (
                <motion.a
                  key={repo.name}
                  variants={staggerItem}
                  whileHover={{ y: -4 }}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#46516B] bg-[#1A2239] p-4 transition-colors hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <FolderGit2
                          size={15}
                          className="shrink-0 text-secondary transition-transform duration-200 group-hover:scale-110"
                        />
                        <h3 className="truncate font-display text-sm font-semibold text-foreground group-hover:text-secondary">
                          {repo.name}
                        </h3>
                      </div>
                      <ExternalLink
                        size={13}
                        className="shrink-0 text-muted opacity-60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </div>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">
                      {repo.description ||
                        "Native Android application repository."}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#46516B] pt-3 font-mono text-[11px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Code2 size={12} className="text-primary" />
                      {repo.language ?? "Kotlin"}
                    </span>
                    <span className="truncate text-[10px] text-muted/80">
                      Updated{" "}
                      {new Date(repo.updated_at).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
