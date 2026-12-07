import { ArrowRight, ArrowUpRight, PhoneCall } from "lucide-react";
import Link from "next/link";
import BrandButton from "./shared/BrandButton";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";
import { site } from "@/app/data/site-config";

const items = [
  {
    tag: "VA Loans",
    title: "Putting Your VA Home Loan Benefit To Work",
    href: "/loan-programs?program=va",
  },
  {
    tag: "First-Time Buyers",
    title: "Where To Find Down Payment Assistance",
    href: "/loan-programs?program=dpa",
  },
  {
    tag: "Refinance",
    title: "When Does Refinancing Make Sense?",
    href: "/loan-programs?program=refinance",
  },
];

const CreditBuild = () => {
  return (
    <section className="w-full rounded-3xl bg-sand/60 px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row">
        <Reveal direction="right" className="relative w-full lg:w-[58%]">
          <Link
            href="#mortgage-questions"
            className="group relative block overflow-hidden rounded-3xl shadow-xl"
          >
            <img
              src="/img/ho1.png"
              alt="New homeowners receiving the keys to their house"
              className="h-[300px] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 sm:h-[420px] lg:h-[560px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-brand/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur transition-transform duration-500 group-hover:-translate-y-1 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[70%] sm:p-6">
              <span className="mb-3 inline-block rounded-md bg-brand-mist px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
                Credit Building
              </span>
              <h3 className="flex items-start justify-between gap-3 font-display text-lg font-bold text-brand-ink sm:text-xl">
                Can I fix my credit first?
                <ArrowUpRight className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </h3>
            </div>
          </Link>
        </Reveal>

        <div className="flex w-full flex-col justify-between lg:w-[42%]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Education"
              title="Learn More About Your Mortgage"
              className="mb-10"
            />
            <div className="flex flex-col gap-4">
              {items.map((item, i) => (
                <Reveal key={item.title} delay={i * 120}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-transparent bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/15 hover:shadow-lg sm:p-6"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-brand-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                        {item.tag}
                      </span>
                      <p className="mt-3 font-medium text-brand-ink">{item.title}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 shrink-0 text-brand/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={300} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <BrandButton href="/contact-us" icon={<PhoneCall className="h-4 w-4" />} className="flex-1">
              Contact Majour
            </BrandButton>
            <BrandButton href={site.email.href} variant="outline" arrow className="flex-1">
              Email A Question
            </BrandButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CreditBuild;
