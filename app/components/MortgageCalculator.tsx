"use client";

import { useState, ChangeEvent } from "react";
import BrandButton from "./shared/BrandButton";
import Reveal from "./shared/Reveal";
import TextReveal from "./shared/TextReveal";

// Define the interface for the component props
interface MortgageCalculatorProps {
  setContactOpen: (open: boolean) => void;
}

// Define the interface for the mortgage calculation result
interface MortgageResult {
  pi: number;
  tax: number;
  insurance: number;
  hoa: number;
  pmi: number;
  total: number;
}

export default function MortgageCalculator() {
  const [price, setPrice] = useState<number>(300000);
  const [down, setDown] = useState<number>(30000);
  const [rate, setRate] = useState<number>(5.7);
  const [term, setTerm] = useState<number>(30);
  const [hoa, setHoa] = useState<number>(0);
  const [isVeteran, setIsVeteran] = useState<boolean>(false);

  const [result, setResult] = useState<MortgageResult>({
    pi: 0,
    tax: 0,
    insurance: 0,
    hoa: 0,
    pmi: 0,
    total: 0,
  });

  const calculateMortgage = (principal: number, annualRate: number, years: number): number => {
    if (!principal || !years) return 0;
    const months = years * 12;
    if (annualRate === 0) return principal / months;
    const monthlyRate = annualRate / 100 / 12;
    return (
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
    );
  };

  // This function handles the calculation when button is clicked
  const handleCalculate = () => {
    const loan = Math.max(price - down, 0);
    const pi = calculateMortgage(loan, rate, term);
    const tax = (price * 0.006) / 12;
    const insurance = (price * 0.003) / 12;
    
    let pmi = 0;
    if (price > 0 && !isVeteran && down / price < 0.2) {
      pmi = (loan * 0.005) / 12;
    }
    
    const total = pi + tax + insurance + hoa + pmi;
    setResult({ pi, tax, insurance, hoa, pmi, total });
  };

  // REMOVED the useEffect - now calculation only happens on button click

  return (
    <section className="bg-white py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-10">
          <div className="w-full md:max-w-lg">
            <p className="text-brand-2 font-bold uppercase text-center md:text-start tracking-[0.3em] text-xs sm:text-sm">
              Mortgage Calculator
            </p>
            <TextReveal
              as="h2"
              text="Estimate Your Monthly Mortgage Payment"
              className="font-display text-3xl md:text-4xl font-bold text-center md:text-start text-brand-ink mt-4 leading-tight"
            />
          </div>
          <div className="w-full md:max-w-md text-center md:text-start">
            <p className="text-stone-600 leading-relaxed text-sm sm:text-base">
              Take the guesswork out of home search by finding out what your
              estimated monthly payment on your mortgage could be.
            </p>
          </div>
        </div>

        {/* Main Content Split */}
        <div className="flex flex-col lg:flex-row gap-6">
  
          {/* Inputs Section */}
          <Reveal direction="right" className="w-full lg:w-2/3 bg-white shadow-[0_24px_60px_-35px_rgba(11,58,110,0.5)] border border-sand rounded-3xl p-5 sm:p-8">
            <h3 className="text-lg sm:text-xl font-semibold text-brand-ink mb-6">
              Enter your loan details below and we&apos;ll calculate your estimated monthly payment.
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-2">
                    Home Price ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={price}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPrice(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-input bg-cream/60 p-3 text-sm text-brand-ink transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-2">
                    Down Payment ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={down}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setDown(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-input bg-cream/60 p-3 text-sm text-brand-ink transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-2">
                    Interest Rate (%)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={rate}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setRate(Number(e.target.value) || 0)}
                    className="w-full rounded-xl border border-input bg-cream/60 p-3 text-sm text-brand-ink transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-brand-ink mb-2">
                    Loan Term
                  </label>
                  <select
                    value={term}
                    onChange={(e: ChangeEvent<HTMLSelectElement>) => setTerm(Number(e.target.value))}
                    className="w-full rounded-xl border border-input bg-cream/60 p-3 text-sm text-brand-ink transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/10"
                  >
                    <option value={15}>15 Years</option>
                    <option value={30}>30 Years</option>
                  </select>
                </div>

                <div className="pt-1">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isVeteran}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setIsVeteran(e.target.checked)}
                      className="h-5 w-5 accent-brand"
                    />
                    <span className="text-brand-ink font-medium text-sm">Military Veteran</span>
                  </label>
                </div>
              </div>
            </div>

            <p className="text-stone-500 text-sm mt-8">
              Improve the accuracy of your monthly payment estimated by contacting a loan expert.
            </p>

            <button 
              onClick={handleCalculate}
              className="bg-gradient-to-r from-brand via-brand-2 to-brand-accent bg-[length:200%_100%] bg-left hover:bg-right text-white rounded-xl p-4 font-semibold mt-5 w-full shadow-lg shadow-brand/25 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Calculate
            </button>
          </Reveal>

          {/* Results Display Section */}
          <Reveal direction="left" delay={120} className="relative overflow-hidden w-full lg:w-1/3 bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white rounded-3xl p-6 sm:p-8 flex flex-col shadow-2xl shadow-brand/30">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 animate-glow rounded-full bg-brand-accent/50 blur-3xl" />
            <p className="relative text-white/70 text-sm text-center">
              Your estimated monthly payment
            </p>

            <p className="relative font-display text-4xl sm:text-5xl font-bold mt-3 text-center break-all tabular-nums" aria-live="polite">
              ${result.total.toFixed(2)}
            </p>

            <h3 className="relative text-sm uppercase tracking-[0.25em] text-brand-blush font-bold mt-8 text-center">Breakdown</h3>

            <div className="relative mt-6 space-y-4 flex-1">
              {(
                [
                  { label: "Principal & Interest", value: result.pi },
                  { label: "PMI", value: result.pmi },
                  { label: "Property Taxes", value: result.tax },
                  { label: "Insurance", value: result.insurance },
                  { label: "HOA", value: result.hoa },
                ] as const
              ).map(({ label, value }) => (
                <div key={label} className="flex justify-between items-center gap-4 border-b border-white/10 pb-3">
                  <span className="text-white/65 text-sm">{label}</span>
                  <span className="font-bold text-sm tabular-nums">${value.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <BrandButton href="/contact-us" variant="light" arrow className="relative mt-8 w-full">
              Get An Exact Quote
            </BrandButton>
          </Reveal>
        </div>

      </div>
    </section>
  );
}