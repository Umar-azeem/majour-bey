"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

/**
 * Word-by-word rising text reveal. Plays on load when `immediate`,
 * otherwise the first time the heading scrolls into view.
 * Each word stays as real text in the DOM, so it remains readable by
 * search engines and screen readers.
 */
export default function TextReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 70,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el || typeof window.IntersectionObserver === "undefined") {
      setPlay(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
        >
          <span
            data-reveal
            className={`inline-block ${play ? "animate-word-up" : "opacity-0 translate-y-full"}`}
            style={{ animationDelay: `${delay + i * stagger}ms` }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
