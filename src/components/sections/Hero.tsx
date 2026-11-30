"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Brain, ClipboardList, Flame, Flower2, HeartPulse, Sun, UsersRound } from "lucide-react";
import { Lines } from "@/components/motion/Reveal";
import { useExperience } from "@/components/providers/Experience";
import { images } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  { icon: HeartPulse, label: "Anxiety & Stress" },
  { icon: Sun, label: "Depression" },
  { icon: UsersRound, label: "Relationships" },
  { icon: Brain, label: "OCD" },
  { icon: Flame, label: "Burnout" },
  { icon: ClipboardList, label: "Assessments" },
  { icon: Flower2, label: "Workshops" },
];

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

export function Hero() {
  const { ready, openEnquiry, scrollTo } = useExperience();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-espresso text-ivory lg:h-[100svh] lg:min-h-[820px]"
      aria-label="Introduction"
    >
      {/* Warm ambient light */}
      <div aria-hidden className="absolute inset-0 bg-espresso" />

      {/* Portrait — right side, blended into the room */}
      <div
        className="relative h-[62svh] min-h-[420px] overflow-hidden will-change-transform lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[64%]"
        data-gsap="hero-img"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.18 }}
          animate={ready ? { scale: 1 } : {}}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover object-[50%_18%] [filter:sepia(.1)_saturate(.9)]"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/40 lg:bg-[linear-gradient(90deg,#1a1512_0%,rgba(26,21,18,.85)_18%,rgba(26,21,18,.35)_42%,transparent_65%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-espresso/80 to-transparent lg:block" />
      </div>

      {/* Gold arc */}
      <motion.svg
        aria-hidden
        viewBox="0 0 600 600"
        className="pointer-events-none absolute right-[10%] top-[16%] hidden h-[66%] lg:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e2c493" stopOpacity="0.9" />
            <stop offset="0.6" stopColor="#c8a97e" stopOpacity="0.5" />
            <stop offset="1" stopColor="#c8a97e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 300 10 A 290 290 0 0 0 30 420"
          fill="none"
          stroke="url(#arc)"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          animate={ready ? { pathLength: 1 } : {}}
          transition={{ duration: 2.2, ease, delay: 0.5 }}
        />
      </motion.svg>

      {/* Copy */}
      <div
        data-gsap="hero-copy"
        className="gutter relative -mt-24 pb-10 lg:mt-0 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-44 lg:pt-28"
      >
        {ready ? (
          <Lines
            as="h1"
            animateOnMount
            delay={0.25}
            className="display text-[clamp(46px,5.2vw,92px)]"
            lines={[
              "Understanding",
              "the Mind.",
              <em key="r" className="gold-text">Rediscovering</em>,
              <em key="s" className="gold-text">the Self.</em>,
            ]}
          />
        ) : (
          <h1 className="display invisible text-[clamp(46px,5.2vw,92px)]">Understanding the Mind. Rediscovering the Self.</h1>
        )}

        <motion.div initial={{ opacity: 0, y: 16 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, ease, delay: 0.75 }}>
          <span className="my-6 block h-px w-16 bg-champagne lg:my-7" aria-hidden />
          <p className="max-w-[440px] font-serif text-[18px] leading-[1.55] text-ivory/75">
            A considered approach to psychological wellbeing, emotional understanding and personal growth.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openEnquiry()}
              className="group flex items-center gap-3 rounded-full bg-[linear-gradient(135deg,#e6c999,#c8a97e_45%,#a8875a)] px-7 py-4 font-serif text-[17px] text-espresso shadow-[0_10px_30px_-10px_rgba(200,169,126,.6)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(200,169,126,.8)]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Book on WhatsApp
              <ArrowRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("#approach")}
              className="group flex items-center gap-3 rounded-full border border-ivory/35 px-7 py-4 font-serif text-[17px] transition-colors duration-500 hover:border-champagne hover:text-champagne"
            >
              Explore the Practice
              <ArrowDown className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating services bar */}
      <div data-gsap="hero-bar" className="relative px-3 pb-6 sm:px-[var(--gutter)] lg:absolute lg:inset-x-0 lg:bottom-8 lg:pb-0 lg:pr-[112px]"
      >
        <motion.ul
          initial={{ opacity: 0, y: 40 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease, delay: 0.9 }}
          className="flex snap-x overflow-x-auto rounded-[28px] bg-ivory px-2 py-3 text-espresso shadow-[0_20px_60px_-20px_rgba(0,0,0,.6)] [scrollbar-width:none] lg:justify-between lg:overflow-visible lg:rounded-full lg:px-6 lg:py-4"
        >
          {services.map((s, i) => (
            <li key={s.label} className="flex shrink-0 snap-start items-center">
              {i > 0 && <span className="mr-1 hidden h-10 w-px bg-espresso/12 lg:block" aria-hidden />}
              <button
                onClick={() => openEnquiry(s.label)}
                className="group flex min-w-[104px] flex-col items-center gap-2 rounded-2xl px-4 py-2 transition-colors duration-500 hover:bg-ivory-deep lg:min-w-0 lg:px-6"
              >
                <s.icon className="h-6 w-6 stroke-[1.1] text-[#a8875a] transition-transform duration-500 group-hover:-translate-y-0.5" />
                <span className="whitespace-nowrap font-serif text-[16px] lg:text-[17px]">{s.label}</span>
              </button>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden className="absolute right-6 top-1/2 hidden h-32 w-px -translate-y-1/2 bg-ivory/20 lg:block">
        <motion.span
          className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-ivory"
          animate={{ top: ["10%", "80%", "10%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
}
