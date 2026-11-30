import { Lines, Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { images } from "@/content/site";

const pillars = [
  { n: "I", t: "Listen", c: "Every session begins with understanding, not assumptions." },
  { n: "II", t: "Understand", c: "Evidence-based CBT, adapted to your life and context." },
  { n: "III", t: "Grow", c: "Practical tools for lasting resilience and clarity." },
];

export function Approach() {
  return (
    <section id="approach" className="grain relative overflow-hidden bg-espresso-soft text-ivory" aria-labelledby="approach-title">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_20%,rgba(200,169,126,.14),transparent_55%)]" />
      <div className="gutter relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <Reveal>
            <div className="mb-7 flex items-center gap-5">
              <span className="eyebrow text-champagne">02</span>
              <span className="h-px w-10 bg-champagne/40" />
              <span className="eyebrow text-ivory/75">The Approach</span>
            </div>
          </Reveal>
          <Lines
            className="display text-[clamp(40px,4.6vw,76px)]"
            lines={["A Personalised", "Approach to", <em key="m" className="text-champagne">Mental Wellbeing.</em>]}
          />
          <Reveal delay={0.2}>
            <p className="body-copy mt-7 max-w-[440px] text-ivory/70">
              A thoughtful approach tailored to individual needs, personal experiences and life context.
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-px border border-ivory/10 bg-ivory/10 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.t} className="bg-espresso-soft p-5 lg:p-6">
                <Reveal delay={0.25 + i * 0.08} y={14}>
                  <span className="regal text-[12px] text-champagne">{p.n}</span>
                  <p className="display mt-3 text-[26px]">{p.t}</p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ivory/60">{p.c}</p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={0.4}>
            <div className="mt-10">
              <ArrowLink href="#journey" light>
                Discover the Approach
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="relative pb-8 lg:col-span-6">
          <div className="relative ml-auto w-[86%] sm:w-[66%] lg:w-[74%]">
            <RevealImage
              src={images.approach.src}
              alt={images.approach.alt}
              sizes="(min-width: 1024px) 36vw, 85vw"
              className="arch aspect-[4/5]"
              parallax={5}
              objectPosition="50% 12%"
            />
            <span aria-hidden className="arch pointer-events-none absolute -inset-3 border border-champagne/30" />
          </div>
          <div className="absolute bottom-0 left-0 w-[40%] sm:w-[32%] lg:w-[34%]">
            <RevealImage
              src={images.approachDetail.src}
              alt={images.approachDetail.alt}
              sizes="(min-width: 1024px) 16vw, 40vw"
              className="aspect-square outline outline-[8px] outline-espresso-soft"
              from="left"
              delay={0.25}
              parallax={3}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
