"use client";

import { ArrowRight } from "lucide-react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { useExperience } from "@/components/providers/Experience";
import { images, site } from "@/content/site";

export function ConsultationCTA() {
  const { openEnquiry } = useExperience();
  return (
    <section id="contact" className="grain relative overflow-hidden bg-espresso text-ivory" aria-labelledby="cta-title">
      <RevealImage
        src={images.cta.src}
        alt=""
        sizes="100vw"
        dark
        parallax={10}
        className="absolute inset-0"
        objectPosition="40% 50%"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/55 to-espresso/20" />

      <div className="gutter relative flex min-h-[80svh] flex-col justify-center py-20 lg:min-h-[86svh]">
        <Reveal>
          <div className="mb-7 flex items-center gap-5">
            <span className="eyebrow text-champagne/70">08</span>
            <span className="h-px w-10 bg-ivory/25" />
            <span className="eyebrow text-ivory/70">Private Consultation</span>
          </div>
        </Reveal>

        <Lines
          className="display max-w-[1000px] text-[clamp(46px,6.8vw,120px)]"
          lines={["Your Inner World", <em key="d" className="text-champagne">Deserves Attention.</em>]}
        />

        <Reveal delay={0.25}>
          <p className="body-copy mt-9 max-w-[400px] text-ivory/70">
            Begin a thoughtful conversation about your psychological wellbeing.
          </p>

          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
            <button
              onClick={() => openEnquiry()}
              className="group relative inline-flex items-center justify-between gap-10 overflow-hidden border border-ivory/60 px-8 py-5 sm:justify-start"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-ivory transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
              <span className="eyebrow relative transition-colors duration-500 group-hover:text-espresso">
                Request a Consultation on WhatsApp
              </span>
              <ArrowRight className="relative h-4 w-4 stroke-[1] transition-all duration-500 group-hover:translate-x-1 group-hover:text-espresso" />
            </button>
            <a
              href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
              target="_blank"
              rel="noopener"
              className="eyebrow link-line self-start text-ivory/75 hover:text-ivory sm:self-auto"
            >
              Or call {site.contact.phone}
            </a>
          </div>

          <p className="mt-16 text-[11px] tracking-wide text-ivory/45">
            Every enquiry is held in strict confidence · {site.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
