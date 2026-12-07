import { site } from "@/app/data/site-config";
import EqualHousingIcon from "./EqualHousingIcon";

/**
 * Compliance block. Majour's individual NMLS is shown separately from the
 * company NMLS that is part of the disclaimer text.
 */
export default function Disclaimer({
  tone = "dark",
  className = "",
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const onDark = tone === "dark";
  return (
    <div className={`flex flex-col gap-5 sm:flex-row sm:items-start ${className}`}>
      <EqualHousingIcon
        className={`h-12 w-12 shrink-0 ${onDark ? "text-white/70" : "text-brand"}`}
      />
      <div className={`space-y-3 text-xs leading-relaxed sm:text-[13px] ${onDark ? "text-white/60" : "text-stone-500"}`}>
        <p className={`font-semibold ${onDark ? "text-white/85" : "text-stone-700"}`}>
          {site.name}, Loan Officer · {site.company} · Individual NMLS #{site.nmls} ·{" "}
          <a
            href={site.nmlsVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline decoration-dotted underline-offset-4 transition-colors ${
              onDark ? "hover:text-brand-blush" : "hover:text-brand"
            }`}
          >
            Verify on NMLS Consumer Access
          </a>
        </p>
        <p>{site.disclaimer}</p>
      </div>
    </div>
  );
}
