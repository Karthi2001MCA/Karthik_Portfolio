"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2, Github } from "lucide-react";
import {
  githubRepos,
  projects,
  type RepoCategory,
} from "@/content/projects";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const CATEGORIES: ("All" | RepoCategory)[] = [
  "All",
  "AI & ML",
  "Data Analytics",
  "Full-Stack & APIs",
  "Academic & CS",
];

export default function Projects() {
  const [filter, setFilter] = useState<"All" | RepoCategory>("All");

  const visibleRepos =
    filter === "All"
      ? githubRepos
      : githubRepos.filter((r) => r.category === filter);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Scene 04 · The Project Universe"
          subtitle="Featured Case Studies &amp; Complete GitHub Archive"
        >
          Projects
        </SectionTitle>

        {/* Featured Case Studies in 3D Perspective */}
        <div className="perspective-world grid gap-7 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <article
                className="perspective-deck g-card-3d card group flex h-full flex-col overflow-hidden"
                style={{ "--i": i } as CSSProperties}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-black">
                  <img
                    src={asset(project.image)}
                    alt={project.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-ui text-[10px] tracking-[0.26em] text-[var(--amber)] uppercase backdrop-blur">
                    0{i + 1} · Featured
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[var(--cream)]">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-ui text-[11px] tracking-[0.2em] text-[var(--amber)] uppercase">
                    {project.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-body)]">
                    {project.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-ui text-xs tracking-[0.22em] text-[var(--cream)] uppercase transition-colors hover:text-[var(--amber)]"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <div className="flex items-center gap-3">
                      {project.links.view && project.links.view !== "#" && (
                        <a
                          href={project.links.view}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-ui text-[11px] tracking-[0.2em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--cream)]"
                        >
                          Live <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.links.code && (
                        <a
                          href={project.links.code}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-ui text-[11px] tracking-[0.2em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--cream)]"
                        >
                          Code <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Complete GitHub Repositories Showcase (All 19 repos from Karthi2001MCA) */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-8 flex flex-col items-start justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
              <div>
                <span className="eyebrow mb-2">
                  <Github className="h-3.5 w-3.5 text-[var(--ink)]" />
                  github.com/Karthi2001MCA
                </span>
                <h3 className="font-editorial text-2xl text-[var(--cream)] sm:text-3xl">
                  All GitHub Repositories ({githubRepos.length})
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFilter(cat)}
                      className={`rounded-full border px-3.5 py-1.5 font-ui text-[11px] tracking-[0.2em] uppercase transition-all ${
                        active
                          ? "border-[var(--ink)] bg-[var(--ink)]/25 text-[var(--cream)]"
                          : "border-white/10 bg-black/50 text-[var(--dim)] hover:border-white/30 hover:text-[var(--cream)]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visibleRepos.map((repo, idx) => (
                <motion.a
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.025, 0.25), ease: [0.16, 1, 0.3, 1] }}
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card card-hover group flex flex-col justify-between p-5"
                >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 text-[var(--amber)]">
                      <FolderGit2 className="h-4 w-4 shrink-0" />
                      <span className="font-ui text-[10px] tracking-[0.24em] uppercase">
                        {String(idx + 1).padStart(2, "0")} · {repo.category}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--dim)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--cream)]" />
                  </div>

                  <h4 className="mt-3 text-base font-bold text-[var(--cream)] group-hover:text-[var(--amber)]">
                    {repo.title}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] text-[var(--dim)]">
                    {repo.name}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-body)]">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="chip">{repo.language}</span>
                  <span className="font-ui text-[10px] tracking-[0.22em] text-[var(--dim)] uppercase">
                    {repo.updatedAt}
                  </span>
                </div>
              </motion.a>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
