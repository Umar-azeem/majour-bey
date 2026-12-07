import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

/** White card with icon, title and text; lifts and glows on hover. */
export default function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className={`h-full ${className}`}>
      <div className="group relative h-full overflow-hidden rounded-2xl border border-sand bg-white p-7 shadow-[0_8px_30px_-12px_rgba(11,58,110,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-[0_24px_50px_-20px_rgba(11,58,110,0.35)]">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-mist opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-white shadow-lg shadow-brand/25 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="relative mb-2 font-display text-xl font-bold text-brand-ink">
          {title}
        </h3>
        <p className="relative text-sm leading-relaxed text-stone-600">
          {description}
        </p>
      </div>
    </Reveal>
  );
}
