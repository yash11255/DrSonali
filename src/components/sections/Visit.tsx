"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { useExperience } from "@/components/providers/Experience";
import { portraits, site } from "@/content/site";

export function Visit() {
  const { openEnquiry } = useExperience();
  const rows = [
    { icon: MapPin, label: "The Clinic", value: site.contact.address, href: site.contact.map, cta: "Open in Maps" },
    { icon: Clock, label: "Hours", value: `${site.contact.hours} · Sunday closed` },
    { icon: Phone, label: "Telephone", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}`, cta: "Call" },
  ];
  return (
    <section id="visit" className="relative bg-ivory-deep py-16 md:py-24 lg:py-28" aria-labelledby="visit-title">
      <div className="gutter grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5">
          <RevealImage
            src={portraits.clinic.src}
            alt={portraits.clinic.alt}
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="aspect-[4/5] w-full"
            objectPosition="50% 50%"
          />

        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
          <Reveal>
            <div className="mb-7 flex items-center gap-5">
              <span className="eyebrow text-taupe">07</span>
              <span className="h-px w-10 bg-espresso/20" />
              <span className="eyebrow text-espresso/70">Visit the Practice</span>
            </div>
          </Reveal>
          <Lines
            className="display text-[clamp(42px,5vw,84px)] text-espresso"
            lines={["In Person in Gurugram,", <em key="o">or Online.</em>]}
          />
          <Reveal delay={0.15}>
            <p className="body-copy mt-8 max-w-[440px] text-espresso/65">
              Sessions take place at SHALBY Sanar International Hospitals on Golf Course Road, or online from wherever you
              are most at ease.
            </p>
          </Reveal>

          <ul className="mt-12">
            {rows.map((r, i) => (
              <Reveal key={r.label} delay={0.1 + i * 0.08} y={14}>
                <li className="flex items-start gap-5 border-t border-espresso/12 py-6">
                  <r.icon className="mt-1 h-4 w-4 shrink-0 stroke-[1.2] text-taupe" />
                  <div className="flex-1">
                    <p className="eyebrow !text-[9.5px] text-taupe">{r.label}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-espresso/85">{r.value}</p>
                  </div>
                  {r.href && (
                    <a href={r.href} target="_blank" rel="noopener" className="eyebrow link-line mt-1 shrink-0 !text-[9.5px] text-espresso">
                      {r.cta}
                    </a>
                  )}
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <button
              onClick={() => openEnquiry()}
              className="group mt-6 flex w-full items-center justify-between bg-espresso px-7 py-5 text-ivory transition-colors duration-500 hover:bg-olive sm:w-auto sm:gap-16"
            >
              <span className="eyebrow">Book an Appointment on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 stroke-[1.2] transition-transform duration-500 group-hover:rotate-45" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
