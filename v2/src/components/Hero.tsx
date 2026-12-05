"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven cinematic parallax & depth exit
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 1.24]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background monumental ghost wordmark with scroll-driven scale */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.7, ease: EASE_OUT }}
        style={{ scale: wordmarkScale, opacity: wordmarkOpacity }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden text-center will-change-transform"
      >
        <span className="font-disp block text-[21vw] leading-[0.82] tracking-[-0.02em] text-transparent uppercase [-webkit-text-stroke:1px_rgba(222,27,28,0.24)]">
          KARTHIK
        </span>
      </motion.div>

      {/* Bottom-right dot matrix furniture */}
      <div
        aria-hidden="true"
        className="dot-matrix pointer-events-none absolute right-6 bottom-10 hidden h-28 w-28 opacity-40 lg:block"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 will-change-transform"
      >
        {/* Top HUD strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE_OUT }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="font-ui flex items-center gap-3 text-[11px] tracking-[0.38em] text-[var(--dim)] uppercase">
            <span className="text-[var(--ink)]">•••</span>
            <span>Welcome to my world</span>
            <span className="text-[var(--ink)]">•••</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="hud-chip">• AI Engineer •</span>
            <span className="hud-chip">• Data Scientist •</span>
          </div>
        </motion.div>

        {/* Main 2-column cinematic composition */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.95, ease: EASE_OUT }}
            >
              <span className="eyebrow mb-3">
                <span className="h-px w-6 bg-[var(--ink)]" />
                Scene 01 · The Opening
              </span>
              <h1 className="font-disp text-6xl leading-[0.9] tracking-tight text-[var(--cream)] uppercase sm:text-7xl lg:text-8xl">
                KARTHIK{" "}
                <span className="bg-gradient-to-r from-[#ff2a2b] via-[#de1b1c] to-[#ffa03c] bg-clip-text text-transparent">
                  BABU
                </span>
              </h1>
            </motion.div>

            {/* Animated role ticker */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.05, ease: EASE_OUT }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <span className="font-ui text-xs tracking-[0.28em] text-[var(--dim)] uppercase">
                Role //
              </span>
              <div className="relative h-8 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={profile.roles[roleIndex]}
                    initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="font-editorial block text-xl text-[var(--amber)] italic sm:text-2xl"
                  >
                    {profile.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.15, ease: EASE_OUT }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-body)] sm:text-lg"
            >
              {profile.about}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.25, ease: EASE_OUT }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a href="#projects" className="btn btn-primary">
                Explore All Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a href="#demo" className="btn btn-outline">
                <Sparkles className="h-4 w-4 text-[var(--amber)]" />
                Live ML Demo
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <Github className="h-4 w-4" />
                GitHub (19 Repos)
              </a>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.35 }}
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6"
            >
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-ui text-xs tracking-[0.2em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--cream)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--ink)]" />
                LinkedIn
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-ui text-xs tracking-[0.2em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--cream)]"
              >
                <Github className="h-4 w-4 text-[var(--ink)]" />
                Karthi2001MCA
              </a>
              <a
                href={profile.socials.email}
                className="flex items-center gap-2 font-ui text-xs tracking-[0.2em] text-[var(--dim)] uppercase transition-colors hover:text-[var(--cream)]"
              >
                <Mail className="h-4 w-4 text-[var(--ink)]" />
                {profile.email}
              </a>
            </motion.div>
          </div>

          {/* Right: Cinematic Portrait with crimson rim light & HUD frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.0, ease: EASE_OUT }}
            whileHover={{ rotateY: -4, rotateX: 3, scale: 1.015 }}
            className="relative mx-auto w-full max-w-sm"
          >
            {/* Crimson rim glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-[#de1b1c]/45 via-[#ff3c14]/15 to-[#ffa03c]/30 blur-2xl"
              style={{ animation: "emberPulse 5s ease-in-out infinite" }}
            />
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black p-2 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <img
                  src={asset(profile.profileImage)}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top contrast-110 saturate-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-ui text-[10px] tracking-[0.34em] text-[var(--amber)] uppercase">
                    {profile.location}
                  </p>
                  <p className="mt-1 font-ui text-sm tracking-[0.22em] text-[var(--cream)] uppercase">
                    {profile.degree}
                  </p>
                </div>
              </div>
            </div>
            {/* Directional chevron furniture */}
            <div
              aria-hidden="true"
              className="mt-3 flex items-center justify-between font-ui text-[10px] tracking-[0.35em] text-[var(--dim)] uppercase"
            >
              <span className="text-[var(--ink)]">&gt;&gt;&gt;</span>
              <span>AI · ML · Data</span>
              <span className="text-[var(--ink)]">&lt;&lt;&lt;</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
