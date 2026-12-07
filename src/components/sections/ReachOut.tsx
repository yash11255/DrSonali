"use client";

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

const wa = (text: string) => `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/**
 * "You don't have to manage it all" — the practice's own words, placed right after the hero.
 * Every block leads straight to WhatsApp with a message that matches what the visitor just read.
 */
export function ReachOut() {
  return (
    <section id="reach-out" className="relative overflow-hidden bg-ivory py-16 text-espresso md:py-24 lg:py-28" aria-labelledby="reach-out-title">
      <div className="gutter relative">
        {/* Opening statement */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-10 bg-champagne" />
                <p className="regal text-[12px] !tracking-[0.36em] text-[#8f7046]">You Don&rsquo;t Have to Manage It All</p>
              </div>
            </Reveal>
            <Lines
              as="h2"
              className="display text-[clamp(36px,4.4vw,72px)] !leading-[1.06]"
              lines={["Sometimes life throws you", <em key="e" className="gold-text">something you never could</em>, <em key="f" className="gold-text">have prepared for.</em>]}
            />
          </div>
          <Reveal delay={0.2} className="lg:col-span-4">
            <p className="border-l border-champagne pl-6 font-serif text-[19px] leading-[1.6] text-espresso/80">{reachOut.intro}</p>
          </Reveal>
        </div>

        {/* Three moments */}
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
          {reachOut.moments.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.1} className="h-full">
              <a
                href={wa(m.message)}
                target="_blank"
                rel="noopener"
                className="group flex h-full flex-col rounded-[20px] border border-espresso/10 bg-ivory-deep p-7 transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-1 hover:bg-[#e6ddcf] hover:shadow-[0_24px_50px_-30px_rgba(60,40,30,.55)] lg:p-9"
              >
                <span className="regal text-[13px] text-[#a8875a]">0{i + 1}</span>
                <h3 className="display mt-5 text-[clamp(26px,2.2vw,34px)] !leading-[1.12]">{m.title}</h3>
                <div className="mt-5 space-y-4 font-serif text-[18px] leading-[1.6] text-espresso/75">
                  {m.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <span className="mt-auto flex items-center gap-3 pt-8 font-serif text-[17px] text-espresso">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-500 group-hover:scale-110">
                    <WhatsAppIcon className="h-5 w-5" />
                  </span>
                  {m.cta}
                  <ArrowRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Closing line + primary CTA */}
        <Reveal>
          <div className="mt-14 flex flex-col items-start justify-between gap-8 rounded-[24px] bg-espresso px-7 py-10 text-ivory md:flex-row md:items-center lg:mt-16 lg:px-14 lg:py-14">
            <p className="display max-w-[640px] text-[clamp(30px,3.2vw,50px)] !leading-[1.1]">
              Together, we can work through <em className="gold-text">what&rsquo;s keeping you stuck.</em>
            </p>
            <a
              href={wa(reachOut.closingMessage)}
              target="_blank"
              rel="noopener"
              className="group flex shrink-0 items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-serif text-[18px] text-white shadow-[0_12px_30px_-10px_rgba(37,211,102,.6)] transition-transform duration-500 hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Message Sonali on WhatsApp
              <ArrowRight className="h-4 w-4 stroke-[1.4] transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
