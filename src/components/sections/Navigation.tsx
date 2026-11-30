"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { useExperience } from "@/components/providers/Experience";

const ease = [0.22, 1, 0.36, 1] as const;

export function Navigation() {
  const { scrollTo, openEnquiry, ready } = useExperience();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 600 && v > prev && !menu);
  });

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  const light = !scrolled && !menu;

  const go = (href: string) => {
    setMenu(false);
    setTimeout(() => scrollTo(href), menu ? 450 : 0);
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ${
          scrolled && !menu ? "border-b border-espresso/8 bg-ivory/85 backdrop-blur-md" : "border-b border-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: !ready ? -100 : hidden ? -100 : 0 }}
        transition={{ duration: 0.9, ease, delay: !ready ? 0 : hidden ? 0 : 0.2 }}
      >
        <nav
          className={`gutter mx-auto flex items-center justify-between transition-[height] duration-700 ${scrolled ? "h-[72px]" : "h-[88px] lg:h-[104px]"}`}
          aria-label="Primary"
        >
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className={`relative z-10 flex items-center gap-4 leading-none transition-colors duration-700 ${light ? "text-ivory" : "text-espresso"}`}
            aria-label={`${site.name} — home`}
          >
            <span aria-hidden className="regal gold-text relative flex h-11 w-9 items-center justify-center text-[30px] !tracking-normal">
              <span className="absolute -translate-x-1.5 -translate-y-1">S</span>
              <span className="absolute translate-x-1.5 translate-y-1">B</span>
            </span>
            <span>
            <span className="block regal text-[16px] lg:text-[18px]">DR. SONALI BHARTWAL</span>
            <span className={`mt-1.5 block text-[8.5px] tracking-[0.42em] ${light ? "text-champagne" : "text-taupe"}`}>PSYCHOLOGIST · WELLBEING</span>
            </span>
          </a>

          {/* Centre links */}
          <ul className="hidden items-center gap-10 xl:flex">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className={`relative pb-2 font-serif text-[17px] transition-colors duration-500 ${active === l.href ? "text-champagne" : light ? "text-ivory/90 hover:text-champagne" : "text-espresso/85 hover:text-espresso"}`}
                >
                  {l.label}
                  <span className={`absolute inset-x-0 bottom-0 h-px origin-left bg-champagne transition-transform duration-500 ${active === l.href ? "scale-x-100" : "scale-x-0"}`} />
                </a>
              </li>
            ))}
          </ul>

          <div className="relative z-10 flex items-center gap-5">
            <button
              onClick={() => openEnquiry()}
              className={`group relative hidden overflow-hidden rounded-full border px-6 py-3 transition-colors duration-700 sm:block ${light ? "border-champagne/70 text-ivory" : "border-espresso/60 text-espresso"}`}
            >
              <span className={`absolute inset-0 origin-bottom scale-y-0 ${light ? "bg-champagne" : "bg-espresso"} transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100`} />
              <span className={`relative flex items-center gap-2.5 font-serif text-[16px] transition-colors duration-500 ${light ? "group-hover:text-espresso" : "group-hover:text-ivory"}`}>
                Book a Consultation <span aria-hidden>→</span>
              </span>
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMenu((m) => !m)}
              className="flex h-10 w-10 flex-col items-end justify-center gap-[7px] xl:hidden"
              aria-expanded={menu}
              aria-controls="mobile-menu"
              aria-label={menu ? "Close menu" : "Open menu"}
            >
              <motion.span
                className={`block h-px transition-colors duration-700 ${light ? "bg-ivory" : "bg-espresso"}`}
                animate={menu ? { rotate: 45, y: 4, width: 26 } : { rotate: 0, y: 0, width: 26 }}
                transition={{ duration: 0.5, ease }}
              />
              <motion.span
                className={`block h-px transition-colors duration-700 ${light ? "bg-ivory" : "bg-espresso"}`}
                animate={menu ? { rotate: -45, y: -4, width: 26 } : { rotate: 0, y: 0, width: 17 }}
                transition={{ duration: 0.5, ease }}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ivory xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="gutter flex flex-1 flex-col justify-center pt-24">
              <span className="eyebrow mb-8 text-taupe">Menu</span>
              <ul className="space-y-1">
                {nav.map((l, i) => (
                  <li key={l.href} className="overflow-hidden border-b border-espresso/10">
                    <motion.a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        go(l.href);
                      }}
                      className="flex items-baseline justify-between py-4"
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.06 }}
                    >
                      <span className="display text-[clamp(36px,9vw,64px)]">{l.label}</span>
                      <span className="eyebrow text-taupe">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
            <motion.div
              className="gutter flex items-end justify-between pb-10 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <div className="text-[12px] leading-relaxed text-espresso/60">
                {site.location}
                <br />
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </div>
              <button
                onClick={() => {
                  setMenu(false);
                  openEnquiry();
                }}
                className="eyebrow bg-espresso px-5 py-3.5 !text-[10px] text-ivory"
              >
                Book
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
