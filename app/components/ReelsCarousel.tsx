"use client";

import { useRef, useState } from "react";
import data from "@/app/data/Reel.json";

type Reel = {
  id: number;
  title: string;
  mp4: string; // works for both .mp4 and .mov
};

const reels = data.reels as Reel[];

export default function ReelsCarousel() {
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [activeId, setActiveId] = useState<number | null>(null); // show controls after first play
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 260) + 20;
    track.scrollBy({ left: dir * step * 2, behavior: "smooth" });
  };

  const play = (id: number) => {
    // stop every other reel first
    Object.entries(videoRefs.current).forEach(([key, el]) => {
      if (el && Number(key) !== id) el.pause();
    });
    setActiveId(id);
    videoRefs.current[id]?.play().catch(() => {});
  };

  return (
    <section
      aria-labelledby="reels-title"
      className="overflow-hidden bg-[#0B3A6E] py-14 my-4 rounded-xl text-white md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="reels-title"
              className="mb-3 text-4xl font-extrabold leading-[1.03] tracking-tight md:text-6xl"
            >
              {data.section.title}
            </h2>
            <p className="max-w-[44ch] text-lg leading-relaxed text-[#c3d6ee]">
              {data.section.text}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reels"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-[#0B3A6E] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#ffb54a]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reels"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#ffb54a] bg-[#ffb54a] text-[#072a52] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll track */}
      <div
        ref={trackRef}
        className="flex snap-x m-5 snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-6 [scrollbar-width:none] sm:px-10 md:[padding-inline:max(2.5rem,calc((100vw-72rem)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((reel) => {
          const isPlaying = playingId === reel.id;

          return (
            <article
              key={reel.id}
              data-card
              className="w-[70vw] max-w-[260px] shrink-0 snap-start sm:w-[260px]"
            >
              <div className="relative aspect-[9/16] overflow-hidden rounded-[26px] bg-black shadow-[0_0_0_5px_#072a52,0_18px_40px_rgba(0,0,0,0.3)]">
                {/* The video itself is the thumbnail: first frame is shown before play */}
                <video
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  className="absolute inset-0 h-full w-full object-cover "
                  controls={activeId === reel.id}
                  playsInline
                  loop
                  preload="metadata"
                  onPlay={() => setPlayingId(reel.id)}
                  onPause={() =>
                    setPlayingId((current) => (current === reel.id ? null : current))
                  }
                >
                  {/* type="video/mp4" lets browsers play .mov files that contain H.264 */}
                  <source src={`${reel.mp4}#t=0.1`} type="video/mp4" />
                </video>

                {!isPlaying && activeId !== reel.id && (
                  <button
                    type="button"
                    onClick={() => play(reel.id)}
                    aria-label={`Play ${reel.title}`}
                    className="group absolute inset-0 grid h-full w-full place-items-center bg-black/10 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[6px] focus-visible:outline-[#ffb54a]"
                  >
                    <span className="grid aspect-square w-16 place-items-center rounded-full bg-[#ffb54a] transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-[6%] w-[36%] fill-[#072a52]">
                        <path d="M5 3l16 9-16 9z" />
                      </svg>
                    </span>
                  </button>
                )}
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{reel.title}</h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}