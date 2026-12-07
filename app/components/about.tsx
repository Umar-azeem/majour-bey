import Link from "next/link";
import * as Icons from "lucide-react";
import BrandButton from "./shared/BrandButton";
import FeatureCard from "./shared/FeatureCard";
import Portrait from "./shared/Portrait";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";
import SocialLinks from "./shared/SocialLinks";
import TextReveal from "./shared/TextReveal";
import MortgageQuestions from "./MortgageQuestions";
import { applyLink, messageMeHref, site } from "@/app/data/site-config";

const values = [
  {
    icon: Icons.Compass,
    title: "Knowledge & Expertise",
    description:
      "Market conditions and mortgage programs change frequently. I bring the knowledge and expertise you need to explore the many financing options available.",
  },
  {
    icon: Icons.HeartHandshake,
    title: "The Right Choice For Your Family",
    description:
      "Ensuring that you make the right choice for you and your family is my ultimate goal.",
  },
  {
    icon: Icons.Handshake,
    title: "Service Beyond Expectations",
    description:
      "I am committed to providing my customers with mortgage services that exceed their expectations.",
  },
];

const processSteps = [
  {
    title: "Browse Loan Programs",
    description: "Check out the different loan programs available.",
  },
  {
    title: "Use The Calculators",
    description: "Run the numbers with the decision-making tools and calculators.",
  },
  {
    title: "Apply Securely Online",
    description: "Use the secure online application to get started.",
  },
  {
    title: "Discuss Your Loan",
    description: "After you've applied, I'll call you to discuss the details of your loan.",
  },
  {
    title: "Or Set An Appointment",
    description: "Prefer to meet? Set up an appointment with me using my online form.",
  },
  {
    title: "Contact Me Anytime",
    description: "Reach me by phone or email for personalized service and expert advice.",
  },
];

const specialties = [
  {
    title: "VA Home Loans",
    description: "Helping veterans and service members put their benefit to work.",
    href: "/loan-programs?program=va",
    icon: Icons.Shield,
  },
  {
    title: "First-Time Buyers",
    description: "Low down payment options and a clear plan for your first home.",
    href: "/loan-programs?program=first-time-buyers",
    icon: Icons.KeyRound,
  },
  {
    title: "Refinance",
    description: "Lower your payment, change your term or access your equity.",
    href: "/loan-programs?program=refinance",
    icon: Icons.RefreshCw,
  },
  {
    title: "FHA & Conventional",
    description: "Flexible paths to homeownership with competitive terms.",
    href: "/loan-programs?program=fha",
    icon: Icons.Home,
  },
  {
    title: "Down Payment Assistance",
    description: "Programs that can help cover a portion of your down payment.",
    href: "/loan-programs?program=dpa",
    icon: Icons.Building2,
  },
  {
    title: "Jumbo & Non-QM",
    description: "Solutions for higher-value homes and non-traditional income.",
    href: "/loan-programs?program=jumbo",
    icon: Icons.Landmark,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 bottom-0 h-80 w-80 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-2 lg:pt-40">
          <div className="text-center lg:text-left">
            <p className="animate-hero-in mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush sm:text-sm">
              {site.title} · {site.company}
            </p>
            <TextReveal
              as="h1"
              immediate
              delay={150}
              text={site.name}
              className="font-display text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl"
            />
            <div
              className="animate-hero-in mt-6 space-y-2 text-white/80"
              style={{ animationDelay: "500ms" }}
            >
              <a
                href={site.nmlsVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-brand-blush underline-offset-4 hover:underline"
              >
                <Icons.BadgeCheck className="h-4 w-4" /> NMLS #{site.nmls}
              </a>
              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 hover:text-white hover:underline lg:justify-start"
              >
                <Icons.MapPin className="h-4 w-4 shrink-0" />
                {site.address.line1}, {site.address.line2}
              </a>
            </div>
            <div
              className="animate-hero-in mt-8 flex flex-wrap justify-center gap-4 lg:justify-start"
              style={{ animationDelay: "700ms" }}
            >
              <BrandButton href={applyLink.href} variant="light" size="lg" arrow>
                {applyLink.label}
              </BrandButton>
              <BrandButton
                href={messageMeHref}
                variant="outlineLight"
                size="lg"
                icon={<Icons.MessageSquare className="h-4 w-4" />}
              >
                Message Me
              </BrandButton>
              <BrandButton
                href={site.phone.href}
                variant="outlineLight"
                size="lg"
                icon={<Icons.Phone className="h-4 w-4" />}
              >
                Call Majour
              </BrandButton>
            </div>
          </div>

          <div
            className="animate-hero-in mx-auto w-full max-w-[380px]"
            style={{ animationDelay: "300ms" }}
          >
            <Portrait priority className="aspect-[4/5] w-full shadow-2xl shadow-black/40" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        {/* About Majour Bey */}
        <section className="mb-24 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading align="left" eyebrow={site.title} title={`About ${site.name}`} />
            <Reveal delay={120} className="mt-8 space-y-5 text-base leading-relaxed text-stone-600 sm:text-lg">
              {site.about.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === site.about.length - 1
                      ? "font-display text-xl font-semibold italic text-brand sm:text-2xl"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal direction="left" delay={200}>
            <aside className="rounded-3xl border border-sand bg-cream p-7 shadow-[0_20px_50px_-30px_rgba(11,58,110,0.5)]">
              <h3 className="mb-6 font-display text-xl font-bold text-brand-ink">Get In Touch</h3>
              <ul className="space-y-4 text-sm">
                {[
                  { icon: Icons.Phone, label: "Phone", value: site.phone.display, href: site.phone.href },
                  { icon: Icons.Mail, label: "Email", value: site.email.display, href: site.email.href },
                ].map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <a href={href} className="group flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-[11px] uppercase tracking-wider text-stone-400">{label}</span>
                        <span className="break-all font-semibold text-brand-ink group-hover:text-brand">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={site.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icons.MapPin className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-stone-400">Office</span>
                      <span className="font-semibold text-brand-ink group-hover:text-brand">
                        {site.address.line1}
                        <br />
                        {site.address.line2}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
              <BrandButton href={messageMeHref} className="mt-6 w-full" arrow>
                Message Me
              </BrandButton>
              <div className="mt-6 border-t border-sand pt-6">
                <SocialLinks tone="dark" size="sm" />
              </div>
            </aside>
          </Reveal>
        </section>

        {/* Values */}
        <section className="mb-24">
          <SectionHeading eyebrow="My Commitment" title="What You Can Expect" className="mb-12" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, i) => (
              <FeatureCard key={value.title} {...value} delay={i * 120} />
            ))}
          </div>
        </section>

        {/* Specialties */}
        <section className="mb-24">
          <SectionHeading
            eyebrow="Loan Programs"
            title="Explore Your Financing Options"
            intro="Check out the different loan programs available. Program availability varies, so contact Majour to confirm which options fit your situation."
            className="mb-12"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map(({ title, description, href, icon: Icon }, i) => (
              <Reveal key={title} delay={i * 80}>
                <Link
                  href={href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-sand bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1 font-semibold text-brand-ink">
                      {title}
                      <Icons.ArrowUpRight className="h-4 w-4 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-sm text-stone-500">{description}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* The four key questions */}
      <MortgageQuestions />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        {/* Process */}
        <section className="mb-24">
          <SectionHeading eyebrow="The Process" title="How To Get Started" className="mb-14" />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 90}>
                <div className="group h-full rounded-2xl border border-sand bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-2 font-display text-lg font-bold text-white shadow-lg shadow-brand/25 transition-transform duration-300 group-hover:scale-110">
                    {i + 1}
                  </span>
                  <h3 className="mb-1 font-semibold text-brand-ink">{step.title}</h3>
                  <p className="text-sm text-stone-500">{step.description}</p>
                </div>
              </Reveal>
            ))}
            <Reveal as="li" delay={processSteps.length * 90}>
              <Link
                href="/tools"
                className="group flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-brand to-brand-2 p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/30"
              >
                <Icons.Calculator className="h-8 w-8 text-brand-blush" />
                <span>
                  <span className="mt-6 block font-display text-xl font-bold">What can I afford?</span>
                  <span className="mt-2 flex items-center gap-1 text-sm text-white/75">
                    Try the calculators
                    <Icons.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </ol>
        </section>

        {/* Licensing */}
        <Reveal>
          <section className="mb-16 flex flex-col items-center gap-6 rounded-3xl bg-brand-ink p-8 text-center text-white sm:p-12 lg:flex-row lg:justify-between lg:text-left">
            <div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Licensing & Verification</h2>
              <p className="mt-2 max-w-2xl text-white/70">
                Loan program availability can vary by state. You can verify
                Majour&apos;s individual license and the states where it applies
                on NMLS Consumer Access.
              </p>
            </div>
            <BrandButton href={site.nmlsVerifyUrl} variant="light" arrow className="shrink-0">
              Verify NMLS #{site.nmls}
            </BrandButton>
          </section>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand to-brand-2 p-10 text-center text-white sm:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 animate-glow rounded-full bg-brand-blush/20 blur-3xl" />
            <h2 className="relative font-display text-3xl font-bold sm:text-4xl">
              I look forward to working with you
            </h2>
            <p className="relative mx-auto mt-4 max-w-2xl text-white/80">
              Contact me anytime by phone or email for personalized service
              and expert advice.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <BrandButton href={site.phone.href} variant="light" size="lg" icon={<Icons.Phone className="h-5 w-5" />}>
                {site.phone.display}
              </BrandButton>
              <BrandButton href={site.email.href} variant="outlineLight" size="lg" icon={<Icons.Mail className="h-5 w-5" />}>
                Email Majour
              </BrandButton>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
