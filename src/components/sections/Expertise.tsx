"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { useExperience } from "@/components/providers/Experience";
import { expertise } from "@/content/site";

type Item = (typeof expertise)[number];

/** Warm editorial bento: one feature, four tiles, one banner. */
export function Expertise() {
  const { openEnquiry } = useExperience();
  const [feature, ...rest] = expertise;
  const tiles = rest.slice(0, 4);
  const banner = rest[4];

  return (
    <section id="expertise" className="relative overflow-hidden bg-ivory-deep py-16 md:py-24 lg:py-28" aria-labelledby="expertise-title">

      <div className="gutter relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Lines
              className="display text-[clamp(40px,4.8vw,80px)] text-espresso"
              lines={["A Considered Range", <span key="p">of Psychological <em className="gold-text">Care.</em></span>]}
            />
            <Reveal delay={0.2}>
              <p className="regal mt-6 text-[12px] !tracking-[0.42em] text-taupe">Understand · Heal · Thrive</p>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="lg:col-span-4 lg:col-start-9">
            <p className="border-l border-champagne/60 pl-6 font-serif text-[18px] leading-[1.6] text-espresso/75">
              Evidence-based care grounded in Cognitive Behaviour Therapy, shaped around each person. Tap any area to begin a
              conversation.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 hidden gap-4 md:grid md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:grid-rows-[300px_300px_260px] lg:gap-5">
          <Reveal className="relative aspect-[4/5] md:col-span-2 lg:col-span-6 lg:row-span-2 lg:aspect-auto">
            <Card item={feature} i={0} big onClick={() => openEnquiry(feature.title)} />
          </Reveal>
          {tiles.map((t, k) => (
            <Reveal key={t.title} delay={0.08 * (k + 1)} className="relative aspect-[4/5] lg:col-span-3 lg:aspect-auto">
              <div className="absolute inset-0">
                <Card item={t} i={k + 1} onClick={() => openEnquiry(t.title)} />
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.1} className="relative aspect-[16/7] md:col-span-2 lg:col-span-12 lg:aspect-auto">
            <Banner item={banner} onClick={() => openEnquiry(banner.title)} />
          </Reveal>
        </div>

        <div className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-3 [scrollbar-width:none] md:hidden">
          {expertise.map((item, i) => (
            <div key={item.title} className="relative aspect-[3/4] w-[78%] shrink-0 snap-center">
              <Card item={item} i={i} big={i === 0} onClick={() => openEnquiry(item.title)} />
            </div>
          ))}
        </div>
        <p className="regal mt-4 text-[10px] text-taupe md:hidden">Swipe to explore →</p>
      </div>
    </section>
  );
}

function Counter({ i }: { i: number }) {
  return (
    <div className="flex items-center gap-3 font-serif text-[15px] text-ivory/85">
      <span>
        0{i + 1} <span className="text-champagne">/ 06</span>
      </span>
      <span className="h-px w-14 bg-champagne/60" />
    </div>
  );
}

function ArrowDot() {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/80 text-champagne transition-all duration-500 group-hover:bg-champagne group-hover:text-espresso">
      <ArrowRight className="h-4 w-4 stroke-[1.3] transition-transform duration-500 group-hover:translate-x-0.5" />
    </span>
  );
}

function Card({ item, i, big, onClick }: { item: Item; i: number; big?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      data-cursor="Book"
      aria-label={`${item.title} — book on WhatsApp`}
      className="group absolute inset-0 overflow-hidden rounded-[18px] bg-espresso text-left text-ivory shadow-[0_18px_40px_-24px_rgba(60,40,30,.55)]"
    >
      <Image
        src={item.image}
        alt=""
        fill
        sizes={big ? "(min-width: 1024px) 46vw, 90vw" : "(min-width: 1024px) 23vw, 80vw"}
        className="object-cover [filter:sepia(.22)_saturate(.8)_brightness(.95)] transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a1d17]/90 via-[#2a1d17]/25 to-[#2a1d17]/10" />
      <div className={`absolute inset-0 flex flex-col justify-between ${big ? "p-8 lg:p-10" : "p-6"}`}>
        <Counter i={i} />
        <div className={big ? "" : "flex items-end justify-between gap-4"}>
          <div>
            <h3 className={`display ${big ? "text-[clamp(38px,4vw,64px)]" : "text-[clamp(24px,1.9vw,30px)]"} !leading-[1.04]`}>{item.title}</h3>
            {big && <p className="mt-3 font-serif text-[19px] text-ivory/85">{item.tagline}</p>}
          </div>
          <div className={big ? "mt-6" : "shrink-0"}>
            <ArrowDot />
          </div>
        </div>
      </div>
    </button>
  );
}

function Banner({ item, onClick }: { item: Item; onClick: () => void }) {
  return (
    <div className="group absolute inset-0 overflow-hidden rounded-[18px] bg-[#7a5d47] text-ivory shadow-[0_18px_40px_-24px_rgba(60,40,30,.55)]">
      <Image
        src={item.image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[18%_55%] [filter:sepia(.3)_saturate(.75)] transition-transform duration-[1.6s] group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_25%,rgba(90,64,48,.85)_60%,rgba(90,64,48,.95))]" />
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -right-6 bottom-0 h-full text-champagne/40">
        <path d="M150 200 C140 140 160 90 190 40" fill="none" stroke="currentColor" strokeWidth=".8" />
        {[50, 80, 110, 140, 170].map((y, k) => (
          <path key={y} d={`M${165 - k * 3} ${y} q-25 -10 -35 -30 q25 5 35 30 Z`} fill="none" stroke="currentColor" strokeWidth=".7" />
        ))}
      </svg>
      <div className="absolute inset-y-0 right-0 flex w-full flex-col justify-center p-8 sm:w-[55%] lg:p-12">
        <Counter i={5} />
        <h3 className="display mt-4 text-[clamp(30px,3.2vw,52px)]">{item.title}</h3>
        <p className="mt-3 font-serif text-[18px] text-ivory/85">{item.tagline}</p>
        <button
          onClick={onClick}
          className="mt-7 flex w-fit items-center gap-3 rounded-full bg-ivory px-7 py-3.5 font-serif text-[16px] text-espresso transition-colors duration-500 hover:bg-champagne"
        >
          Explore More <ArrowRight className="h-4 w-4 stroke-[1.3]" />
        </button>
      </div>
    </div>
  );
}
