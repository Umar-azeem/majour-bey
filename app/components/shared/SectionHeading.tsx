import Reveal from "./Reveal";
import TextReveal from "./TextReveal";

/** Eyebrow + animated title + optional intro, used at the top of sections. */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "dark",
  as = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const alignment =
    align === "center" ? "text-center items-center mx-auto" : "text-center lg:text-left items-center lg:items-start";
  const light = tone === "light";

  return (
    <div className={`flex max-w-3xl flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal
          as="p"
          className={`mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] sm:text-sm ${
            light ? "text-brand-blush" : "text-brand-2"
          }`}
        >
          <span className={`h-px w-8 ${light ? "bg-brand-blush/60" : "bg-brand-2/50"}`} />
          {eyebrow}
        </Reveal>
      )}
      <TextReveal
        as={as}
        text={title}
        className={`font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? "text-white" : "text-brand-ink"
        }`}
      />
      {intro && (
        <Reveal
          as="p"
          delay={150}
          className={`mt-5 max-w-2xl text-base leading-relaxed ${
            light ? "text-white/75" : "text-stone-600"
          }`}
        >
          {intro}
        </Reveal>
      )}
    </div>
  );
}
