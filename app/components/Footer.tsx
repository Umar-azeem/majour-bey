"use client";

import Link from "next/link";
import {
  ArrowUp,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  PhoneCall,
} from "lucide-react";
import FooterText from "./FooterText";
import BrandButton from "./shared/BrandButton";
import BrandLogo from "./shared/BrandLogo";
import Reveal from "./shared/Reveal";
import SocialLinks from "./shared/SocialLinks";
import {  messageMeHref, site } from "@/app/data/site-config";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Majour" },
  { href: "/loan-programs", label: "Loan Programs" },
  { href: "/tools", label: "Mortgage Calculators" },
  { href: "/Our-Branches", label: "Office Location" },
  { href: "/contact-us", label: "Contact" },
  { href: messageMeHref, label: "Message Me" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const contactRows = [
    {
      icon: Phone,
      label: "Phone",
      value: site.phone.display,
      href: site.phone.href,
    },
    {
      icon: Mail,
      label: "Email",
      value: site.email.display,
      href: site.email.href,
    },
  ];

  return (
    <footer className="relative mt-10 w-full overflow-hidden rounded-t-3xl bg-gradient-to-b from-brand-ink via-brand-deep to-brand-ink px-6 py-14 text-white md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 animate-glow rounded-full bg-brand/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* CTA */}
        <Reveal className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-brand to-brand-2 p-8 shadow-2xl shadow-black/40 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush">
              Let&apos;s get started
            </p>
            <h2 className="font-display text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
              Ready To Talk About Your Home Loan?
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BrandButton
              href={messageMeHref}
              variant="outlineLight"
              size="lg"
              icon={<MessageSquare className="h-5 w-5" />}
            >
              Message Me
            </BrandButton>
            <BrandButton
              href={site.phone.href}
              variant="outlineLight"
              size="lg"
              icon={<PhoneCall className="h-5 w-5" />}
            >
              Call Majour
            </BrandButton>
          </div>
        </Reveal>

        {/* Columns */}
        <div className="mt-14 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <BrandLogo className="h-10 w-auto" priority={false} />{" "}
            <p className="mt-6 font-display text-2xl font-bold">{site.name}</p>
            <p className="mt-1 text-sm text-brand-blush">
              {site.title} · {site.company}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              Mortgage guidance when buying, selling, refinancing, or building
              your dream home.
            </p>
            <SocialLinks tone="light" className="mt-6" />
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-brand-blush">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              {contactRows.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-start gap-3 transition-colors hover:text-brand-blush"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-white group-hover:text-brand">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-white/45">
                        {label} 
                      </span>
                      <span className="break-all font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 transition-colors hover:text-brand-blush"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-white group-hover:text-brand">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-wider text-white/45">
                      Office
                    </span>
                    <span className="font-medium">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-brand-blush">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-white/70 transition-all duration-300 hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-px w-3 bg-brand-blush/50 transition-all duration-300 group-hover:w-5 group-hover:bg-brand-blush" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-2 pl-4 pr-2 text-xs font-semibold uppercase tracking-wider text-white/70 transition-all duration-300 hover:bg-white hover:text-brand"
            aria-label="Scroll to top"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>

        <FooterText />
      </div>
    </footer>
  );
}
