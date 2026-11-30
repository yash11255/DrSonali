"use client";

import { ArrowRight } from "lucide-react";
import { useExperience } from "@/components/providers/Experience";

/** Editorial text CTA: uppercase label, hairline, travelling arrow. */
export function ArrowLink({
  children,
  href,
  onClick,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  light?: boolean;
  className?: string;
}) {
  const { scrollTo } = useExperience();
  const handle = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick();
    } else if (href?.startsWith("#")) {
      e.preventDefault();
      scrollTo(href);
    }
  };
  return (
    <a
      href={href ?? "#contact"}
      onClick={handle}
      className={`group inline-flex items-center gap-5 ${light ? "text-ivory" : "text-espresso"} ${className}`}
    >
      <span className="eyebrow relative pb-2">
        {children}
        <span
          className={`absolute bottom-0 left-0 h-px w-full ${light ? "bg-ivory/40" : "bg-espresso/30"}`}
          aria-hidden
        />
        <span
          className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100 ${
            light ? "bg-ivory" : "bg-espresso"
          }`}
          aria-hidden
        />
      </span>
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-current/25 transition-colors duration-500 group-hover:border-current">
        <ArrowRight className="h-3.5 w-3.5 stroke-[1.2] transition-transform duration-500 group-hover:translate-x-8" />
        <ArrowRight className="absolute h-3.5 w-3.5 -translate-x-8 stroke-[1.2] transition-transform duration-500 group-hover:translate-x-0" />
      </span>
    </a>
  );
}
