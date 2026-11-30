"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/content/site";

const quote =
  "Mental wellbeing is not a luxury, but a foundation for a meaningful, balanced and fulfilling life.";

/** Deep olive manifesto. Words illuminate as the reader scrolls (GSAP scrub). */
export function Philosophy() {
  const section = useRef<HTMLElement>(null);
  const plant = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      if (reduce) {
        gsap.set(words, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top 65%", end: "center 40%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        plant.current,
        { yPercent: 10, rotate: -2 },
        {
          yPercent: -10,
          rotate: 2,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      className="grain relative overflow-hidden bg-olive py-20 text-ivory md:py-28 lg:py-32"
      aria-label="Philosophy"
    >
      {/* Botanical — shadowed, low-key */}
      <div
        ref={plant}
        aria-hidden
        className="pointer-events-none absolute -right-[18%] top-[6%] h-[70%] w-[70%] opacity-[0.22] mix-blend-luminosity sm:-right-[8%] md:w-[46%] lg:-right-[2%] lg:h-[88%] lg:w-[34%]"
      >
        <Image
          src={images.philosophy.src}
          alt=""
          fill
          sizes="40vw"
          className="object-cover object-[70%_20%] [filter:grayscale(1)_contrast(1.3)_brightness(.9)]"
          style={{ maskImage: "radial-gradient(ellipse at 60% 40%, #000 30%, transparent 72%)" }}
        />
      </div>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(0,0,0,.28),transparent_60%)]" />

      <div className="gutter relative">
        <Reveal>
          <div className="mb-10 flex items-center gap-5 lg:mb-12">
            <span className="eyebrow text-champagne/70">03</span>
            <span className="h-px w-10 bg-ivory/25" />
            <span className="eyebrow text-ivory/70">Philosophy</span>
          </div>
        </Reveal>

        <blockquote className="max-w-[1180px]">
          <p className="display text-[clamp(34px,5.3vw,88px)] !leading-[1.06]">
            <span className="serif-italic mr-3 text-champagne" aria-hidden>
              &ldquo;
            </span>
            {quote.split(" ").map((w, i) => (
              <span key={i} data-word className="inline-block opacity-[.16] [&:not(:last-child)]:mr-[0.24em]">
                {w === "luxury," || w === "foundation" ? <em>{w}</em> : w}
              </span>
            ))}
            <span className="serif-italic text-champagne" aria-hidden>
              &rdquo;
            </span>
          </p>
          <footer className="mt-14 flex items-center gap-6 lg:mt-20">
            <span className="h-px w-16 bg-champagne/50" />
            <cite className="eyebrow not-italic text-champagne">Dr. Sonali Bhartwal</cite>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
