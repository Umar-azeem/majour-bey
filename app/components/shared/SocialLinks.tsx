import { site } from "@/app/data/site-config";

const LinkedInIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

const InstagramIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z" />
  </svg>
);
const ZillowIcon = ({ className = "" }: { className?: string }) => (
  <img src="/img/z-logo.svg" width="40" height="40" alt="Zillow" className={className} />
);


export const socialProfiles = [
  { id: "linkedin", label: "LinkedIn", href: site.social.linkedin, Icon: LinkedInIcon },
  { id: "instagram", label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { id: "facebook", label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
    { id: "zillow", label: "Zillow", href: site.social.zillow, Icon: ZillowIcon },

] as const;

const tones = {
  light:
    "border-white/25 bg-white/10 text-white hover:bg-white hover:text-brand hover:border-white",
  dark:
    "border-brand/15 bg-white text-brand hover:bg-brand hover:text-white hover:border-brand",
  brand:
    "border-transparent bg-brand-mist text-brand hover:bg-brand hover:text-white",
};

/** Majour's LinkedIn, Instagram and Facebook profiles as round icon links (open in a new tab). */
export default function SocialLinks({
  tone = "dark",
  size = "md",
  className = "",
}: {
  tone?: keyof typeof tones;
  size?: "sm" | "md";
  className?: string;
}) {
  const box = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const icon = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {socialProfiles.map(({ id, label, href, Icon }) => (
        <li key={id}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.shortName} on ${label} (opens in a new tab)`}
            title={label}
            className={`flex ${box} items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${tones[tone]}`}
          >
            <Icon className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
