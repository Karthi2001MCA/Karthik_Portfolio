"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#060505] via-[#120406] to-black py-24"
    >
      {/* Finale crimson furnace glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-radial from-[#de1b1c]/20 via-transparent to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Scene 06 · The Finale"
          subtitle="Ideas · Models · Pipelines · Real Impact"
        >
          Let&apos;s Build Together
        </SectionTitle>

        <Reveal>
          <div className="card grid gap-8 p-7 sm:p-10 md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between border-b border-white/10 pb-7 md:border-r md:border-b-0 md:pr-8 md:pb-0">
              <div>
                <blockquote className="font-editorial text-2xl leading-snug text-[var(--cream)] italic sm:text-3xl">
                  &ldquo;Good Data Speaks Louder.&rdquo;
                </blockquote>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-body)]">
                  Open to AI/ML Engineering, Data Science, and Analytics roles or
                  collaborations. Reach out directly or send a message using the form.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={profile.socials.email}
                  className="flex items-center gap-3 text-sm text-[var(--cream)] transition-colors hover:text-[var(--amber)]"
                >
                  <Mail className="h-4 w-4 text-[var(--ink)]" />
                  {profile.email}
                </a>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-[var(--cream)] transition-colors hover:text-[var(--amber)]"
                >
                  <Github className="h-4 w-4 text-[var(--ink)]" />
                  github.com/Karthi2001MCA
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-sm text-[var(--cream)] transition-colors hover:text-[var(--amber)]"
                >
                  <Linkedin className="h-4 w-4 text-[var(--ink)]" />
                  linkedin.com/in/karthikbabudatanalyst
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--dim)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--dim)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="mb-1.5 block font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-[var(--cream)] placeholder:text-[var(--dim)] focus:border-[var(--ink)] focus:outline-none"
                />
              </div>

              <button type="submit" className="btn btn-primary mt-2 w-full justify-center">
                Send Message
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
