type SkillBadgeProps = {
  label: string;
};

export function SkillBadge({ label }: SkillBadgeProps) {
  return (
    <li className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      {label}
    </li>
  );
}
