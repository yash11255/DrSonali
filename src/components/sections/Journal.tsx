import Image from "next/image";
import { Lines, Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { journal } from "@/content/site";

/** Magazine spread: one feature, two stacked secondary stories. */
export function Journal() {
  const [feature, ...rest] = journal;
  return (
    <section id="journal" className="relative border-t border-espresso/10 bg-ivory py-16 md:py-24 lg:py-28" aria-labelledby="journal-title">
      <div className="gutter">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Reveal>
              <div className="mb-7 flex items-center gap-5">
                <span className="eyebrow text-taupe">06</span>
                <span className="h-px w-10 bg-espresso/20" />
                <span className="eyebrow text-espresso/70">The Journal</span>
              </div>
            </Reveal>
            <Lines className="display text-[clamp(44px,5.4vw,92px)] text-espresso" lines={[<span key="f">From the <em>Journal.</em></span>]} />
          </div>
          <Reveal delay={0.2}>
            <ArrowLink href="#journal">View All Articles</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Feature */}
          <Reveal className="lg:col-span-7">
            <article className="group" data-cursor="Read">
              <a href="#journal" className="block">
                <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[7/6]">
                  <Image
                    src={feature.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="grade object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-8 flex items-center gap-4 text-taupe">
                  <span className="eyebrow !text-[9.5px]">{feature.category}</span>
                  <span className="h-px w-6 bg-taupe/50" />
                  <span className="eyebrow !text-[9.5px]">{feature.read}</span>
                </div>
                <h3 className="display mt-5 max-w-[620px] text-[clamp(32px,3.2vw,52px)] text-espresso">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-700 group-hover:bg-[length:100%_1px]">
                    {feature.title}
                  </span>
                </h3>
                <p className="body-copy mt-5 max-w-[480px] text-espresso/65">{feature.excerpt}</p>
              </a>
            </article>
          </Reveal>

          {/* Secondary */}
          <div className="flex flex-col gap-14 lg:col-span-5 lg:pt-24">
            {rest.map((a, i) => (
              <Reveal key={a.title} delay={0.1 + i * 0.12}>
                <article className="group border-t border-espresso/12 pt-8" data-cursor="Read">
                  <a href="#journal" className="grid grid-cols-5 gap-6">
                    <div className="relative col-span-2 aspect-[3/4] overflow-hidden">
                      <Image
                        src={a.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 16vw, 40vw"
                        className="grade object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                      />
                    </div>
                    <div className="col-span-3 flex flex-col">
                      <span className="eyebrow !text-[9.5px] text-taupe">{a.category}</span>
                      <h3 className="display mt-4 text-[clamp(24px,2vw,32px)] !leading-[1.08] text-espresso">{a.title}</h3>
                      <p className="body-copy mt-3 hidden !text-[14px] text-espresso/60 sm:block">{a.excerpt}</p>
                      <span className="eyebrow mt-auto pt-5 !text-[9.5px] text-espresso/70">{a.read}</span>
                    </div>
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
