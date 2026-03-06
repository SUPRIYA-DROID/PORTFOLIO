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
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary-olive/30 bg-white text-text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-olive hover:bg-primary-olive/10 hover:text-primary-olive hover:shadow-md hover:shadow-primary-olive/20"
    >
      {icon}
    </Link>
  );
}
