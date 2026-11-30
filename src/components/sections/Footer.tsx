"use client";

import { useExperience } from "@/components/providers/Experience";
import { site } from "@/content/site";

const links = [
  { label: "About", href: "#about" },
  { label: "The Approach", href: "#approach" },
  { label: "Areas of Expertise", href: "#expertise" },
  { label: "Journal", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const { scrollTo, openEnquiry } = useExperience();
  return (
    <footer className="bg-espresso pb-28 pt-20 text-ivory sm:pb-10 lg:pt-28">
      <div className="gutter">
        <div className="grid gap-14 border-b border-ivory/10 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-5">
            <p className="regal text-[clamp(22px,2.2vw,32px)]">DR. SONALI BHARTWAL</p>
            <p className="mt-3 text-[9.5px] tracking-[0.42em] text-champagne/80">PSYCHOLOGY &amp; WELLBEING</p>
            <p className="body-copy mt-10 max-w-[300px] text-ivory/55">
              {site.contact.address}
              <br />
              {site.contact.hours}
            </p>
            <button onClick={() => openEnquiry()} className="eyebrow link-line mt-10 text-champagne">
              Book a Consultation
            </button>
          </div>

          <nav className="lg:col-span-3 lg:col-start-7" aria-label="Footer">
            <p className="eyebrow mb-7 !text-[9.5px] text-ivory/40">Navigate</p>
            <ul className="space-y-3.5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(l.href);
                    }}
                    className="link-line text-[14px] text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-7 !text-[9.5px] text-ivory/40">Connect</p>
            <ul className="space-y-3.5 text-[14px]">
              <li>
                <a href={site.social.instagram} target="_blank" rel="noopener" className="link-line text-ivory/75 hover:text-ivory">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.social.youtube} target="_blank" rel="noopener" className="link-line text-ivory/75 hover:text-ivory">
                  YouTube
                </a>
              </li>
              <li>
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="link-line text-ivory/75 hover:text-ivory">
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="link-line text-ivory/75 hover:text-ivory">
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[11px] tracking-wide text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Dr. Sonali Bhartwal. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="/privacy" className="link-line hover:text-ivory/70">
              Privacy Policy
            </a>
            <span>Gurgaon, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
