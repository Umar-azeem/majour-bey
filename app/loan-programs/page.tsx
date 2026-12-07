// app/loan-programs/page.tsx
"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import * as Icons from "lucide-react";
import { loanPrograms, LoanProgram } from "@/app/data/loanPrograms";

// Helper function to safely get icon component
const getIconComponent = (iconName: string): React.ComponentType<{ className?: string }> => {
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Shield: Icons.Shield,
    Star: Icons.Star,
    Building: Icons.Building,
    Building2: Icons.Building2,
    Home: Icons.Home,
    RefreshCw: Icons.RefreshCw,
    LineChart: Icons.LineChart,
    TrendingDown: Icons.TrendingDown,
    FileText: Icons.FileText,
    Users: Icons.Users,
    CreditCard: Icons.CreditCard,
    Lock: Icons.Lock,
    TrendingUp: Icons.TrendingUp,
    HelpCircle: Icons.HelpCircle,
    Activity: Icons.Activity,
    BarChart3: Icons.BarChart3,
    Calculator: Icons.Calculator,
    Landmark: Icons.Landmark,
    ArrowRight: Icons.ArrowRight,
    CheckCircle: Icons.CheckCircle,
    X: Icons.X,
    ChevronDown: Icons.ChevronDown,
    ArrowLeft: Icons.ArrowLeft,
  };
  return iconMap[iconName] || Icons.HelpCircle;
};

function LoanProgramsLoading() {
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-sand">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-stone-200 rounded-lg animate-pulse"></div>
              <div className="h-6 w-32 bg-stone-200 rounded animate-pulse"></div>
            </div>
            <div className="h-4 w-full bg-stone-200 rounded animate-pulse"></div>
            <div className="h-4 w-3/4 bg-stone-200 rounded animate-pulse mt-2"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main content component
function LoanProgramsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("program");
  
  const selectedProgram = loanPrograms.find((p) => p.id === selectedId);

  const handleProgramClick = (program: LoanProgram) => {
    router.push(`/loan-programs?program=${program.id}`, { scroll: false });
    setTimeout(() => {
      document.getElementById("program-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const clearSelection = () => {
    router.push("/loan-programs", { scroll: false });
  };

  return (
    <div>
      {/* Program Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loanPrograms.map((program, i) => {
          const Icon = getIconComponent(program.icon);
          const active = selectedProgram?.id === program.id;
          return (
            <button
              type="button"
              key={program.id}
              onClick={() => handleProgramClick(program)}
              aria-pressed={active}
              style={{ animationDelay: `${i * 50}ms` }}
              className={`animate-fade-in group text-left bg-white p-6 rounded-2xl border transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:border-brand/30 ${
                active
                  ? "border-brand shadow-xl ring-2 ring-brand/20"
                  : "border-sand shadow-sm"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:-rotate-6 ${active ? "bg-brand text-white" : "bg-brand-mist text-brand group-hover:bg-brand group-hover:text-white"}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <h2 className="font-display text-lg font-bold text-brand-ink group-hover:text-brand transition">
                  {program.title}
                </h2>
              </div>
              <p className="text-stone-600 text-sm line-clamp-3">{program.description}</p>
            </button>
          );
        })}
      </div>

      {/* Detailed Program View - Full Page Context */}
      {selectedProgram && (
        <div id="program-details" className="scroll-mt-28 mt-12 bg-white rounded-3xl shadow-[0_30px_70px_-40px_rgba(11,58,110,0.55)] border border-sand p-6 md:p-10 relative animate-fadeIn">
          <button
            onClick={clearSelection}
            className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 transition"
            aria-label="Close details"
          >
            <Icons.X className="w-6 h-6" />
          </button>

          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-brand/10 rounded-full">
              {(() => {
                const Icon = getIconComponent(selectedProgram.icon);
                return <Icon className="w-8 h-8 text-brand" />;
              })()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-stone-900">
                {selectedProgram.title}
              </h2>
              <p className="text-stone-600">{selectedProgram.subtitle}</p>
            </div>
          </div>

          <div className="prose max-w-none">
            <h3 className="text-lg font-semibold text-stone-900 mb-3">Overview</h3>
            <p className="text-stone-700 leading-relaxed">
              {selectedProgram.longDescription || selectedProgram.description}
            </p>

            {/* Benefits */}
            {selectedProgram.benefits && selectedProgram.benefits.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-stone-900 mb-3">
                  Key Benefits
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 list-none p-0">
                  {selectedProgram.benefits.map((benefit: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-stone-700">
                      <Icons.CheckCircle className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Features */}
            {selectedProgram.features && selectedProgram.features.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-stone-900 mb-3">
                  Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedProgram.features.map((feature: string, idx: number) => (
                    <div key={idx} className="bg-cream p-3 rounded-lg border border-sand">
                      <span className="text-stone-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ideal For */}
            {selectedProgram.idealFor && selectedProgram.idealFor.length > 0 && (
              <div className="mt-6 p-4 bg-brand-mist rounded-lg border border-brand/20">
                <h3 className="text-md font-semibold text-brand mb-3">
                  Who This Loan Is For
                </h3>
                <ul className="flex flex-wrap gap-2 list-none p-0">
                  {selectedProgram.idealFor.map((item: string, idx: number) => (
                    <li
                      key={idx}
                      className="bg-white px-4 py-2 rounded-full text-sm text-stone-700 border border-sand"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Steps */}
            {selectedProgram.steps && selectedProgram.steps.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-stone-900 mb-4">
                  How It Works
                </h3>
                <div className="space-y-4">
                  {selectedProgram.steps.map((step) => (
                    <div key={step.step} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-8 h-8 bg-brand text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-stone-900">{step.title}</h4>
                        <p className="text-stone-600 text-sm">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials */}
            {selectedProgram.testimonials && selectedProgram.testimonials.length > 0 && (
              <div className="mt-6 bg-cream p-6 rounded-lg border border-sand">
                <h3 className="text-lg font-semibold text-stone-900 mb-4">
                  What Our Clients Say
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProgram.testimonials.slice(0, 2).map((testimonial, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-lg border border-sand">
                      <p className="text-stone-700 italic">&ldquo;{testimonial.text}&rdquo;</p>
                      <p className="text-sm font-semibold text-stone-900 mt-2">
                        - {testimonial.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {selectedProgram.faqs && selectedProgram.faqs.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-stone-900 mb-4">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {selectedProgram.faqs.map((faq, idx) => (
                    <div key={idx} className="border border-sand rounded-lg overflow-hidden">
                      <details className="group">
                        <summary className="flex justify-between items-center w-full p-4 bg-cream hover:bg-brand-mist cursor-pointer font-medium text-stone-900">
                          <span>{faq.question}</span>
                          <Icons.ChevronDown className="w-5 h-5 text-stone-500 group-open:rotate-180 transition-transform" />
                        </summary>
                        <div className="p-4 text-stone-700 border-t border-sand">
                          {faq.answer}
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={selectedProgram.ctaLink || "/contact-us"}
                className="inline-flex items-center px-6 py-3 bg-brand hover:bg-brand-2 text-white font-semibold rounded-lg transition"
              >
                {selectedProgram.ctaText || "Get Started"} 
                <Icons.ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center px-6 py-3 border border-stone-300 hover:bg-cream text-stone-800 font-semibold rounded-lg transition"
              >
                Use Our Tools 
                <Icons.Calculator className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default function LoanProgramsPage() {
  return (
    <Suspense fallback={<LoanProgramsLoading />}>
      <LoanProgramsContent />
    </Suspense>
  );
}