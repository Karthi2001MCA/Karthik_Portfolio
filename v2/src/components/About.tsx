import { FileText, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Dossier · Profile"
          subtitle="Models · Pipelines · Systems · Impact"
        >
          About Me
        </SectionTitle>

        <Reveal>
          <div className="card grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src={asset(profile.profileImage)}
                alt={profile.name}
                className="aspect-[4/5] w-full object-cover object-top contrast-110 saturate-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-ui text-[10px] tracking-[0.26em] text-[var(--amber)] uppercase">
                <span>• Karthik Babu •</span>
                <span className="text-[var(--ink)]">MCA</span>
              </div>
            </div>

            <div>
              <p className="font-ui text-[11px] tracking-[0.34em] text-[var(--amber)] uppercase">
                AI Engineer &amp; Data Scientist from {profile.location}
              </p>
              <h3 className="mt-2 font-editorial text-2xl text-[var(--cream)] sm:text-3xl">
                Turning raw data &amp; visual streams into real-world intelligence.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-body)]">
                {profile.about}
              </p>

              <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase">
                      Email
                    </dt>
                    <dd className="text-sm text-[var(--cream)]">{profile.email}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase">
                      Phone
                    </dt>
                    <dd className="text-sm text-[var(--cream)]">{profile.phone}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase">
                      Location
                    </dt>
                    <dd className="text-sm text-[var(--cream)]">{profile.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <div>
                    <dt className="font-ui text-[10px] tracking-[0.28em] text-[var(--dim)] uppercase">
                      Degree
                    </dt>
                    <dd className="text-sm text-[var(--cream)]">{profile.degree}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <FileText className="h-4 w-4" />
                  View Resume
                </a>
                <a href="#contact" className="btn btn-outline">
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
