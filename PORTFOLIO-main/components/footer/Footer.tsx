import { SocialIconLink } from "@/components/ui/SocialIconLink";
import { socialLinks } from "@/lib/site-data";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M4.98 3.5A2.48 2.48 0 0 1 2.5 5.98 2.48 2.48 0 0 1 .02 3.5 2.48 2.48 0 0 1 2.5 1.02 2.48 2.48 0 0 1 4.98 3.5ZM.5 8h4V24h-4V8Zm7 0h3.83v2.2h.06c.53-1 1.85-2.2 3.8-2.2 4.06 0 4.81 2.67 4.81 6.15V24h-4v-7.1c0-1.7-.03-3.88-2.36-3.88-2.37 0-2.74 1.85-2.74 3.75V24h-4V8Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.18c0 5.2 3.36 9.6 8.03 11.16.59.11.8-.26.8-.57v-2.2c-3.27.73-3.96-1.61-3.96-1.61-.53-1.39-1.3-1.76-1.3-1.76-1.07-.75.08-.74.08-.74 1.17.09 1.79 1.24 1.79 1.24 1.05 1.83 2.74 1.3 3.4.99.1-.79.4-1.3.73-1.6-2.61-.31-5.36-1.35-5.36-6 0-1.32.46-2.4 1.22-3.24-.12-.31-.53-1.56.12-3.26 0 0 1-.33 3.3 1.24a11.1 11.1 0 0 1 6 0c2.3-1.57 3.3-1.24 3.3-1.24.65 1.7.24 2.95.12 3.26.76.84 1.22 1.92 1.22 3.24 0 4.66-2.76 5.69-5.38 6 .42.37.8 1.08.8 2.19v3.24c0 .31.21.68.81.57A11.7 11.7 0 0 0 23.5 12.18 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M2 5h20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm18.68 2H3.32L12 13.18 20.68 7ZM3 17h18V8.23l-8.39 6.03a1 1 0 0 1-1.22 0L3 8.23V17Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="py-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border-2 border-primary-olive/20 bg-card/60 px-4 py-5 text-center shadow-lg shadow-primary-olive/5 sm:px-6 md:flex-row md:text-left lg:px-8">
        <p className="text-sm font-medium text-text-secondary">Built with <span className="text-primary-olive">❤️</span> by <span className="font-semibold text-primary-olive">Supriya</span></p>
        <div className="flex items-center gap-3">
          <SocialIconLink href={socialLinks.linkedIn} label="LinkedIn" icon={<LinkedInIcon />} />
          <SocialIconLink href={socialLinks.github} label="GitHub" icon={<GitHubIcon />} />
          <SocialIconLink href={socialLinks.email} label="Email" icon={<MailIcon />} />
        </div>
      </div>
    </footer>
  );
}
