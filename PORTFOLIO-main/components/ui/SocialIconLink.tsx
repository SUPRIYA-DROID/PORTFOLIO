import Link from "next/link";

type SocialIconLinkProps = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

export function SocialIconLink({ href, label, icon }: SocialIconLinkProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-dark hover:text-accent-dark hover:shadow-md"
    >
      {icon}
    </Link>
  );
}
