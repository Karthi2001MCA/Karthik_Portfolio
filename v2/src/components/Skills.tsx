"use client";

import type { CSSProperties } from "react";
import { skills } from "@/content/skills";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  const groups = Object.entries(skills);

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Scene 02 · The Creative Universe"
          subtitle="Tools · Models · Frameworks · Pipelines"
        >
          Technical Universe
        </SectionTitle>

        <div className="perspective-world grid gap-7 md:grid-cols-2">
          {groups.map(([category, items], groupIdx) => (
            <Reveal key={category} delay={groupIdx * 0.08}>
              <div
                className="perspective-deck g-card-3d card h-full p-6 sm:p-7"
                style={{ "--i": groupIdx } as CSSProperties}
              >
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-ui text-sm font-medium tracking-[0.28em] text-[var(--amber)] uppercase">
                    {category}
                  </h3>
                  <span className="font-ui text-[10px] tracking-[0.3em] text-[var(--dim)] uppercase">
                    0{groupIdx + 1}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/50 px-3 py-2.5 transition-all duration-300 hover:border-[var(--ink)]/60 hover:bg-[var(--ink)]/10"
                    >
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        width={22}
                        height={22}
                        loading="lazy"
                        className="h-5 w-5 shrink-0 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="truncate text-xs font-medium text-[var(--cream)]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
