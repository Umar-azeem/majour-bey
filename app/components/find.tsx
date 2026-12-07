import { BadgeCheck, Mail, Phone, MapPin } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Portrait from "./shared/Portrait";
import Reveal from "./shared/Reveal";
import SocialLinks from "./shared/SocialLinks";
import TextReveal from "./shared/TextReveal";
import { messageMeHref, site } from "@/app/data/site-config";

/** Loan officer profile card for Majour Bey. */
export default function Find() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 px-4 pb-32 pt-32 text-center text-white sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <p className="animate-hero-in mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush sm:text-sm">
            Your Loan Officer
          </p>
          <TextReveal
            as="h1"
            immediate
            delay={120}
            text="Work Directly With Majour"
            className="font-display text-4xl font-bold sm:text-6xl"
          />
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-20 max-w-4xl px-4 pb-16">
        <Reveal>
          <article className="grid overflow-hidden rounded-3xl border border-sand bg-white shadow-[0_40px_80px_-40px_rgba(11,58,110,0.55)] md:grid-cols-[280px_1fr]">
            <Portrait rounded="rounded-none" className="aspect-[4/5] w-full md:aspect-auto md:h-full" />
            <div className="p-8 sm:p-10">
              <h2 className="font-display text-3xl font-bold text-brand-ink">{site.name}</h2>
              <p className="mt-1 font-medium text-brand-2">
                {site.title} | NMLS# {site.nmls}
              </p>
              <p className="text-sm text-stone-500">{site.company}
              </p>
              <a
                href={site.nmlsVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-brand"
              >
                <BadgeCheck className="h-4 w-4" /> Verify on NMLS Consumer Access
              </a>

              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-brand" />
                  <a href={site.phone.href} className="font-medium hover:text-brand">{site.phone.display}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-brand" />
                  <a href={site.email.href} className="break-all font-medium hover:text-brand">{site.email.display}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand" />
                  <a
                    href={site.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand"
                  >
                    {site.address.line1}, {site.address.line2}
                  </a>
                </li>
              </ul>

              <p className="mt-6 border-t border-sand pt-6 text-sm leading-relaxed text-stone-600">
                {site.about[0]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <BrandButton href={messageMeHref} arrow>
                  Message Me
                </BrandButton>
                <BrandButton href="/about" variant="ghost">
                  Full Profile
                </BrandButton>
                <SocialLinks tone="brand" size="sm" className="ml-auto" />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </div>
  );
}
