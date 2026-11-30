"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { instagram } from "@/content/site";

type Reel = (typeof instagram.reels)[number];

function InstaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ReelIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M3 8.5h18M8 3l3 5.5M13.5 3l3 5.5" />
      <path d="M10 12.2v4.6l4-2.3-4-2.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PlayGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Muted, looping, in-frame autoplay. Plays only while visible.
 * If the MP4 isn't present yet, it stays hidden and the cover image shows.
 */
function AutoVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      onCanPlay={() => setOk(true)}
      onError={() => setOk(false)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ok ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export function Instagram() {
  const [open, setOpen] = useState<Reel | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section
      id="watch"
      className="relative overflow-hidden bg-ivory py-16 text-espresso md:py-24 lg:py-28"
      aria-labelledby="watch-title"
    >

      <div className="gutter relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-[#b89a6e]/60" />
                <p className="regal text-[12px] !tracking-[0.36em] text-[#8f7046]">Watch · Learn · Reflect</p>
                <span className="hidden h-px w-24 bg-[#b89a6e]/60 sm:block" />
              </div>
            </Reveal>
            <Lines className="display text-[clamp(44px,5.4vw,92px)]" lines={["Conversations", <em key="w" className="gold-text">Worth Having.</em>]} />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[500px] font-serif text-[19px] leading-[1.55] text-espresso/75">
                Short reflections on mental health, relationships and personal growth — from Sonali&rsquo;s Instagram.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.25}>
            <a
              href={instagram.profile}
              target="_blank"
              rel="noopener"
              className="group flex items-center gap-3 rounded-full border border-espresso/30 px-6 py-3.5 font-serif text-[17px] transition-colors duration-500 hover:bg-espresso hover:text-ivory"
            >
              <InstaIcon className="h-5 w-5" />
              Follow on Instagram
              <ChevronRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="-mx-[var(--gutter)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
          {instagram.reels.map((reel, i) => (
            <Reveal key={reel.code} delay={i * 0.08} className="w-[72%] shrink-0 snap-center sm:w-[44%] lg:w-auto">
              <button
                onClick={() => setOpen(reel)}
                data-cursor="Play"
                aria-label={`Play reel: ${reel.title}`}
                className="group relative block aspect-[9/14] w-full overflow-hidden rounded-[20px] bg-espresso text-left text-ivory shadow-[0_26px_50px_-28px_rgba(80,45,35,.6)]"
              >
                <Image
                  src={reel.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 24vw, 70vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                />
                <AutoVideo src={reel.video} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1511] via-[#1e1511]/30 to-transparent" />
                <ReelIcon className="absolute right-4 top-4 h-7 w-7 text-ivory/90" />
                <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/80 bg-[#2a1d17]/70 transition-all duration-500 group-hover:scale-110 group-hover:bg-ivory group-hover:text-espresso">
                  <PlayGlyph className="ml-1 h-6 w-6" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                  <p className="regal flex items-center gap-2 text-[11px] !tracking-[0.2em] text-champagne">
                    {reel.category} <span className="h-px w-4 bg-champagne/70" />
                  </p>
                  <h3 className="display mt-3 text-[clamp(22px,1.9vw,30px)] !leading-[1.1]">{reel.title}</h3>
                  <span className="mt-4 flex items-center gap-2.5 font-serif text-[15px] text-ivory/85">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/70">
                      <PlayGlyph className="ml-0.5 h-3.5 w-3.5" />
                    </span>
                    Watch reel
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-3">
            <div className="flex items-center gap-5">
              <span className="h-px w-20 bg-[#b89a6e]/60 sm:w-40" />
              <span className="regal text-[13px] !tracking-[0.4em] text-espresso/70">Stay Connected</span>
              <span className="h-px w-20 bg-[#b89a6e]/60 sm:w-40" />
            </div>
            <svg viewBox="0 0 40 24" className="h-6 w-10 text-[#b89a6e]" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
              <path d="M20 22c-4-4-4-12 0-18 4 6 4 14 0 18Z M20 22c-6-1-11-6-12-12 6 1 10 6 12 12Z M20 22c6-1 11-6 12-12-6 1-10 6-12 12Z M20 22C13 22 6 19 3 15c6-1 12 2 17 7Z M20 22c7 0 14-3 17-7-6-1-12 2-17 7Z" />
            </svg>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <motion.div
              className="relative h-[min(86vh,760px)] w-[min(92vw,420px)] overflow-hidden rounded-[20px] bg-white shadow-2xl"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.instagram.com/reel/${open.code}/embed/`}
                title={open.title}
                allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
                className="h-full w-full border-0"
              />
            </motion.div>
            <button onClick={() => setOpen(null)} className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-espresso" aria-label="Close">
              <X className="h-5 w-5 stroke-[1.4]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
