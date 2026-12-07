"use client";

import { useState, useRef, useCallback } from "react";
import TextReveal from "./shared/TextReveal";
import {
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Check,
} from "lucide-react";

import { Compass, HeartHandshake, Handshake } from "lucide-react";
import Link from "next/link";
import { site } from "@/app/data/site-config";

const cards = [
  {
    id: 0,
    badge: "Expert Advice",
    title: "Quick, Accurate Financial Advice",
    description:
      "Market conditions and mortgage programs change frequently. As an experienced loan officer, I help you explore the many financing options available.",
    icon: Compass,
    gradient: "from-brand via-brand-2 to-brand-accent",
    backBg: "bg-brand-deep",
    backTitle: "Explore Your Options",
    features: [
      "Browse the loan programs available",
      "Use the decision-making tools and calculators",
      "Ask questions by phone or email anytime",
    ],
    darkText: false,
  },
  {
    id: 1,
    badge: "Your Family First",
    title: "The Right Choice For You",
    description:
      "Ensuring that you make the right choice for you and your family is my ultimate goal.",
    icon: HeartHandshake,
    gradient: "from-brand-2 via-brand to-brand-deep",
    backBg: "bg-brand-deep",
    backTitle: "Getting Started",
    features: [
      "Use the secure online application",
      "I'll call you to discuss the details of your loan",
      "Or set up an appointment using my online form",
    ],
    darkText: false,
  },
  {
    id: 2,
    badge: "Personalized Service",
    title: "Service That Exceeds Expectations",
    description:
      "I am committed to providing my customers with mortgage services that exceed their expectations.",
    icon: Handshake,
    gradient: "from-brand-accent via-brand-2 to-brand",
    backBg: "bg-brand-deep",
    backTitle: "Contact Me Anytime",
    features: [
      `Call ${site.phone.display}`,
      `Email ${site.email.display}`,
      "Send a message with the Message Me form",
    ],
    darkText: false,
  },
];

function getPositionStyle(diff: number): React.CSSProperties {
  if (diff === 0) {
    return {
      transform: "translateX(0) scale(1) rotateY(0deg)",
      zIndex: 10,
      opacity: 1,
      filter: "none",
    };
  } else if (diff === 1) {
    return {
      transform: "translateX(30px) scale(0.95) rotateY(-5deg)",
      zIndex: 9,
      opacity: 0.9,
      filter: "brightness(0.9)",
    };
  } else if (diff === 2) {
    return {
      transform: "translateX(60px) scale(0.9) rotateY(-10deg)",
      zIndex: 8,
      opacity: 0.7,
      filter: "brightness(0.8)",
    };
  } else if (diff === 3) {
    return {
      transform: "translateX(90px) scale(0.85) rotateY(-15deg)",
      zIndex: 7,
      opacity: 0.5,
      filter: "brightness(0.7)",
    };
  } else if (diff === -1) {
    return {
      transform: "translateX(-30px) scale(0.95) rotateY(5deg)",
      zIndex: 9,
      opacity: 0.9,
      filter: "brightness(0.9)",
    };
  } else if (diff === -2) {
    return {
      transform: "translateX(-60px) scale(0.9) rotateY(10deg)",
      zIndex: 8,
      opacity: 0.7,
      filter: "brightness(0.8)",
    };
  } else if (diff === -3) {
    return {
      transform: "translateX(-90px) scale(0.85) rotateY(15deg)",
      zIndex: 7,
      opacity: 0.5,
      filter: "brightness(0.7)",
    };
  } else {
    return { transform: "scale(0.8)", zIndex: 1, opacity: 0 };
  }
}

function Card({
  card,
  diff,
  flipped,
  onFlip,
  onPrev,
  onNext,
  isActive,
  isLast,
}: {
  card: (typeof cards)[0];
  diff: number;
  flipped: boolean;
  onFlip: () => void;
  onPrev: () => void;
  onNext: () => void;
  isActive: boolean;
  isLast: boolean;
}) {
  const posStyle = getPositionStyle(diff);
  const Icon = card.icon;

  return (
    <div
      className="absolute w-full h-full"
      style={{
        ...posStyle,
        transition: "all 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        perspective: "1500px",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <div
          className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${card.gradient} p-7 flex flex-col shadow-2xl`}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div
            className={`flex justify-between items-start mb-4 ${card.darkText ? "text-gray-800" : "text-white"}`}
          >
            <span
              className={`${card.darkText ? "bg-black/10" : "bg-white/20"} px-3 py-1 rounded-full text-sm font-medium`}
            >
              {card.badge}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFlip();
              }}
              className={`${card.darkText ? "bg-black/10" : "bg-white/20"} w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform`}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center">
            <div
              className="mb-6"
              style={{ animation: "floating 3s ease-in-out infinite" }}
            >
              <Icon
                className={`w-16 h-16 ${card.darkText ? "text-brand" : "text-white"}`}
              />
            </div>
            <h2
              className={`text-3xl font-bold mb-2 text-center ${card.darkText ? "text-gray-900" : "text-white"}`}
            >
              {card.title}
            </h2>
            <p
              className={`text-center text-sm leading-relaxed max-w-xs ${card.darkText ? "text-gray-600" : "text-white/80"}`}
            >
              {card.description}
            </p>
          </div>

          <div className="mt-4 flex justify-between">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isActive) onPrev();
              }}
              className={`${card.darkText ? "bg-black/10" : "bg-white/20"} px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium ${card.darkText ? "text-gray-700" : "text-white"} hover:scale-105 transition-transform`}
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            {isLast ? (
              <Link
                href="/about"
                onClick={(e) => e.stopPropagation()}
                className="bg-white text-brand px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium hover:scale-105 transition-transform"
              >
                About Majour<ChevronRight className="w-4 h-4" />
              </Link>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (isActive) onNext();
                }}
                className={`${card.darkText ? "bg-black/10 text-gray-700" : "bg-white/20 text-white"} px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium hover:scale-105 transition-transform`}
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div
          className={`absolute inset-0 rounded-3xl ${card.backBg} p-7 flex flex-col shadow-2xl text-white`}
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="flex justify-between items-start mb-4">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
              Details
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFlip();
              }}
              className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-6">{card.backTitle}</h2>
            <ul className="space-y-4">
              {card.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-brand-blush flex-shrink-0" />
                  <span className="text-white/90">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CardStack() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [swipeClass, setSwipeClass] = useState<Record<number, string>>({});

  const startXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const stackRef = useRef<HTMLDivElement>(null);

  const nextCard = useCallback(() => {
    if (current < cards.length - 1) {
      setSwipeClass((p) => ({ ...p, [current]: "swipe-left" }));
      setTimeout(() => {
        setCurrent((c) => c + 1);
        setSwipeClass({});
        setFlipped((f) => ({ ...f, [current]: false }));
      }, 400);
    }
  }, [current]);

  const prevCard = useCallback(() => {
    if (current > 0) {
      setSwipeClass((p) => ({ ...p, [current]: "swipe-right" }));
      setTimeout(() => {
        setCurrent((c) => c - 1);
        setSwipeClass({});
        setFlipped((f) => ({ ...f, [current]: false }));
      }, 400);
    }
  }, [current]);

  const flipCard = useCallback(() => {
    setFlipped((f) => ({ ...f, [current]: !f[current] }));
  }, [current]);

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") prevCard();
    else if (e.key === "ArrowRight") nextCard();
    else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      flipCard();
    }
  };

  const handleDragStart = (x: number) => {
    startXRef.current = x;
    isDraggingRef.current = true;
  };
  const handleDragEnd = (x: number) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const diff = x - startXRef.current;
    if (Math.abs(diff) > 50) diff > 0 ? prevCard() : nextCard();
  };

  return (
    <>
     
      <style>{`
        @keyframes floating {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="floating"] { animation: none !important; }
        }
      `}</style>

      <div className="relative overflow-hidden min-h-screen rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 flex flex-col items-center justify-center px-4 py-20 font-sans">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-20 h-72 w-72 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 animate-glow rounded-full bg-brand-blush/15 blur-3xl" />
        <div className="relative w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush sm:text-sm">
              My Commitment
            </p>
            <TextReveal
              as="h2"
              text="Every Client Deserves A Partner, Not Just A Lender."
              className="mb-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl"
            />
            <p className="text-white/75 text-sm sm:text-base">
              How I work with every client. Swipe, use the arrows, or flip a
              card for details.
            </p>

            <div className="flex justify-center mt-6 gap-3">
              {cards.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Show card ${i + 1}`}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === current ? "bg-white scale-125" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          <div
            ref={stackRef}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="My three client commitments. Use left and right arrow keys to browse, space to flip."
            onKeyDown={handleKey}
            className="relative mb-8 cursor-grab rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-brand active:cursor-grabbing"
            style={{ height: 500, perspective: 1500 }}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseUp={(e) => handleDragEnd(e.clientX)}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
          >
            {cards.map((card, i) => {
              const diff = i - current;
              return (
                <Card
                  key={card.id}
                  card={card}
                  diff={diff}
                  flipped={!!flipped[i]}
                  onFlip={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
                  onPrev={prevCard}
                  onNext={nextCard}
                  isActive={i === current}
                  isLast={i === cards.length - 1}
                />
              );
            })}
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <button
              onClick={prevCard}
              aria-label="Previous card"
              disabled={current === 0}
              className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white hover:text-brand hover:scale-105 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={flipCard}
              aria-label="Flip card"
              className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white hover:text-brand hover:scale-105 transition-all duration-300"
            >
              <RefreshCw className="w-6 h-6" />
            </button>
            <button
              onClick={nextCard}
              aria-label="Next card"
              disabled={current === cards.length - 1}
              className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white hover:text-brand hover:scale-105 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          
        </div>
      </div>
    </>
  );
}
