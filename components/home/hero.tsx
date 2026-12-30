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

const WORD = { x: 500, y: 182, textAnchor: "middle", fontFamily: "var(--font-saira)", fontStyle: "italic", fontWeight: 900, fontSize: 232, letterSpacing: -6 } as const;

function AthleteWord() {
  const reduce = useReducedMotion();
  return (
    <motion.div className="relative select-none" aria-hidden
      initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.2 }}>
      <svg viewBox="0 0 1000 210" className="block h-auto w-full">
        <defs>
          <clipPath id="hero-word-clip"><text {...WORD}>ATHLETE</text></clipPath>
        </defs>
        <foreignObject x="0" y="0" width="1000" height="210" clipPath="url(#hero-word-clip)">
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <video className="h-full w-full object-cover" autoPlay={!reduce} muted loop playsInline preload="auto" poster="/img/hero-wide-poster.webp"
              style={{ filter: "grayscale(1) contrast(1.2) brightness(2.1)" }}>
              <source src="/video/hero-wide.mp4" type="video/mp4" />
            </video>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(255,255,255,0.05),rgba(232,24,40,0.55))", mixBlendMode: "multiply" }} />
          </div>
        </foreignObject>
        <text {...WORD} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2">ATHLETE</text>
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
