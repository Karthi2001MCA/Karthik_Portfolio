"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Universe" },
  { href: "#projects", label: "Projects" },
  { href: "#demo", label: "ML Demo" },
  { href: "#experience", label: "Timeline" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/82 backdrop-blur-md"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Brand wordmark + role strip (cinematic-portofilo .hdr style) */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="font-ui text-base font-semibold tracking-[0.26em] text-[var(--cream)] uppercase transition-colors hover:text-[var(--ink-hot)]"
          >
            KARTHIK
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/20 sm:inline-block"
          />
          <p className="hidden items-center gap-2 font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase lg:flex">
            <span>AI Engineer</span>
            <span className="text-[var(--ink)]">·</span>
            <span>Data Scientist</span>
            <span className="text-[var(--ink)]">·</span>
            <span>Builder</span>
          </p>
        </div>

        {/* Center/Right: Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-ui text-[11px] font-normal tracking-[0.24em] text-[#b4aaa2] uppercase transition-colors hover:text-[var(--cream)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Far Right: Portfolio MMXXVI + 3 pips */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <span className="font-ui text-[10px] tracking-[0.26em] text-[var(--dim)] uppercase">
            MMXXVI
          </span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <i className="h-1.5 w-1.5 rounded-full bg-[var(--ink)]" />
            <i className="h-1.5 w-1.5 rounded-full bg-[var(--amber)]" />
            <i className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </span>
        </div>

        {/* Mobile burger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-[var(--cream)] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Hairline rule inspired by #hdrRule */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8" aria-hidden="true">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-white/10 bg-black/95 px-6 py-6 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 font-ui text-sm tracking-[0.28em] text-[var(--cream)] uppercase transition-colors hover:text-[var(--ink-hot)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-ui text-[10px] tracking-[0.35em] text-[var(--amber)] uppercase">
            ••• Welcome to my world •••
          </p>
        </nav>
      )}
    </header>
  );
}
