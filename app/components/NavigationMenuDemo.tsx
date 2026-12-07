"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Home,
  Info,
  Phone,
  Home as HomeIcon,
  Shield,
  Building2,
  TrendingUp,
  RefreshCw,
  Landmark,
  BarChart3,
  FileText as FileTextIcon,
  Activity,
  PhoneCall,
  Calculator,
  KeyRound,
  MessageSquare,
  Mail,
  ChevronDown,
  ArrowRight,
} from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import BrandLogo from "./shared/BrandLogo";
import SocialLinks from "./shared/SocialLinks";
import { messageMeHref, site } from "@/app/data/site-config";

const loanPrograms = [
  {
    title: "VA Home Loans",
    href: "/loan-programs?program=va",
    description:
      "Options for veterans, service members, and eligible surviving spouses.",
    icon: Shield,
  },
  {
    title: "First-Time Buyers",
    href: "/loan-programs?program=first-time-buyers",
    description: "Low down payment paths and guidance for your first home.",
    icon: KeyRound,
  },
  {
    title: "Refinance",
    href: "/loan-programs?program=refinance",
    description:
      "Lower your rate or payment, shorten your term, or access equity.",
    icon: RefreshCw,
  },
  {
    title: "FHA Loans",
    href: "/loan-programs?program=fha",
    description:
      "FHA loans are mortgages insured by the Federal Housing Administration.",
    icon: HomeIcon,
  },
  {
    title: "DPA Loans",
    href: "/loan-programs?program=dpa",
    description:
      "Down Payment Assistance helps cover a portion of the down payment.",
    icon: Building2,
  },
  {
    title: "Jumbo Loans",
    href: "/loan-programs?program=jumbo",
    description: "Financing solutions for high-value properties.",
    icon: TrendingUp,
  },
  {
    title: "Non-QM",
    href: "/loan-programs?program=non-qm",
    description:
      "Flexible qualifying for borrowers outside conventional guidelines.",
    icon: Landmark,
  },
  {
    title: "Rehab Loans",
    href: "/loan-programs?program=rehab",
    description: "Finance the purchase and renovation of a property together.",
    icon: BarChart3,
  },
  {
    title: "USDA Loans",
    href: "/loan-programs?program=usda",
    description:
      "Help for low- and moderate-income buyers in eligible rural areas.",
    icon: FileTextIcon,
  },
  {
    title: "Adjustable-Rate (ARM)",
    href: "/loan-programs?program=arm",
    description: "Start with a lower rate that adjusts after a fixed period.",
    icon: Activity,
  },
  {
    title: "Fixed-Rate Loans",
    href: "/loan-programs?program=fixed-rate",
    description: "A predictable rate and payment for the life of the loan.",
    icon: Activity,
  },
];

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About Majour", icon: Info },
  { href: "/tools", label: "Calculators", icon: Calculator },
  { href: "/contact-us", label: "Contact", icon: Phone },
];

const desktopLinks = navLinks.filter((l) => l.href !== "/");

function NavigationMenuDemo() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileLoanOpen, setMobileLoanOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Pages without a dark hero at the top get a solid header from the start,
  // so the white logo and links always have enough contrast.
  const hasDarkHero = !/^\/loan-programs\/[^/]+/.test(pathname ?? "");
  const solid = scrolled || !hasDarkHero;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header
      id="animated-navbar"
      className={`fixed top-0 left-0 right-0 z-50 px-4 animate-fade-in transition-all duration-500 ease-out ${
        solid
          ? "bg-brand/95 py-2 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)] backdrop-blur-md"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Mobile: menu trigger + logo + quick actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="default"
                size="icon"
                aria-label="Open menu"
                className="bg-white hover:bg-cream rounded-full text-brand h-10 w-10 shadow-lg transition-transform hover:scale-105"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[300px] sm:w-[350px] bg-gradient-to-b from-brand to-brand-deep text-white border-white/10 p-0 overflow-y-auto"
            >
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <div className="flex h-20 items-center border-b border-white/10 px-5">
                {/* closes the menu when the logo is tapped */}
                <div onClick={() => setIsOpen(false)}>
                  <BrandLogo className="h-10 w-auto" priority={false} />
                </div>
              </div>
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link, i) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    style={{ animationDelay: `${80 + i * 60}ms` }}
                    className={`animate-fade-in flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all hover:bg-white/10 hover:pl-5 hover:text-white ${
                      isActive(link.href) ? "bg-white/10 text-white" : "text-white/80"
                    }`}
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}

                <div>
                  <button
                    onClick={() => setMobileLoanOpen(!mobileLoanOpen)}
                    aria-expanded={mobileLoanOpen}
                    className="flex items-center justify-between w-full gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <HomeIcon className="h-5 w-5" />
                      Loan Programs
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${mobileLoanOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                      mobileLoanOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-white/20 pl-4">
                        {loanPrograms.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-all hover:bg-white/10 hover:text-white"
                          >
                            <link.icon className="h-4 w-4 flex-shrink-0" />
                            {link.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </nav>
              <div className="flex flex-col w-full items-center gap-3 px-4 pb-8">
                <Link
                  href={messageMeHref}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-brand-accent text-white w-full py-3 rounded-xl font-semibold transition duration-300 hover:-translate-y-0.5"
                >
                  <MessageSquare className="h-4 w-4" /> Message Me
                </Link>
                <a
                  href={site.phone.href}
                  className="flex items-center justify-center gap-2 bg-white text-brand w-full py-3 rounded-xl font-semibold transition duration-300 hover:-translate-y-0.5"
                >
                  <PhoneCall className="h-4 w-4" /> {site.phone.display}
                </a>
                <a
                  href={site.email.href}
                  className="flex items-center justify-center gap-2 border border-white/30 text-white w-full py-3 rounded-xl font-semibold transition duration-300 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" /> Email Majour
                </a>
                <SocialLinks tone="light" size="sm" className="mt-3" />
              </div>
            </SheetContent>
          </Sheet>
          <BrandLogo className="h-10 w-auto" priority={false} />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.display}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-lg transition-transform hover:scale-105"
          >
            <PhoneCall className="h-5 w-5" />
          </a>
          <a
            href={site.email.href}
            aria-label={`Email ${site.email.display}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-lg transition-transform hover:scale-105"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <div className="flex items-center gap-4">
            <BrandLogo className="h-10 w-auto" priority={false} />
            <Link
              href="/about"
              className="hidden border-l border-white/25 pl-4 leading-tight text-white 2xl:block"
            >
              <span className="block font-display text-lg font-bold">{site.name}</span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-brand-blush">Loan Officer</span>
            </Link>
          </div>
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {desktopLinks.slice(0, 1).map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative rounded-lg px-4 py-2 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-white/10 after:absolute after:bottom-1 after:left-4 after:right-4 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-blush after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      isActive(link.href) ? "after:scale-x-100" : "after:scale-x-0"
                    }`}
                  >
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-white text-[15px] font-semibold hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white data-[state=open]:bg-white/10 data-[state=open]:text-white">
                  Loan Programs
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[640px] grid-cols-2 gap-1 p-4 lg:w-[780px] lg:grid-cols-3">
                    {loanPrograms.map((program) => (
                      <li key={program.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={program.href}
                            className="group flex flex-row items-start gap-3 rounded-xl p-3 text-sm transition-all duration-300 hover:bg-brand-mist"
                          >
                            <div className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white group-hover:-rotate-6">
                              <program.icon className="h-4 w-4" />
                            </div>
                            <div className="flex flex-col gap-1">
                              <div className="font-semibold leading-none text-brand-ink">
                                {program.title}
                              </div>
                              <div className="line-clamp-2 text-xs leading-snug text-stone-500">
                                {program.description}
                              </div>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between border-t border-border bg-cream px-6 py-4">
                    <p className="text-xs text-stone-500">
                      Not sure which program fits? Majour can walk you through your options.
                    </p>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/loan-programs"
                        className="group flex flex-row items-center gap-1.5 text-sm font-semibold text-brand"
                      >
                        View all programs
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {desktopLinks.slice(1).map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative rounded-lg px-4 py-2 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-white/10 after:absolute after:bottom-1 after:left-4 after:right-4 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-blush after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                      isActive(link.href) ? "after:scale-x-100" : "after:scale-x-0"
                    }`}
                  >
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-white">
          <a
            href={site.phone.href}
            className="group flex items-center gap-2 font-semibold transition-colors hover:text-brand-blush"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-all duration-300 group-hover:bg-white group-hover:text-brand">
              <PhoneCall className="h-4 w-4" />
            </span>
            {site.phone.display}
          </a>
          <Link
            href={messageMeHref}
            className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-brand shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream hover:shadow-xl"
          >
            <MessageSquare className="h-4 w-4" />
            Message Me
          </Link>
        </div>
      </div>
    </header>
  );
}

export default NavigationMenuDemo;