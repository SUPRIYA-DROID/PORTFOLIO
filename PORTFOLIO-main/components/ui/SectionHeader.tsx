type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <header className="mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary-olive">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-4xl font-black tracking-tight text-text-primary md:text-5xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 max-w-3xl text-base text-text-secondary">{subtitle}</p> : null}
    </header>
  );
}
