"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { journey } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** Four steps. A progress hairline fills as the section scrolls past. */
export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" ref={ref} className="relative bg-champagne/35 py-16 md:py-24 lg:py-28" aria-labelledby="journey-title">
      <div className="gutter">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-7 flex items-center gap-5">
                <span className="eyebrow text-taupe">05</span>
                <span className="h-px w-10 bg-espresso/20" />
                <span className="eyebrow text-espresso/70">The Consultation Experience</span>
              </div>
            </Reveal>
            <Lines className="display text-[clamp(44px,5.4vw,92px)] text-espresso" lines={["A Thoughtful", <em key="j">Journey.</em>]} />
          </div>
          <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="body-copy max-w-[340px] text-espresso/65">
              From the first enquiry onwards, every step is unhurried, private and shaped around you.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 lg:mt-16">
          {/* Track */}
          <div className="absolute left-0 right-0 top-0 hidden h-px bg-espresso/12 md:block" aria-hidden />
          <motion.div
            className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-espresso md:block"
            style={{ scaleX: progress }}
            aria-hidden
          />
          <ol className="grid md:grid-cols-2 lg:grid-cols-4">
            {journey.map((s, i) => (
              <motion.li
                key={s.n}
                className="relative border-t border-espresso/12 py-10 md:border-t-0 md:pr-10 md:pt-12 lg:pr-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 15% 0px" }}
                transition={{ duration: 1.2, ease, delay: i * 0.12 }}
              >
                <span className="absolute -top-[3px] left-0 hidden h-[7px] w-[7px] rounded-full bg-espresso md:block" aria-hidden />
                <span className="display block text-[clamp(64px,6.5vw,112px)] !leading-none text-espresso/[.14]">
                  {s.n}
                </span>
                <h3 className="display mt-6 text-[clamp(26px,2.1vw,34px)] text-espresso">{s.title}</h3>
                <p className="body-copy mt-3 max-w-[260px] !text-[14px] text-espresso/65">{s.copy}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
