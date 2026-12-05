import Reveal from "./Reveal";

export default function SectionTitle({
  eyebrow,
  children,
  subtitle,
}: {
  eyebrow?: string;
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-3xl text-center">
      {eyebrow && (
        <span className="eyebrow mb-3 justify-center">
          <span className="h-px w-5 bg-[var(--ink)]" />
          {eyebrow}
          <span className="h-px w-5 bg-[var(--ink)]" />
        </span>
      )}
      <h2 className="font-editorial text-3xl font-normal tracking-[0.14em] text-[var(--cream)] uppercase sm:text-4xl md:text-5xl">
        {children}
      </h2>
      {subtitle && (
        <p className="mt-4 font-ui text-xs tracking-[0.26em] text-[var(--dim)] uppercase sm:text-sm">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
