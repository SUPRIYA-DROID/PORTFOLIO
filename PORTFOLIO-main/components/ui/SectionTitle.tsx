type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <header className="mb-10 space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-olive">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-4xl font-black tracking-tight text-text-primary md:text-5xl">
        {title}
      </h2>
      {subtitle ? <p className="max-w-2xl text-base text-text-secondary">{subtitle}</p> : null}
    </header>
  );
}
