"use client";

import { useState, useCallback } from "react";
import { 
  Calculator, 
  Home, 
  RefreshCw, 
  Scale, 
  TrendingUp,
  ArrowRight,
  ToolCase
} from "lucide-react";
import { toolData } from "@/app/data/tools-data";
import TextReveal from "./shared/TextReveal";
import Disclaimer from "./shared/Disclaimer";

// Types
interface CalculatorState {
  [key: string]: number | string;
}

export default function Tools() {
  const [results, setResults] = useState<Record<string, any>>({});
  const [inputs, setInputs] = useState<Record<string, CalculatorState>>({});

  // Initialize inputs
  const getDefaultInputs = useCallback((toolId: string): CalculatorState => {
    const tool = toolData.tools.find(t => t.id === toolId);
    return (tool?.defaultInputs || {}) as CalculatorState;
  }, []);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const getInput = (toolId: string, field: string): number => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const defaults = getDefaultInputs(toolId);
    return Number(inputs[toolId]?.[field] ?? defaults[field] ?? 0);
  };

  const handleInputChange = (toolId: string, field: string, value: string) => {
    setInputs(prev => ({
      ...prev,
      [toolId]: {
        ...prev[toolId],
        [field]: value === '' ? '' : Number(value)
      }
    }));
    // Auto-calculate on change
    setTimeout(() => calculateTool(toolId), 100);
  };

  // ----- Calculator Functions -----
  const calculateMortgage = useCallback((toolId: string) => {
    const price = getInput(toolId, 'price');
    const downPayment = getInput(toolId, 'downPayment');
    const rate = getInput(toolId, 'rate') / 100 / 12;
    const term = getInput(toolId, 'term') * 12;
    const taxes = getInput(toolId, 'taxes') / 12;
    const insurance = getInput(toolId, 'insurance') / 12;
    const loanAmt = price - downPayment;

    let monthlyPI = 0;
    if (rate > 0 && term > 0) {
      monthlyPI = loanAmt * (rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    }

    const total = monthlyPI + taxes + insurance;
    
    setResults(prev => ({
      ...prev,
      [toolId]: {
        monthlyPayment: total,
        principalInterest: monthlyPI,
        taxesInsurance: taxes + insurance
      }
    }));
  }, [getInput]);

  const calculateAffordability = useCallback((toolId: string) => {
    const income = getInput(toolId, 'income');
    const debts = getInput(toolId, 'debts');
    const downPayment = getInput(toolId, 'downPayment');
    const targetDTI = getInput(toolId, 'targetDTI') / 100;
    const rate = getInput(toolId, 'rate') / 100 / 12;
    const term = getInput(toolId, 'term') * 12;

    const maxTotalPITI = income * targetDTI;
    const maxPITI = maxTotalPITI - debts;

    let loan = 0;
    let step = 1000;
    for (let i = 0; i < 1000; i++) {
      const p = loan * (rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
      const taxIns = (loan + downPayment) * 0.015 / 12;
      const total = p + taxIns;
      if (total > maxPITI) {
        loan -= step;
        break;
      }
      loan += step;
    }

    const maxPrice = loan + downPayment;
    
    setResults(prev => ({
      ...prev,
      [toolId]: {
        maxPITIA: maxPITI,
        maxLoanAmount: loan,
        maxHomePrice: maxPrice
      }
    }));
  }, [getInput]);

  const calculateRefinance = useCallback((toolId: string) => {
    const balance = getInput(toolId, 'balance');
    const currentRate = getInput(toolId, 'currentRate') / 100 / 12;
    const newRate = getInput(toolId, 'newRate') / 100 / 12;
    const termMonths = getInput(toolId, 'termRemaining') * 12;
    const fees = getInput(toolId, 'refiFees');

    const monthlyPayment = (rate: number) => {
      if (rate === 0 || termMonths === 0) return 0;
      return balance * (rate * Math.pow(1 + rate, termMonths)) / (Math.pow(1 + rate, termMonths) - 1);
    };

    const currentPmt = monthlyPayment(currentRate);
    const newPmt = monthlyPayment(newRate);
    const savings = currentPmt - newPmt;
    const breakEven = savings > 0 ? Math.ceil(fees / savings) : 0;

    setResults(prev => ({
      ...prev,
      [toolId]: {
        monthlySavings: savings,
        breakEvenMonths: breakEven
      }
    }));
  }, [getInput]);

  const calculateRentVsBuy = useCallback((toolId: string) => {
    const price = getInput(toolId, 'price');
    const downPayment = getInput(toolId, 'downPayment');
    const rate = getInput(toolId, 'rate') / 100 / 12;
    const term = getInput(toolId, 'term') * 12;
    const taxRate = getInput(toolId, 'taxRate') / 100;
    const insurance = getInput(toolId, 'insurance') / 12;
    const maintenance = getInput(toolId, 'maintenance') / 100;
    const rent = getInput(toolId, 'rent');
    const rentGrowth = getInput(toolId, 'rentGrowth') / 100;
    const appreciation = getInput(toolId, 'appreciation') / 100;
    const years = getInput(toolId, 'years');

    const loanAmt = price - downPayment;
    let monthlyPI = 0;
    if (rate > 0 && term > 0) {
      monthlyPI = loanAmt * (rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
    }
    const monthlyTax = (price * taxRate) / 12;
    const monthlyMaint = (price * maintenance) / 12;
    const monthlyCost = monthlyPI + monthlyTax + insurance + monthlyMaint;

    const futurePrice = price * Math.pow(1 + appreciation, years);
    const remainingTerm = term - years * 12;
    let remainingBalance = 0;
    if (rate > 0 && remainingTerm > 0) {
      remainingBalance = loanAmt * (Math.pow(1 + rate, remainingTerm) - 1) / (Math.pow(1 + rate, remainingTerm)) * (1 + rate);
    }
    const equity = futurePrice - remainingBalance - (price - loanAmt);

    setResults(prev => ({
      ...prev,
      [toolId]: {
        monthlyOwnershipCost: monthlyCost,
        equityIncrease: equity
      }
    }));
  }, [getInput]);

  const calculateDSCR = useCallback((toolId: string) => {
    const monthlyRent = getInput(toolId, 'monthlyRent');
    const operatingExpenses = getInput(toolId, 'operatingExpenses');
    const pitia = getInput(toolId, 'pitia');
    const noi = monthlyRent - operatingExpenses;
    const dscr = pitia > 0 ? noi / pitia : 0;

    setResults(prev => ({
      ...prev,
      [toolId]: {
        dscr: dscr
      }
    }));
  }, [getInput]);

  const calculateTool = useCallback((toolId: string) => {
    switch(toolId) {
      case 'mortgage-payment':
        calculateMortgage(toolId);
        break;
      case 'affordability':
        calculateAffordability(toolId);
        break;
      case 'refinance':
        calculateRefinance(toolId);
        break;
      case 'rent-vs-buy':
        calculateRentVsBuy(toolId);
        break;
      case 'dscr':
        calculateDSCR(toolId);
        break;
    }
  }, [calculateMortgage, calculateAffordability, calculateRefinance, calculateRentVsBuy, calculateDSCR]);

  // Icon mapping
  const getIcon = (iconName: string) => {
    const icons = {
      Calculator,
      Home,
      RefreshCw,
      Scale,
      TrendingUp
    };
    return icons[iconName as keyof typeof icons] || Calculator;
  };

  // Format currency
  const formatCurrency = (value: number) => {
    return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const formatCurrencyNoCents = (value: number) => {
    return '$' + Math.round(value).toLocaleString('en-US');
  };

  // Render calculator inputs
  const renderInputs = (toolId: string, fields: Record<string, any>) => {
    return Object.entries(fields).map(([key, value]) => {
      const inputValue = inputs[toolId]?.[key] ?? value;
      const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      
      return (
        <div key={key} className="mb-4">
          <label className="block text-sm font-medium text-stone-700 mb-1">
            {label}
          </label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => handleInputChange(toolId, key, e.target.value)}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent bg-cream"
            step="any"
          />
        </div>
      );
    });
  };

  // Render results
  const renderResults = (toolId: string, resultKeys: string[]) => {
    const result = results[toolId] || {};
    
    return (
      <div className="bg-cream rounded-xl p-6">
        {resultKeys.map((key) => {
          const value = result[key];
          if (value === undefined || value === null) return null;
          
          const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          const isCurrency = ['monthlyPayment', 'principalInterest', 'taxesInsurance', 'maxPITIA', 'maxLoanAmount', 'maxHomePrice', 'monthlySavings', 'monthlyOwnershipCost', 'equityIncrease'].includes(key);
          const isPercent = key === 'dscr';
          
          let displayValue = value;
          if (isCurrency) displayValue = formatCurrency(value);
          else if (isPercent) displayValue = value.toFixed(2);
          else if (Number.isInteger(value)) displayValue = value;
          else displayValue = value.toFixed(2);
          
          return (
            <div key={key} className="mb-3 last:mb-0">
              <div className="text-sm text-stone-600">{label}</div>
              <div className="text-2xl font-bold text-brand">{displayValue}</div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white rounded-3xl pt-32 pb-20 px-4 sm:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-10 h-96 w-96 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="animate-hero-in mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm">
            <ToolCase className="w-8 h-8 text-brand-blush" />
          </span>
          <TextReveal
            as="h1"
            immediate
            delay={120}
            text="Mortgage Calculators"
            className="font-display text-4xl sm:text-6xl font-bold mb-5"
          />
          <p className="animate-hero-in text-lg sm:text-xl text-white/80" style={{ animationDelay: "450ms" }}>
            Use these decision-making tools to run the numbers on payments,
            affordability and refinancing, then talk your results through with Majour.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
        {/* Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {toolData.tools.map((tool) => {
            const Icon = getIcon(tool.icon);
            return (
              <div
                key={tool.id}
                className="group bg-white rounded-2xl shadow-sm border border-sand p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-brand/30 cursor-pointer"
                onClick={() => {
                  document.getElementById(tool.id)?.scrollIntoView({ behavior: 'smooth' });
                  calculateTool(tool.id);
                }}
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white"><Icon className="w-6 h-6" /></span>
                <h3 className="font-semibold text-brand-ink mb-1">{tool.title}</h3>
                <p className="text-sm text-stone-600 mb-3">{tool.description}</p>
                <button className="text-brand font-medium text-sm flex items-center gap-1 hover:gap-2 transition">
                  Launch <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Calculator Sections */}
        {toolData.tools.map((tool) => {
          const Icon = getIcon(tool.icon);
          const defaultInputs = tool.defaultInputs || {};
          
          return (
            <div
              key={tool.id}
              id={tool.id}
              className="bg-white rounded-3xl shadow-[0_24px_60px_-40px_rgba(11,58,110,0.5)] border border-sand p-6 sm:p-8 mb-8 scroll-mt-28"
            >
              <div className="flex items-start gap-3 mb-6">
                <Icon className="w-8 h-8 text-brand mt-1" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-brand-ink">{tool.title}</h2>
                  <p className="text-stone-600">{tool.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Inputs */}
                <div>
                  {renderInputs(tool.id, defaultInputs)}
                  <button
                    onClick={() => calculateTool(tool.id)}
                    className="w-full bg-gradient-to-r from-brand via-brand-2 to-brand-accent bg-[length:200%_100%] bg-left hover:bg-right text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-brand/20 transition-all duration-500 hover:-translate-y-0.5"
                  >
                    Calculate
                  </button>
                </div>

                {/* Results */}
                <div>
                  {(() => {
                    const result = results[tool.id] || {};
                    if (Object.keys(result).length === 0) {
                      return (
                        <div className="bg-cream rounded-2xl p-6 text-center text-stone-500">
                          <p>Enter values and click Calculate</p>
                        </div>
                      );
                    }
                    
                    return renderResults(tool.id, Object.keys(result));
                  })()}
                </div>
              </div>

              {tool.id === 'rent-vs-buy' && (
                <p className="text-xs text-stone-500 mt-4 italic">
                  *Simplified model. Excludes tax deductions and selling costs.
                </p>
              )}
              {tool.id === 'dscr' && (
                <p className="text-xs text-stone-500 mt-4">
                  *Many programs target ≥ 1.00 (some allow lower).
                </p>
              )}
              {tool.id === 'affordability' && (
                <p className="text-xs text-stone-500 mt-4">
                  *Ideal Target DTI = 43% or less. Up to 55% DTI may be possible with strong credit.
                </p>
              )}
            </div>
          );
        })}

        {/* Disclaimer */}
        <div className="bg-cream border-l-4 border-brand p-6 rounded-2xl space-y-6">
          <p className="text-sm text-stone-600 leading-relaxed">
            <strong>Disclaimer:</strong> {toolData.disclaimer}
          </p>
          <Disclaimer tone="light" />
        </div>
      </div>
    </div>
  );
}