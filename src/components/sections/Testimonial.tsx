import { Lines, Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { portraits, testimonial } from "@/content/site";

export function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-burgundy text-ivory" aria-label="Client words">
      <div className="grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] lg:col-span-5 lg:aspect-auto">
          <RevealImage
            src={portraits.session.src}
            alt={portraits.session.alt}
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="absolute inset-0"
            from="left"
            objectPosition="50% 15%"
          />
        </div>
        <div className="gutter flex flex-col justify-center py-16 lg:col-span-7 lg:py-24 lg:pl-20">
          <Reveal>
            <span className="eyebrow text-champagne/80">In Their Words</span>
          </Reveal>
          <span className="display mt-6 block text-[120px] !leading-[0.6] text-champagne/60" aria-hidden>
            &ldquo;
          </span>
          <Lines
            as="blockquote"
            className="display text-[clamp(32px,3.8vw,62px)] !leading-[1.1]"
            lines={[<em key="q">{testimonial.quote}</em>]}
          />
          <Reveal delay={0.3}>
            <div className="mt-12 flex items-center gap-5">
              <span className="h-px w-12 bg-champagne/60" />
              <span className="eyebrow">{testimonial.name}</span>
              <span className="eyebrow !text-[9.5px] text-ivory/50">{testimonial.source}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
