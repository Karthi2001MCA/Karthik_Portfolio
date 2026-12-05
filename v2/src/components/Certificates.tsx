import { FileText, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { certificates } from "@/content/certificates";
import { asset } from "@/lib/asset";

export default function Certificates() {
  return (
    <section id="certificates" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Scene 05 · Credentials"
          subtitle="Verified degrees &amp; analytics certifications"
        >
          Certifications
        </SectionTitle>

        <div className="grid gap-6 md:grid-cols-3">
          {certificates.map((cert, i) => {
            const href = asset(cert.file);
            return (
              <Reveal key={cert.file} delay={i * 0.08}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative h-52 overflow-hidden border-b border-white/10 bg-black/75">
                    <object
                      data={`${href}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      type="application/pdf"
                      aria-label={cert.title}
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <div className="flex h-full w-full items-center justify-center bg-[var(--ink)]/15">
                        <FileText size={40} className="text-[var(--amber)]" />
                      </div>
                    </object>
                    <span className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/80 p-2 text-[var(--amber)] backdrop-blur">
                      <ExternalLink size={15} />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-base font-bold leading-snug text-[var(--cream)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm text-[var(--dim)]">{cert.issuer}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-ui text-xs tracking-[0.2em] text-[var(--amber)] uppercase">
                      View Certificate
                      <ExternalLink
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
