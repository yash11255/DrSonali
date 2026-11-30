"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

/**
 * Declarative GSAP scroll effects, driven by data attributes:
 *  data-gsap="parallax" data-speed="-10"  → scrubbed vertical drift (yPercent)
 *  data-gsap="scale"                       → frame grows from inset to full as it enters
 *  data-gsap="stagger"                     → direct children rise in sequence
 *  data-gsap="zoom"                        → inner image settles from 1.25 → 1 while scrolling
 */
export function ScrollFX({ ready }: { ready: boolean }) {
  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
          const speed = Number(el.dataset.speed ?? -8);
          gsap.fromTo(
            el,
            { yPercent: -speed / 2 },
            {
              yPercent: speed / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });

      // Image parallax inside its frame (all viewports — cheap, transform-only)
      gsap.utils.toArray<HTMLElement>('[data-gsap="inner"]').forEach((el) => {
        const s = Math.min(Number(el.dataset.speed ?? 4), 5) * 0.7;
        gsap.fromTo(
          el,
          { yPercent: -s, scale: 1.12 },
          { yPercent: s, scale: 1.12, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      // Hero: portrait drifts & deepens, copy lifts away
      const hero = document.querySelector<HTMLElement>("#home");
      if (hero) {
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to('[data-gsap="hero-img"]', { yPercent: 10, scale: 1.06, ease: "none", scrollTrigger: st });
        gsap.to('[data-gsap="hero-copy"]', { yPercent: 18, autoAlpha: 0, ease: "none", scrollTrigger: { ...st, end: "70% top" } });
        gsap.to('[data-gsap="hero-bar"]', { y: 40, autoAlpha: 0, ease: "none", scrollTrigger: { ...st, end: "45% top" } });
      }

      gsap.utils.toArray<HTMLElement>('[data-gsap="scale"]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 6% 8% 6% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 20%", scrub: 0.8 },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap="zoom"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.25 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap="stagger"]').forEach((group) => {
        gsap.from(group.children, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });
    });

    let raf = 0;
    const refresh = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = setTimeout(refresh, 600);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", refresh);
      ctx.revert();
      mm.revert();
    };
  }, [ready]);

  return null;
}
