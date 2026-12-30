"use client";

/**
 * Homepage hero ("Type mask, clean"): kicker and headline above a full-width "ATHLETE"
 * with the hero film playing inside the letters. The header's Inquire button carries the CTA.
 */
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ease } from "../motion";

function Rise({ children, d = 0, y = 18 }: { children: ReactNode; d?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d }}>
      {children}
    </motion.div>
  );
}

// "ATHLETE" set in Saira Black Italic, converted to outlines so the cutout renders the same in every
// browser (Safari ignores SVG clip paths on video). Coordinates are in a 1000 x 210 box.
const WORD_PATH = "M19.4 182 97.6 22.4H173L183.2 182H131L130.3 158.1H84.1L73.5 182ZM100.8 121H129.2L127.8 66H125.7ZM205.5 182 230.8 63.2H191.8L200.6 22.4H333.1L324.3 63.2H285.1L259.8 182ZM305.1 182 338.9 22.4H393.2L380.7 80.4H410.2L422.7 22.4H477L442.9 182H388.6L401.1 123.8H371.7L359.1 182ZM459.8 182 493.7 22.4H548L522.7 141.2H576.1L567.3 182ZM574.7 182 608.6 22.4H725.5L717.2 61.1H654.3L649.9 82.5H701.9L693.7 120.3H641.8L636.9 143.3H699.8L691.4 182ZM734.6 182 759.9 63.2H720.9L729.7 22.4H862.2L853.4 63.2H814.2L788.9 182ZM834.2 182 868 22.4H985L976.6 61.1H913.7L909.3 82.5H961.3L953.2 120.3H901.2L896.3 143.3H959.2L950.9 182Z";
const WORD_MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 210' preserveAspectRatio='none'><path d='${WORD_PATH}'/></svg>`)}")`;

function AthleteWord() {
  const reduce = useReducedMotion();
  const mask = { WebkitMaskImage: WORD_MASK, maskImage: WORD_MASK, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" } as const;
  return (
    <motion.div className="relative aspect-[1000/210] w-full select-none" aria-hidden
      initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.2 }}>
      <div className="absolute inset-0 overflow-hidden" style={mask}>
        <video className="h-full w-full object-cover" autoPlay={!reduce} muted loop playsInline preload="auto" poster="/img/hero-wide-poster.webp"
          style={{ filter: "grayscale(1) contrast(1.2) brightness(2.1)" }}>
          <source src="/video/hero-wide.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 mix-blend-multiply" style={{ background: "linear-gradient(180deg,rgba(255,255,255,0.05),rgba(232,24,40,0.55))" }} />
      </div>
      <svg viewBox="0 0 1000 210" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={WORD_PATH} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" />
      </svg>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-obsidian pb-16 pt-32 sm:justify-end" aria-label="Introduction">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(32,56,120,0.55),transparent_60%)]" />
      <div className="wrap">
        <Rise d={0.2}>
          <p className="font-sport text-[12px] font-medium uppercase italic tracking-[0.32em] text-gold sm:text-[13px]">Sports Agency · NFLPA Certified</p>
        </Rise>
        <Rise d={0.35}>
          <h1 className="display mt-5 text-[clamp(48px,5.6vw,92px)] leading-[0.95]">
            Built around<br /><span className="italic text-gold">the athlete.</span>
          </h1>
        </Rise>
        <div className="mt-10"><AthleteWord /></div>
      </div>
    </section>
  );
}
