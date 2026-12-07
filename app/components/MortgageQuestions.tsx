"use client";

import { useState } from "react";
import {
  Plus,
  Percent,
  Receipt,
  ShieldCheck,
  TrendingUp,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";
import BrandButton from "./shared/BrandButton";
import { site } from "@/app/data/site-config";

type Question = {
  question: string;
  teaser: string;
  icon: LucideIcon;
  answer: string[];
};

const questions: Question[] = [
  {
    question: "Should you take the lowest rate?",
    teaser: "The lowest rate isn't always the lowest cost.",
    icon: Percent,
    answer: [
      "Not always. The lowest advertised rate often comes with discount points: money you pay upfront at closing to buy the rate down.",
      "Compare the APR and the total closing costs side by side, then work out your break-even point (the cost of the points divided by the monthly savings). If you expect to sell or refinance before you reach it, a slightly higher rate with lower costs can save you more.",
    ],
  },
  {
    question: "Should I let the lender pay my closing cost?",
    teaser: "Lender credits trade a higher rate for less cash at closing.",
    icon: Receipt,
    answer: [
      "With lender credits, you accept a slightly higher interest rate and the lender covers some or all of your closing costs in return.",
      "This can make sense if you want to keep more cash in the bank, or if you plan to move or refinance within a few years. If you'll keep the loan for the long haul, paying the costs yourself and taking the lower rate usually costs less over time. Ask for both scenarios side by side so you can compare.",
    ],
  },
  {
    question: "Should I elect out of PMI?",
    teaser: "Monthly, single-premium or lender-paid: each fits a different plan.",
    icon: ShieldCheck,
    answer: [
      "Private mortgage insurance applies to most conventional loans with less than 20% down. You can usually choose borrower-paid monthly PMI, a single upfront premium, or lender-paid PMI built into a slightly higher rate.",
      "Monthly PMI can be removed once you reach enough equity, while lender-paid PMI stays in the rate unless you refinance. The right choice depends on how long you'll keep the loan and how quickly you expect to build equity. FHA mortgage insurance follows different rules.",
    ],
  },
  {
    question: "Can I fix my credit first?",
    teaser: "Often yes, and small improvements can change your pricing.",
    icon: TrendingUp,
    answer: [
      "In many cases, yes. Start by pulling your reports at AnnualCreditReport.com and disputing any errors. Paying card balances down, paying every bill on time and avoiding new credit before you apply can all help.",
      "Mortgage pricing moves in score tiers, so even a modest increase can lower your rate or costs. Reviewing your credit with your loan officer before you apply can show which steps are likely to make the biggest difference.",
    ],
  },
];

function QuestionCard({
  item,
  index,
  open,
  onToggle,
}: {
  item: Question;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;
  const panelId = `mq-panel-${index}`;
  const buttonId = `mq-button-${index}`;

  return (
    <div
      className={`group relative h-full overflow-hidden rounded-3xl border bg-white transition-all duration-500 ${
        open
          ? "border-brand/25 shadow-[0_30px_60px_-25px_rgba(11,58,110,0.45)]"
          : "border-sand shadow-[0_10px_30px_-18px_rgba(11,58,110,0.3)] hover:-translate-y-1 hover:border-brand/20 hover:shadow-[0_24px_50px_-22px_rgba(11,58,110,0.4)]"
      }`}
    >
      <span
        className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-brand via-brand-2 to-brand-accent transition-transform duration-700 ${
          open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
        aria-hidden="true"
      />
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start gap-5 p-6 text-left sm:p-8"
        >
          <span
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 ${
              open
                ? "rotate-[-6deg] bg-gradient-to-br from-brand to-brand-2 text-white shadow-lg shadow-brand/30"
                : "bg-brand-mist text-brand group-hover:bg-brand group-hover:text-white"
            }`}
          >
            <Icon className="h-6 w-6" />
          </span>
          <span className="flex-1">
            <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.25em] text-brand-2/70">
              Question {String(index + 1).padStart(2, "0")}
            </span>
            <span className="block font-display text-xl font-bold leading-snug text-brand-ink sm:text-2xl">
              {item.question}
            </span>
            <span className="mt-2 block text-sm text-stone-500">{item.teaser}</span>
          </span>
          <span
            className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
              open
                ? "rotate-45 border-brand bg-brand text-white"
                : "border-brand/20 text-brand group-hover:border-brand"
            }`}
            aria-hidden="true"
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-3 px-6 pb-8 text-[15px] leading-relaxed text-stone-600 sm:px-8 sm:pl-[6.75rem]">
            {item.answer.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MortgageQuestions() {
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section
      id="mortgage-questions"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-cream px-4 py-20 sm:px-6 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 animate-float-slow rounded-full bg-brand-blush/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Mortgage Services"
          title="Smart Answers To Common Mortgage Questions"
          intro="The right choice depends on your goals and timeline. Here's how I help clients think through the decisions that matter most."
          className="mb-14"
        />

        <div className="grid items-start gap-6 md:grid-cols-2">
          {questions.map((item, i) => (
            <Reveal key={item.question} delay={i * 120} className="h-full">
              <QuestionCard
                item={item}
                index={i}
                open={openSet.has(i)}
                onToggle={() => toggle(i)}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-stone-600">
            Have a question about your own situation? Let&apos;s talk it through.
          </p>
          <BrandButton href={site.phone.href} size="lg" icon={<PhoneCall className="h-5 w-5" />}>
            Call {site.phone.display}
          </BrandButton>
        </Reveal>
      </div>
    </section>
  );
}
