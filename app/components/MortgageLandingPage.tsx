import { PhoneCall, BadgeCheck, Mail, MessageSquare, Rocket } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Portrait from "./shared/Portrait";
import SocialLinks from "./shared/SocialLinks";
import TextReveal from "./shared/TextReveal";
import { applyLink,  site } from "@/app/data/site-config";

const MortgageLandingPage = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white">
      {/* Floating background effects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-72 w-72 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div className="absolute -right-10 -top-10 h-96 w-96 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 animate-float rounded-full bg-brand-blush/10 blur-3xl [animation-delay:1.5s]" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]">
          <defs>
            <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-brand-deep/60 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-28 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-36 lg:pb-28">
        <div className="text-center lg:text-left">
          <p className="animate-hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-brand-blush backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-blush" />
            {site.company}
          </p>

          <h1 className="mb-6">
            <TextReveal
              as="span"
              immediate
              delay={150}
              text={site.name}
              className="block font-display text-[3rem] font-bold leading-[1.05] sm:text-7xl lg:text-8xl"
            />
            <span
              className="animate-hero-in mt-5 block text-xl font-semibold text-white sm:text-2xl"
              style={{ animationDelay: "450ms" }}
            >
              {site.title}
            </span>
            <span
              className="animate-hero-in mt-1 block text-lg font-medium text-brand-blush sm:text-xl"
              style={{ animationDelay: "550ms" }}
            >
              {site.company}
            </span>
          </h1>

          <p
            className="animate-hero-in mx-auto mb-10 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0"
            style={{ animationDelay: "750ms" }}
          >
            Whether you&apos;re buying, selling, refinancing, or building your
            dream home, get quick and accurate financial advice and explore the
            many financing options available.
          </p>

          <div
            className="animate-hero-in flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start"
            style={{ animationDelay: "900ms" }}
          >
            <BrandButton href="/contact-us" variant="light" size="lg" arrow icon={<PhoneCall className="h-5 w-5" />}>
              Contact Me
            </BrandButton>
            <BrandButton
              href={applyLink.href}
              variant="outlineLight"
              size="lg"
              icon={<Rocket className="h-5 w-5" />}
            >
              {applyLink.isApplication ? applyLink.label : "Get Started"}
            </BrandButton>
           
          </div>

          <a
            href={site.phone.href}
            className="animate-hero-in mt-6 inline-flex items-center gap-2 text-base font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline"
            style={{ animationDelay: "1050ms" }}
          >
            <PhoneCall className="h-4 w-4" />
            Call {site.phone.display}
          </a>
        </div>

        {/* Portrait + profile card */}
        <div
          className="animate-hero-in relative mx-auto w-full max-w-[440px]"
          style={{ animationDelay: "400ms" }}
        >
          <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-white/15" aria-hidden="true" />
          <Portrait priority className="aspect-[4/5] w-full shadow-2xl shadow-black/40" rounded="rounded-[2rem]" />

          <div className="absolute -bottom-10 left-1/2 w-[88%] -translate-x-1/2 animate-float rounded-2xl bg-white p-5 text-brand-ink shadow-2xl shadow-black/30 sm:-left-10 sm:w-72 sm:translate-x-0 [animation-duration:9s]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold">{site.name}</h2>
                <p className="text-sm font-medium text-brand-2">{site.title}</p>
                <p className="text-xs text-stone-500">{site.company}</p>
              </div>
              <BadgeCheck className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
            </div>
            <a
              href={site.nmlsVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-xs text-stone-500 underline-offset-4 hover:text-brand hover:underline"
            >
              NMLS #{site.nmls}
            </a>
            <a
              href={site.phone.href}
              className="mt-2 block text-sm font-semibold text-brand hover:underline"
            >
              {site.phone.display}
            </a>
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-sand pt-4">
              <SocialLinks tone="brand" size="sm" />
              <a
                href={site.email.href}
                aria-label={`Email ${site.email.display}`}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition-all duration-300 hover:-translate-y-1 hover:bg-brand-2"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MortgageLandingPage;
