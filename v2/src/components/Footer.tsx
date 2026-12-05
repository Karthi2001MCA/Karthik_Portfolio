import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Giant poster closing wordmark */}
        <p
          aria-hidden="true"
          className="font-disp mb-8 select-none text-center text-[15vw] leading-[0.84] tracking-tight text-white/[0.04] uppercase sm:text-[11vw]"
        >
          KARTHIK BABU
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-6 font-ui text-[11px] tracking-[0.26em] text-[var(--dim)] uppercase">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--cream)]"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[var(--cream)]"
            >
              LinkedIn
            </a>
            <a
              href={profile.socials.email}
              className="transition-colors hover:text-[var(--cream)]"
            >
              Email
            </a>
          </div>

          <small className="font-ui text-[11px] tracking-[0.26em] text-[var(--dim)] uppercase">
            &copy; 2026 Karthik Babu &mdash; All rights reserved
          </small>
        </div>
      </div>
    </footer>
  );
}
