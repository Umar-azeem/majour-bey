"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/app/data/site-config";


export default function Portrait({
  className = "",
  rounded = "rounded-3xl",
  priority = false,
}: {
  className?: string;
  rounded?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 30, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      x: (0.5 - py) * 14,
      y: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const reset = () => setTilt({ x: 0, y: 0, gx: 50, gy: 30, active: false });

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`group relative [perspective:1100px] ${rounded} ${className}`}
    >
      {/* 3D stage */}
      <div
        className="absolute inset-0 transition-transform duration-500 ease-out [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transitionDuration: tilt.active ? "150ms" : "700ms",
        }}
      >
        {/* spinning gradient border */}
        <div className={`absolute inset-0 overflow-hidden p-[3px] ${rounded}`}>
          <div
            aria-hidden="true"
            className="absolute -inset-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,#470000,#8a2a1e,#e9cfc6,#500f01,#470000)] [animation-duration:10s]"
          />

          {/* photo plate */}
          <div className={`relative h-full w-full overflow-hidden bg-brand ${rounded}`}>
            <Image
              src="/img/dp.png"
              alt="Portrait of Eric P."
              fill
              sizes="(min-width: 1024px) 450px, 90vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />

            {/* brand tint at the bottom */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-brand/10 to-transparent"
            />

            {/* drifting line pattern */}
            <svg
              aria-hidden="true"
              className="absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] animate-float-slow opacity-[0.09] mix-blend-overlay"
            >
              <defs>
                <pattern
                  id="portrait-lines"
                  width="28"
                  height="28"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(35)"
                >
                  <line x1="0" y1="0" x2="0" y2="28" stroke="white" strokeWidth="1.2" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#portrait-lines)" />
            </svg>

            {/* pulsing glow orbs */}
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-56 w-56 animate-glow rounded-full bg-brand-accent/40 mix-blend-screen blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-10 h-56 w-56 animate-glow rounded-full bg-brand-blush/25 mix-blend-screen blur-3xl [animation-delay:2s]"
            />

            {/* pointer glare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28), transparent 55%)`,
              }}
            />

            {/* shine sweep */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-1000 group-hover:left-[150%]"
            />
          </div>
        </div>

        {/* floating 3D accents (sit in front of the photo) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-10 [transform:translateZ(70px)]"
        >
          <div className="h-14 w-14 animate-float rounded-2xl border border-white/40 bg-white/10 shadow-xl backdrop-blur-md" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-5 bottom-1/3 [transform:translateZ(50px)]"
        >
          <div className="h-9 w-9 animate-float rounded-full bg-gradient-to-br from-brand-blush to-brand-accent shadow-lg [animation-delay:1.2s] [animation-duration:8s]" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-8 right-10 [transform:translateZ(40px)]"
        >
          <div className="h-3 w-3 animate-float rounded-full bg-white shadow-[0_0_14px_4px_rgba(233,207,198,0.9)] [animation-delay:2.4s]" />
        </div>
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-3 border border-white/20 [transform:translateZ(-40px)] ${rounded}`}
        />
      </div>
    </div>
  );
}