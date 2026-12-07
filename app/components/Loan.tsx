import { Quote, PhoneCall, Mail, BadgeCheck } from "lucide-react";
import BrandButton from "./shared/BrandButton";
import Portrait from "./shared/Portrait";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";
import SocialLinks from "./shared/SocialLinks";
import { site } from "@/app/data/site-config";

const Loan = () => {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* Portrait column */}
        <Reveal direction="right" className="relative mx-auto w-full max-w-[440px]">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl border-2 border-brand/15" aria-hidden="true" />
          <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-3xl bg-brand-mist" aria-hidden="true" />
          <Portrait className="relative aspect-[4/5] w-full shadow-2xl shadow-brand/25" />
          <div className="absolute -right-3 top-8 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand shadow-lg sm:-right-8">
            <BadgeCheck className="h-4 w-4" />
            NMLS #{site.nmls}
          </div>
        </Reveal>

        {/* Copy column */}
        <div className="text-center lg:text-left">
          <SectionHeading
            align="left"
            eyebrow="Meet Your Loan Officer"
            title={`About ${site.name}`}
          />

          <Reveal delay={120} className="relative mt-8 space-y-5 text-[15px] leading-relaxed text-stone-600 sm:text-base">
            <Quote className="absolute -left-2 -top-4 hidden h-10 w-10 -scale-x-100 text-brand/10 lg:block" aria-hidden="true" />
            <p>{site.about[0]}</p>
            <p className="font-display text-xl font-semibold italic text-brand">
              {site.about[site.about.length - 1]}
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-8 flex flex-col items-center gap-6 border-t border-sand pt-8 sm:flex-row sm:justify-between lg:items-center">
            <div>
              <p className="font-display text-lg font-bold text-brand-ink">{site.name}</p>
              <p className="text-sm text-stone-500">
                {site.title} · {site.company}
              </p>
            </div>
            <SocialLinks tone="dark" />
          </Reveal>

          <Reveal delay={320} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <BrandButton href={site.phone.href} icon={<PhoneCall className="h-4 w-4" />}>
              {site.phone.display}
            </BrandButton>
            <BrandButton href={site.email.href} variant="outline" icon={<Mail className="h-4 w-4" />}>
              Email Majour
            </BrandButton>
            <BrandButton href="/about" variant="ghost" arrow>
              Read Full Bio
            </BrandButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Loan;
