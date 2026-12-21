import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Layers, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { getSkillBySlug, skillsCatalog } from "@/data/skillsDetail";
import { projects } from "@/data/projects";
import SkillIcon, { getCategoryAccent } from "@/components/SkillIcon";

export function generateStaticParams() {
  return skillsCatalog.map((skill) => ({ slug: skill.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) {
    return { title: "Skill Not Found | Awais Abbas" };
  }
  return {
    title: `${skill.name} (${skill.category}) | Awais Abbas — Android Developer`,
    description: skill.summary,
  };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);
  if (!skill) notFound();

  const relatedProjects = projects.filter((p) =>
    skill.projectIds.includes(p.id)
  );
  const siblingSkills = skillsCatalog
    .filter((s) => s.category === skill.category && s.slug !== skill.slug)
    .slice(0, 6);

  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-12 sm:px-6 sm:py-16">
      <div className="pointer-events-none fixed inset-0 -z-10 subtle-grid" />
      <div className="pointer-events-none fixed -top-24 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16),rgba(34,211,238,0.06)_50%,transparent_75%)] blur-2xl" />

      <div className="mx-auto max-w-4xl">
        <Link
          href="/#skills"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#121A2B] px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-primary/45 hover:text-foreground"
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>

        {/* Skill Hero Card */}
        <section className="animate-conic-border mt-6 rounded-2xl p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-secondary">
                <SkillIcon iconKey={skill.iconKey} size={28} />
              </div>
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] font-medium ${getCategoryAccent(
                    skill.category
                  )}`}
                >
                  <Sparkles size={11} />
                  {skill.category}
                </span>
                <h1 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-4xl">
                  {skill.name}
                </h1>
              </div>
            </div>

            <span className="rounded-lg border border-white/10 bg-[#0B1020] px-3 py-1.5 font-mono text-xs text-muted">
              Android Stack · Row {skill.row}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {skill.summary}
          </p>

          <div className="mt-6 rounded-xl border border-white/10 bg-[#0B1020] p-5">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary">
              <Layers size={14} />
              How Awais Abbas Uses {skill.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {skill.howIUseIt}
            </p>
          </div>
        </section>

        {/* Related Projects Using This Skill */}
        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Projects Built With {skill.name} ({relatedProjects.length})
          </h2>
          <p className="mt-1 text-sm text-muted">
            Verified repositories from Awais Abbas&apos;s Android portfolio.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {relatedProjects.map((project) => (
              <div
                key={project.id}
                className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    {project.image && (
                      <div className="relative h-20 w-10 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-black">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-secondary">
                        {project.badge}
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-foreground">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-muted">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:underline"
                  >
                    <FaGithub size={13} />
                    Inspect Repo
                    <ExternalLink size={12} />
                  </a>
                  <Link
                    href="/#projects"
                    className="text-xs font-medium text-muted hover:text-foreground"
                  >
                    View in Portfolio →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Skills */}
        {siblingSkills.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted">
              More in {skill.category}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {siblingSkills.map((sib) => (
                <Link
                  key={sib.slug}
                  href={`/skills/${sib.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#121A2B] px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
                >
                  <SkillIcon iconKey={sib.iconKey} size={14} />
                  <span>{sib.name}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
