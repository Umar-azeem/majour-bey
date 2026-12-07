"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Shield,
  RefreshCw,
  Building2,
  HomeIcon,
  Landmark,
  BarChart3,
  FileTextIcon,
  ActivityIcon,
  KeyRound,
} from "lucide-react";
import Link from "next/link";
import BrandButton from "./shared/BrandButton";
import SectionHeading from "./shared/SectionHeading";
import Reveal from "./shared/Reveal";

interface LoanProduct {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const loanProducts: LoanProduct[] = [
  {
    id: "/loan-programs?program=va",
    title: "VA Home Loans",
    description:
      "Options for veterans, service members, and eligible surviving spouses.",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=first-time-buyers",
    title: "First-Time Buyers",
    description: "Low down payment paths and step-by-step guidance.",
    icon: <KeyRound className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=refinance",
    title: "Refinance",
    description: "Lower your payment, shorten your term or access equity.",
    icon: <RefreshCw className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=fha",
    title: "FHA Loans",
    description:
      "Mortgages insured by the Federal Housing Administration (FHA).",
    icon: <HomeIcon className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=dpa",
    title: "DPA Loans",
    description: "Help covering a portion of your down payment.",
    icon: <Building2 className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=jumbo",
    title: "Jumbo Loans",
    description: "Financing solutions for high-value properties.",
    icon: <TrendingUp className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=non-qm",
    title: "Non-QM",
    description: "Flexible qualifying outside conventional guidelines.",
    icon: <Landmark className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=rehab",
    title: "Rehab Loans",
    description: "Finance the purchase and renovation together.",
    icon: <BarChart3 className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=usda",
    title: "USDA Loans",
    description: "Support for buyers in eligible rural areas.",
    icon: <FileTextIcon className="h-6 w-6" />,
  },
  {
    id: "/loan-programs?program=arm",
    title: "Adjustable-Rate (ARM) Loans",
    description: "Start with a lower rate that adjusts over time.",
    icon: <ActivityIcon className="h-6 w-6" />,
  },
];

const CARD_WIDTH = 260;
const GAP = 24;

const LoanProductsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(1);
      else setItemsPerView(2);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // One step per card; stop when the last card is fully in view.
  const totalPages = Math.max(1, loanProducts.length - itemsPerView + 1);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < totalPages - 1;

  useEffect(() => {
    if (currentIndex > totalPages - 1) setCurrentIndex(totalPages - 1);
  }, [currentIndex, totalPages]);

  const next = () => canNext && setCurrentIndex(currentIndex + 1);
  const prev = () => canPrev && setCurrentIndex(currentIndex - 1);

  return (
    <section className="mt-3 mb-3 w-full rounded-3xl bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-center">
          <div className="w-full lg:max-w-[520px]">
            <SectionHeading
              align="left"
              eyebrow="Loan Programs"
              title="Find Your Perfect Mortgage Solution"
              intro="Check out the different loan programs available, from home purchases to refinancing, and find the financing option that fits your goals."
            />
            <Reveal delay={250} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <BrandButton href="/contact-us" arrow>
                Get Started
              </BrandButton>
              <BrandButton href="/tools" variant="outline">
                Calculate Payments
              </BrandButton>
            </Reveal>
          </div>

          <Reveal direction="left" className="w-full lg:w-[600px]">
            <div className="overflow-hidden py-4">
              <div
                className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(-${currentIndex * (CARD_WIDTH + GAP)}px)`,
                }}
              >
                {loanProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={product.id}
                    className="group relative flex h-[300px] min-w-[260px] max-w-[260px] flex-shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand-2 to-brand-deep p-6 text-white shadow-xl shadow-brand/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand/40"
                  >
                    <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-150" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      {product.icon}
                    </span>
                    <div className="relative">
                      <h3 className="font-display text-2xl font-bold leading-tight">
                        {product.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/75">
                        {product.description}
                      </p>
                    </div>
                    <span className="relative flex items-center gap-2 text-sm font-semibold text-brand-blush">
                      Learn More
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={prev}
                disabled={!canPrev}
                aria-label="Previous loan program"
                className={`flex h-12 w-12 items-center justify-center rounded-full shadow transition-all duration-300 ${
                  canPrev
                    ? "bg-brand text-white hover:scale-105 hover:bg-brand-2"
                    : "cursor-not-allowed bg-sand text-stone-400"
                }`}
              >
                <ChevronLeft size={22} />
              </button>

              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-500 ${
                      idx === currentIndex ? "w-8 bg-brand" : "w-2.5 bg-brand/20 hover:bg-brand/40"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                disabled={!canNext}
                aria-label="Next loan program"
                className={`flex h-12 w-12 items-center justify-center rounded-full shadow transition-all duration-300 ${
                  canNext
                    ? "bg-brand text-white hover:scale-105 hover:bg-brand-2"
                    : "cursor-not-allowed bg-sand text-stone-400"
                }`}
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default LoanProductsCarousel;
