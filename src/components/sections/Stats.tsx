"use client";

import { motion } from "framer-motion";
import { marquee } from "@/content/site";

/** Key figures on espresso (continues the hero), then a slow index of care areas. */
export function Stats() {
  const row = [...marquee, ...marquee];
  return (
    <section className="relative overflow-hidden" aria-label="At a glance">
      <div className="relative flex overflow-hidden border-b border-espresso/10 bg-ivory py-7" aria-hidden>
        <motion.div
          className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 55, ease: "linear", repeat: Infinity }}
        >
          {row.map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={`font-serif text-[clamp(22px,2.2vw,34px)] ${i % 2 ? "italic text-taupe" : "text-espresso/85"}`}>{m}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-champagne" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
