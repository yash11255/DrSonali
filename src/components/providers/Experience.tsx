"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Preloader } from "@/components/Preloader";
import { ScrollFX } from "@/components/ScrollFX";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { Cursor } from "@/components/Cursor";

type Ctx = {
  openEnquiry: (topic?: string) => void;
  scrollTo: (target: string) => void;
  ready: boolean;
};

const ExperienceContext = createContext<Ctx>({ openEnquiry: () => {}, scrollTo: () => {}, ready: true });
export const useExperience = () => useContext(ExperienceContext);

export function Experience({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  // Lenis smooth scrolling, driven by GSAP's ticker and feeding ScrollTrigger
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.2 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const [preloaded, setPreloaded] = useState(false);
  const reveal = useCallback(() => setReady(true), []);
  const finishPreload = useCallback(() => setPreloaded(true), []);

  // Lock scroll while preloader / drawer open
  useEffect(() => {
    const lock = !ready;
    if (lock) lenisRef.current?.stop();
    else lenisRef.current?.start();
    document.documentElement.style.overflow = lock ? "hidden" : "";
  }, [ready]);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target) as HTMLElement | null;
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else el.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", target);
  }, []);

  /** Every booking CTA goes straight to WhatsApp with a prefilled message. */
  const openEnquiry = useCallback((topic?: string) => {
    const msg = typeof topic === "string" ? `Hello, I would like to book a consultation regarding ${topic}.` : site.contact.whatsappMessage;
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }, []);

  return (
    <ExperienceContext.Provider value={{ openEnquiry, scrollTo, ready }}>
      {!preloaded && <Preloader onReveal={reveal} onDone={finishPreload} />}
      <ScrollFX ready={ready} />
      {children}
      <WhatsAppFloat onClick={() => openEnquiry()} />
      <Cursor />
    </ExperienceContext.Provider>
  );
}

function WhatsAppFloat({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,.55)] transition-transform duration-300 hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" />
      <svg viewBox="0 0 24 24" className="relative h-8 w-8 fill-white" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>
      <span className="pointer-events-none absolute right-[72px] hidden whitespace-nowrap rounded-full bg-espresso px-4 py-2 font-serif text-[14px] text-ivory opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Book on WhatsApp
      </span>
    </button>
  );
}
