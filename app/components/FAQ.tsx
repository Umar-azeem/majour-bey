"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./shared/Reveal";
import SectionHeading from "./shared/SectionHeading";

const faqs = [
  {
    question: "How much does it cost to refinance?",
    answer:
      "Refinancing costs typically range from 2% to 6% of the loan amount and include fees such as the appraisal, title insurance and other closing costs. Your loan type, location and credit score can significantly affect these expenses. Ask about ways to help minimize them.",
  },
  {
    question: "How much house can I afford?",
    answer:
      "We'll review your income, debts, down payment and financial goals to set a clear, comfortable budget before you start looking at homes, so you can shop with confidence.",
  },
  {
    question: "What is a good credit score?",
    answer:
      "It depends on the program. Many conventional loan options look for a score of 620 or higher, while government-backed loans like FHA and VA are often more flexible.",
  },
  {
    question: "Can I use my VA benefit more than once?",
    answer:
      "Yes. VA home loan eligibility can be reused, and in some cases restored after a previous VA loan is paid off. A Certificate of Eligibility (COE) is required.",
  },
  {
    question: "What is a HELOC?",
    answer:
      "A Home Equity Line of Credit (HELOC) is a revolving line of credit that uses your home's equity as collateral. You borrow what you need, when you need it, and payments during the draw period are often interest-only.",
  },
  {
    question: "How do I calculate mortgage payments?",
    answer:
      "Use the mortgage calculator on the Calculators page. It factors in the home price, down payment, interest rate, loan term and other costs to estimate your monthly payment, and you can download an amortization schedule.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          className="mb-12"
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 70}>
                <div
                  className={`rounded-2xl border transition-all duration-500 ${
                    open
                      ? "border-brand/20 bg-cream shadow-[0_18px_40px_-24px_rgba(11,58,110,0.45)]"
                      : "border-sand bg-white hover:border-brand/20 hover:bg-cream/60"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                          open ? "rotate-45 bg-brand text-white" : "bg-brand-mist text-brand"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                      <span className="font-display text-lg font-bold text-brand-ink sm:text-xl">
                        {faq.question}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 pl-[4.25rem] text-sm leading-relaxed text-stone-600 sm:px-7 sm:pl-[5.25rem] sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
