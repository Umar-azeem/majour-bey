import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-brand via-brand-2 to-brand-accent bg-[length:200%_100%] bg-left hover:bg-right text-white shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/30",
  light:
    "bg-white text-brand shadow-lg shadow-black/10 hover:bg-cream hover:shadow-xl",
  outline:
    "border-2 border-brand/80 text-brand hover:bg-brand hover:text-white",
  outlineLight:
    "border-2 border-white/40 text-white hover:bg-white hover:text-brand",
  ghost: "text-brand hover:bg-brand-mist",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

/**
 * One button for every call-to-action on the site.
 * Internal routes render a Next <Link>; tel:, mailto: and external URLs
 * render a plain <a> (external ones open in a new tab).
 */
export default function BrandButton({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  arrow = false,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  arrow?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const classes = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-xl font-semibold tracking-wide transition-all duration-500 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[130%]" />
      {icon && <span className="relative flex shrink-0">{icon}</span>}
      <span className="relative">{children}</span>
      {arrow && (
        <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  const isExternal = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
    </a>
  );
}
