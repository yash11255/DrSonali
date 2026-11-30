"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

const NAME = "SONALI BHARTWAL";

/**
 * Cinematic GSAP preloader:
 * hairline draws → monogram sharpens inside a drawing ring → name letters cascade →
 * counter & progress run → monogram lifts, gold seam opens, curtains part.
 */
export function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const counter = { v: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          document.documentElement.style.overflow = "";
          onDone();
        },
      });

      if (reduce) {
        tl.call(onReveal).to(root.current, { autoAlpha: 0, duration: 0.4, delay: 0.3 });
        return;
      }

      gsap.set(q(".pl-ring"), { strokeDasharray: 302, strokeDashoffset: 302 });

      tl.to(q(".pl-ring"), { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.2)
        .fromTo(
          q(".pl-mono span"),
          { yPercent: 110, filter: "blur(8px)", opacity: 0 },
          { yPercent: 0, filter: "blur(0px)", opacity: 1, duration: 1.2, stagger: 0.12 },
          "<0.2",
        )
        .fromTo(
          q(".pl-char"),
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.035 },
          "-=0.9",
        )
        .fromTo(q(".pl-name"), { letterSpacing: "0.2em" }, { letterSpacing: "0.48em", duration: 1.8, ease: "power2.out" }, "<")
        .fromTo(q(".pl-sub"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.8 }, "-=1.2")
        .to(counter, {
          v: 100,
          duration: 2.2,
          ease: "power2.inOut",
          onUpdate: () => {
            const el = q(".pl-count")[0];
            if (el) el.textContent = String(Math.round(counter.v)).padStart(3, "0");
          },
        }, 0.4)
        .fromTo(q(".pl-bar"), { scaleX: 0 }, { scaleX: 1, duration: 2.2, ease: "power2.inOut" }, 0.4)
        // Exit
        .to(q(".pl-content"), { y: -30, opacity: 0, duration: 0.7, ease: "power3.in" }, "+=0.15")
        .to(q(".pl-meta"), { opacity: 0, duration: 0.4 }, "<")
        .fromTo(q(".pl-seam"), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "expo.inOut" }, "-=0.2")
        .call(onReveal)
        .to(q(".pl-top"), { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, "+=0.05")
        .to(q(".pl-bottom"), { yPercent: 100, duration: 1.2, ease: "expo.inOut" }, "<")
        .to(q(".pl-seam"), { opacity: 0, duration: 0.4 }, "<0.3")
        .set(root.current, { display: "none" });
    }, root);

    const fallback = setTimeout(onDone, 7000);
    return () => {
      clearTimeout(fallback);
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, [onDone, onReveal]);

  return (
    <div ref={root} className="fixed inset-0 z-[100] text-ivory" aria-hidden>
      <div className="pl-top absolute inset-x-0 top-0 h-1/2 bg-espresso" />
      <div className="pl-bottom absolute inset-x-0 bottom-0 h-1/2 bg-espresso" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,169,126,.10),transparent_60%)]" />

      {/* Opening seam */}
      <span className="pl-seam absolute inset-x-0 top-1/2 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-champagne to-transparent" />

      <div className="pl-content absolute inset-0 flex flex-col items-center justify-center">

        <div className="relative flex h-36 w-36 items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(245,241,234,.08)" strokeWidth="0.5" />
            <circle className="pl-ring" cx="50" cy="50" r="48" fill="none" stroke="#c8a97e" strokeWidth="0.6" />
          </svg>
          <div className="pl-mono regal flex overflow-hidden text-[40px] !tracking-[0.06em]">
            <span className="gold-text inline-block">S</span>
            <span className="gold-text inline-block">B</span>
          </div>
        </div>

        <p className="pl-name regal mt-10 flex overflow-hidden text-[13px]">
          {NAME.split("").map((c, i) => (
            <span key={i} className="pl-char inline-block">
              {c === " " ? " " : c}
            </span>
          ))}
        </p>
        <p className="pl-sub eyebrow mt-4 !text-[9px] text-ivory/45">Psychology &amp; Wellbeing · Gurugram</p>
      </div>

      <div className="pl-meta gutter absolute inset-x-0 bottom-10 flex items-end justify-between gap-8">
        <span className="eyebrow !text-[9px] text-ivory/35">A Private Approach to Wellbeing</span>
        <div className="flex flex-1 items-center gap-5 sm:max-w-[320px]">
          <span className="relative h-px flex-1 bg-ivory/10">
            <span className="pl-bar absolute inset-0 origin-left scale-x-0 bg-champagne" />
          </span>
          <span className="pl-count regal text-[12px] text-ivory/60 [font-variant-numeric:tabular-nums]">000</span>
        </div>
      </div>
    </div>
  );
}
