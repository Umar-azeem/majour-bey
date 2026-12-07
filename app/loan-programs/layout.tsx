// app/loan-programs/layout.tsx
"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { loanPrograms } from '@/app/data/loanPrograms';

interface LayoutProps {
  children: React.ReactNode;
}

// Separate component that uses useSearchParams
function HeroBanner() {
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("program");
  
  // Find the selected program
  const selectedProgram = loanPrograms.find((p) => p.id === selectedId);

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white pt-32 pb-16 px-4 rounded-3xl">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-10 h-80 w-80 animate-glow rounded-full bg-brand-2/70 blur-3xl" />
      <div className="relative container mx-auto max-w-7xl">
        {selectedProgram ? (
          <>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-brand-blush text-sm font-medium uppercase tracking-wider">
                Loan Program
              </span>
            </div>
            <h1 key={selectedProgram.id} className="animate-hero-in font-display text-4xl md:text-6xl font-bold">
              {selectedProgram.title}
            </h1>
            <p className="text-brand-blush mt-2 text-lg max-w-2xl">
              {selectedProgram.subtitle || selectedProgram.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-sm text-white/85">
                {selectedProgram.benefits?.length || 0} Benefits
              </span>
              <span className="inline-flex items-center px-3 py-1 bg-white/10 rounded-full text-sm text-white/85">
                {selectedProgram.features?.length || 0} Features
              </span>
            </div>
          </>
        ) : (
          <>
            <h1 className="animate-hero-in font-display text-4xl md:text-6xl font-bold">Loan Programs</h1>
            <p className="text-brand-blush mt-2 text-lg">
              Check out the different loan programs available, then contact Majour Bey to discuss which fits your goals. Select a program to learn how it works.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

// Loading fallback for Suspense
function HeroBannerLoading() {
  return (
    <div className="bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-white pt-32 pb-16 px-4 rounded-3xl">
      <div className="container mx-auto max-w-7xl">
        <div className="h-12 w-64 bg-white/20 rounded-lg animate-pulse mb-2"></div>
        <div className="h-6 w-96 bg-white/20 rounded-lg animate-pulse"></div>
      </div>
    </div>
  );
}

export default function LoanProgramsLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<HeroBannerLoading />}>
        <HeroBanner />
      </Suspense>
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {children}
      </div>
    </div>
  );
}