"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { reachOut, site } from "@/content/site";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

/** Fine botanical line-work for the card corners. */
function Sprig({ className = "", variant = 0 }: { className?: string; variant?: number }) {
  return (
    <svg viewBox="0 0 80 140" className={className} fill="none" stroke="currentColor" strokeWidth=".9" aria-hidden>
      <path d="M58 138 C 52 100, 46 60, 30 6" />
      {(variant === 2 ? [24, 52, 80, 108] : [20, 40, 60, 80, 100]).map((y, k) =>
        variant === 2 ? (
          <g key={y}>
            <path d={`M${44 - k * 3} ${y + 8} c -12 -4 -18 -14 -14 -24 c 10 2 16 12 14 24Z`} />
            <circle cx={30 - k * 3} cy={y - 14} r="1.4" />
          </g>
        ) : (
          <g key={y}>
            <path d={`M${50 - k * 4} ${y + 10} q -18 -6 -22 -20 q 18 4 22 20Z`} />
            <path d={`M${52 - k * 4} ${y + 6} q 14 -10 26 -8 q -10 10 -26 8Z`} />
          </g>
        ),
      )}
    </svg>
  );
}

const wa = (text: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export function ReachOut() {
  return (
    <section
      id="reach-out"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f6eee3_0%,#f3e8da_60%,#f5eee5_100%)] pb-14 text-espresso md:pb-20 lg:pb-20"
      aria-labelledby="reach-out-title"
    >
      {/* Intro + photo */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block">
          <div className="absolute inset-0 overflow-hidden rounded-bl-[45%_35%]">
            <Image
              src="/images/approach-detail.jpg"
              alt="A quiet chair in soft natural light"
              fill
              sizes="52vw"
              className="object-cover object-[30%_55%] [filter:sepia(.3)_saturate(.8)_brightness(1.06)]"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#f6eee3_0%,rgba(246,238,227,.55)_22%,transparent_50%)]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#f3e8da] to-transparent" />
        </div>

        <div className="gutter relative pt-14 md:pt-20 lg:min-h-[500px] lg:pt-20">
          <div className="max-w-[600px]">
            <Reveal>
              <div className="mb-6 flex items-center gap-5">
                <span className="h-px w-14 bg-[#b89a6e]" />
                <p className="regal text-[12px] !tracking-[0.32em] text-espresso/80">You Don&rsquo;t Have to Manage It All</p>
              </div>
            </Reveal>
            <Lines
              as="h2"
              className="display text-[clamp(34px,3.8vw,60px)] !leading-[1.06]"
              lines={["Sometimes life throws you", <em key="e" className="text-[#9a7037]">something you never could have prepared for.</em>]}
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[500px] font-serif text-[18px] leading-[1.55] text-espresso/85">{reachOut.intro}</p>
              <a
                href={wa(reachOut.closingMessage)}
                target="_blank"
                rel="noopener"
                className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#1f2a1f] px-7 py-3.5 font-serif text-[17px] text-ivory shadow-[0_12px_28px_-14px_rgba(31,42,31,.8)] transition-transform duration-500 hover:-translate-y-0.5"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>

          {/* Mobile photo */}
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[24px] lg:hidden">
            <Image src="/images/approach-detail.jpg" alt="" fill sizes="100vw" className="object-cover [filter:sepia(.25)_saturate(.85)]" />
          </div>
        </div>
      </div>

      {/* Three moments */}
      <div className="gutter relative mt-10 grid gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
        {reachOut.moments.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.1} className="h-full">
            <a
              href={wa(m.message)}
              target="_blank"
              rel="noopener"
              className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/70 bg-[#fbf6ee]/90 p-6 shadow-[0_20px_45px_-28px_rgba(110,80,50,.45)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_55px_-28px_rgba(110,80,50,.6)] lg:p-7"
            >
              <Sprig variant={i} className="pointer-events-none absolute -right-2 top-4 h-36 w-20 text-[#c2a77c]/70" />
              <div className="flex items-center gap-4">
                <span className="regal text-[14px] text-espresso/80">0{i + 1}</span>
                <span className="h-px w-12 bg-[#c2a77c]" />
              </div>
              <h3 className="display mt-5 max-w-[86%] text-[clamp(22px,1.8vw,28px)] !leading-[1.15]">{m.title}</h3>
              <div className="mt-3 hidden space-y-2.5 font-serif text-[16px] leading-[1.55] text-espresso/75 sm:block">
                {m.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <span className="mt-auto flex items-center justify-end gap-4 pt-5 font-serif text-[16px] sm:justify-start">
                <span className="hidden sm:inline sm:order-2">{m.cta}</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f2a1f] text-ivory transition-transform duration-500 group-hover:translate-x-1 sm:order-1">
                  <ArrowRight className="h-4 w-4 stroke-[1.5]" />
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Closing banner */}
      <div className="gutter relative mt-6 lg:mt-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] bg-[#1c211a] text-ivory shadow-[0_30px_60px_-30px_rgba(20,25,18,.8)]">
            <div className="absolute inset-y-0 right-0 w-full sm:w-[58%]">
              <Image src="/images/reach-lotus.jpg" alt="" fill sizes="60vw" className="object-cover object-[55%_45%] [filter:sepia(.35)_saturate(.75)_brightness(.85)]" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#1c211a_0%,rgba(28,33,26,.7)_35%,rgba(28,33,26,.1)_75%)]" />
            </div>
            <svg aria-hidden viewBox="0 0 800 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-champagne/50">
              <path d="M150 200 C 360 180, 480 60, 800 20" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <div className="relative px-7 py-9 sm:px-12 sm:py-11">
              <p className="regal text-[clamp(13px,1.2vw,17px)] !tracking-[0.32em] text-ivory/90">Together, we can work through</p>
              <p className="display mt-3 text-[clamp(34px,3.8vw,60px)] !leading-[1.05]">
                <em className="gold-text">what&rsquo;s keeping you stuck.</em>
              </p>
              <a
                href={wa(reachOut.closingMessage)}
                target="_blank"
                rel="noopener"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-3.5 font-serif text-[17px] text-espresso transition-colors duration-500 hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Message Sonali on WhatsApp
                <ArrowRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
