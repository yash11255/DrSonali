"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Soft rise + fade on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 15% 0px" }}
      transition={{ duration: 1.2, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Line-by-line masked headline reveal. Each entry in `lines` is one line. */
export function Lines({
  lines,
  as = "h2",
  className,
  delay = 0,
  animateOnMount = false,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "blockquote";
  className?: string;
  delay?: number;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const trigger = animateOnMount
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px 15% 0px" } };
  return (
    <Tag className={className} initial="hide" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span
            className="block"
            variants={{
              hide: reduce ? { opacity: 0 } : { y: "110%" },
              show: { y: "0%", opacity: 1, transition: { duration: 1.3, ease, delay: delay + i * 0.11 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Thin rule that draws itself from left. */
export function Rule({ className = "", delay = 0, dark = false }: { className?: string; delay?: number; dark?: boolean }) {
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left ${dark ? "bg-ivory/20" : "bg-espresso/15"} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.6, ease, delay }}
    />
  );
}
