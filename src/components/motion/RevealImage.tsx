"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Scroll parallax travel in % (handled by GSAP ScrollTrigger; 0 disables). */
  parallax?: number;
  from?: "bottom" | "left" | "right" | "top";
  delay?: number;
  dark?: boolean;
  /** Controlled playback instead of on-scroll. */
  play?: boolean;
  objectPosition?: string;
};

const clips = {
  bottom: "inset(100% 0% 0% 0%)",
  top: "inset(0% 0% 100% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/** One-off clip-path reveal (Framer) + scrubbed parallax (GSAP via data attributes). */
export function RevealImage({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  priority,
  parallax = 6,
  from = "bottom",
  delay = 0,
  dark,
  play,
  objectPosition = "center",
}: Props) {
  const reduce = useReducedMotion();
  const trigger =
    play !== undefined
      ? { animate: play ? ("show" as const) : ("hide" as const) }
      : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px 20% 0px" } };

  return (
    <motion.div
      className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-ivory-deep ${className}`}
      initial="hide"
      {...trigger}
      variants={{
        hide: reduce ? { opacity: 0 } : { clipPath: clips[from] },
        show: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
      }}
      transition={{ duration: 1.4, ease, delay }}
    >
      <div
        className="absolute inset-0 will-change-transform"
        data-gsap={parallax ? "inner" : undefined}
        data-speed={parallax || undefined}
        style={parallax ? { transform: "scale(1.12)" } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${dark ? "grade-dark" : "grade"} ${imgClassName}`}
          style={{ objectPosition }}
        />
      </div>
    </motion.div>
  );
}
