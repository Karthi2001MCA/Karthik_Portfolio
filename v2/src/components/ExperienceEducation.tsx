"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/content/experience";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

type TimelineNode = {
  year: string;
  kind: "experience" | "education";
  title: string;
  org: string;
  detail: string;
  image?: string;
};

const nodes: TimelineNode[] = [
  {
    year: "2026",
    kind: "experience",
    title: experience[0].role,
    org: experience[0].company,
    detail: `${experience[0].period} — ${experience[0].description ?? ""}`,
  },
  {
    year: "2025",
    kind: "experience",
    title: experience[1].role,
    org: experience[1].company,
    detail: `${experience[1].period} — ${experience[1].description ?? ""}`,
    image: education[2].image,
  },
  {
    year: "2024",
    kind: "education",
    title: education[0].degree,
    org: education[0].institution,
    detail: education[0].detail,
    image: education[0].image,
  },
  {
    year: "2022",
    kind: "education",
    title: education[1].degree,
    org: education[1].institution,
    detail: education[1].detail,
    image: education[1].image,
  },
];

/**
 * Scene 03 — The Time Machine ("A Journey Through Time").
 * Hovering or clicking any year swings the ember spotlight onto that milestone.
 */
export default function ExperienceEducation() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-y border-white/10 bg-[#060505] py-24"
    >
      {/* Ambient clock-hand spotlight beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04]"
      >
        <div
          className="absolute inset-0 rounded-full transition-transform duration-700 ease-out"
          style={{
            transform: `rotate(${activeIdx * 42 - 60}deg)`,
            background:
              "conic-gradient(from -18deg at 50% 50%, rgba(255,160,60,0.16) 0deg, rgba(222,27,28,0.12) 22deg, transparent 48deg)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Scene 03 · The Time Machine"
          subtitle="Select or hover a year to focus the beam"
        >
          A Journey Through Time
        </SectionTitle>

        {/* Interactive Year Dial */}
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {nodes.map((node, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={`${node.year}-${node.title}`}
                  type="button"
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                  className={`rounded-full border px-5 py-2 font-ui text-xs tracking-[0.28em] uppercase transition-all duration-300 ${
                    active
                      ? "border-[var(--amber)] bg-[var(--ink)]/25 text-[var(--cream)] shadow-[0_0_24px_rgba(255,160,60,0.3)]"
                      : "border-white/10 bg-black/50 text-[var(--dim)] hover:border-white/30 hover:text-[var(--cream)]"
                  }`}
                >
                  {node.year} · {node.kind === "experience" ? "Role" : "Degree"}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Milestone Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {nodes.map((node, i) => {
            const active = i === activeIdx;
            return (
              <motion.div
                key={`${node.year}-${node.title}`}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(i)}
                animate={{
                  scale: active ? 1.015 : 0.99,
                  opacity: active ? 1 : 0.72,
                }}
                transition={{ duration: 0.35 }}
                className={`card cursor-pointer p-6 transition-colors ${
                  active
                    ? "border-[var(--amber)]/65 shadow-[0_18px_46px_-18px_rgba(255,160,60,0.35)]"
                    : "border-white/10"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {node.image ? (
                      <img
                        src={asset(node.image)}
                        alt={node.org}
                        className="h-12 w-12 rounded-xl border border-white/15 object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--ink)]/40 bg-[var(--ink)]/15 text-[var(--amber)]">
                        {node.kind === "experience" ? (
                          <Briefcase className="h-5 w-5" />
                        ) : (
                          <GraduationCap className="h-5 w-5" />
                        )}
                      </div>
                    )}
                    <div>
                      <span className="font-ui text-[10px] tracking-[0.32em] text-[var(--amber)] uppercase">
                        {node.year} &middot; {node.kind}
                      </span>
                      <h3 className="mt-0.5 text-lg font-bold text-[var(--cream)]">
                        {node.title}
                      </h3>
                      <p className="text-sm font-medium text-[#c5b9b0]">{node.org}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--dim)]">
                  {node.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
