"use client";

import { Lines, Reveal, Rule } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { useExperience } from "@/components/providers/Experience";
import { about, images } from "@/content/site";

export function About() {
  const { openEnquiry } = useExperience();
  return (
    <section id="about" className="relative bg-ivory-deep py-16 md:py-24 lg:py-28" aria-labelledby="about-title">
      <div className="gutter grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Portrait */}
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <RevealImage
              src={images.about.src}
              alt={images.about.alt}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="aspect-[4/5] w-full"
              from="top"
              parallax={6}
              objectPosition="50% 20%"
            />
            <div className="mt-5 flex items-center justify-between">
              <span className="eyebrow !text-[9px] text-taupe">Senior Psychologist</span>
              <span className="eyebrow !text-[9px] text-taupe">Gurugram</span>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <Reveal>
            <div className="mb-7 flex items-center gap-5">
              <span className="eyebrow text-taupe">04</span>
              <span className="h-px w-10 bg-espresso/20" />
              <span className="eyebrow text-espresso/70">About Dr. Sonali Bhartwal</span>
            </div>
          </Reveal>

          <Lines
            className="display text-[clamp(48px,6vw,104px)] text-espresso"
            lines={[about.headline[0], <em key="e">{about.headline[1]}</em>]}
          />

          <Reveal delay={0.15}>
            <p className="mt-10 max-w-[520px] font-serif text-[clamp(21px,1.75vw,27px)] font-light leading-[1.45] text-espresso/90">
              {about.lead}
            </p>
            <p className="body-copy mt-7 max-w-[480px] text-espresso/65">{about.biography}</p>
          </Reveal>

          <div className="mt-12 flex gap-14">
            {about.stats.map((st) => (
              <Reveal key={st.label} y={14}>
                <p className="display text-[clamp(44px,4vw,64px)] !leading-none text-espresso">{st.value}</p>
                <p className="eyebrow mt-3 !text-[9.5px] text-taupe">{st.label}</p>
              </Reveal>
            ))}
          </div>

          {/* Credentials */}
          <dl className="mt-14 grid sm:grid-cols-2 sm:gap-x-10" data-gsap="stagger">
            {about.details.map((d, i) => (
              <div key={d.label} className="relative py-6">
                <Rule className="absolute inset-x-0 top-0" delay={i * 0.08} />
                <Reveal delay={0.1 + i * 0.06} y={14}>
                  <dt className="eyebrow !text-[9.5px] text-taupe">{d.label}</dt>
                  <dd className="mt-2.5 text-[14px] leading-relaxed text-espresso/75">{d.value}</dd>
                </Reveal>
              </div>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-6">
              <ArrowLink href="#journey">Discover Her Approach</ArrowLink>
              <button onClick={() => openEnquiry()} className="eyebrow link-line text-espresso/70">
                Book a Consultation
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
