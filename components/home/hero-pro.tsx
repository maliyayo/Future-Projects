"use client";

/**
 * Ten alternative hero concepts for client review (/preview/heroes). Same palette as the site:
 * midnight navy, logo red, white. Remove the unused ones once a direction is chosen.
 */
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { RUNNER_PATH, RUNNER_VIEWBOX } from "@/lib/runner";
import { MaskLines, ease } from "../motion";
import { useInquiry } from "../inquiry";

const TAG = "Unboundedly formulating a blueprint for your professional athletic career and beyond.";

/* ---------- shared bits ---------- */

function Rise({ children, d = 0, className, y = 18 }: { children: ReactNode; d?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: d }}>
      {children}
    </motion.div>
  );
}

function Kicker({ children = "Sports Agency · NFLPA Certified", className = "" }: { children?: ReactNode; className?: string }) {
  return <p className={`font-sport text-[12px] font-medium uppercase italic tracking-[0.32em] text-gold sm:text-[13px] ${className}`}>{children}</p>;
}

function Ctas({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const { openInquiry } = useInquiry();
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <button onClick={() => openInquiry({ type: "Representation" })}
        className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-medium text-white transition-colors hover:bg-gold-soft">
        Seek Representation <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
      </button>
      <button onClick={() => openInquiry({ type: "Endorsement / Sponsorship" })}
        className={`inline-flex items-center gap-3 rounded-full border px-7 py-4 transition-colors ${light ? "border-obsidian/30 text-obsidian hover:bg-obsidian hover:text-white" : "border-white/40 text-white hover:bg-white hover:text-obsidian"}`}>
        Partner With IAG
      </button>
    </div>
  );
}

const Athlete = ({ className = "" }: { className?: string }) => (
  <span className={`font-sport font-extrabold uppercase italic tracking-[-0.01em] text-gold ${className}`}>the athlete.</span>
);

function HeroVideo({ className = "", tint = 0.72 }: { className?: string; tint?: number }) {
  return (
    <div className={`absolute inset-0 ${className}`} aria-hidden>
      <video className="h-full w-full object-cover grayscale" autoPlay muted loop playsInline preload="auto" poster="/img/hero-wide-poster.webp">
        <source src="/video/hero-wide.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0" style={{ background: `rgba(10,22,51,${tint})` }} />
      <div className="absolute inset-0 bg-steel mix-blend-color" />
    </div>
  );
}

/* ---------- 1 · Cinematic film ---------- */
export function HeroCinematic() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian">
      <HeroVideo tint={0.55} className="-z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,22,51,0.95)_80%)]" />
      {/* letterbox bars */}
      <div className="absolute inset-x-0 top-0 h-[9vh] bg-obsidian" />
      <div className="absolute inset-x-0 bottom-0 h-[16vh] border-t border-white/10 bg-obsidian" />
      <div className="wrap flex flex-1 flex-col items-center justify-center pb-[16vh] pt-32 text-center">
        <Rise d={0.2}><Kicker>— Sports Agency · NFLPA Certified —</Kicker></Rise>
        <h1 className="display mt-6 text-[clamp(56px,9vw,150px)] leading-[0.9]">
          <MaskLines delay={0.4} lines={["Built around", <Athlete key="a" className="text-[0.86em]" />]} />
        </h1>
        <Rise d={1} className="mt-8 max-w-[52ch] text-[clamp(16px,1.3vw,20px)] text-alabaster/80">{TAG}</Rise>
      </div>
      <Rise d={1.2} className="absolute inset-x-0 bottom-0 h-[16vh]">
        <div className="wrap flex h-full items-center justify-between gap-6">
          <dl className="hidden gap-12 font-sport uppercase italic md:flex">
            {[["NFLPA", "Certified advisor"], ["4", "Career pillars"], ["24/7", "Client concierge"]].map(([n, l]) => (
              <div key={l}><dt className="text-[28px] font-bold leading-none text-white">{n}</dt><dd className="mt-1 text-[11px] tracking-[0.22em] text-slate">{l}</dd></div>
            ))}
          </dl>
          <Ctas />
        </div>
      </Rise>
    </section>
  );
}

/* ---------- 2 · Diagonal split ---------- */
export function HeroDiagonal() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian">
      <motion.div className="absolute inset-y-0 right-0 w-full md:w-[58%]" style={{ clipPath: "polygon(22% 0,100% 0,100% 100%,0 100%)" }}
        initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease }}>
        <Image src="/img/line-under-lights.webp" alt="" fill priority sizes="60vw" className="object-cover" style={{ objectPosition: "55% 60%" }} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,22,51,0.7),rgba(10,22,51,0.1)_50%,rgba(10,22,51,0.5))]" />
      </motion.div>
      {/* red slash */}
      <motion.div aria-hidden className="absolute inset-y-0 right-[44%] hidden w-[9%] bg-gold md:block" style={{ clipPath: "polygon(60% 0,100% 0,40% 100%,0 100%)" }}
        initial={{ y: "-100%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.3 }} />
      <motion.div aria-hidden className="absolute inset-y-0 right-[41.5%] hidden w-[3%] bg-white md:block" style={{ clipPath: "polygon(70% 0,100% 0,30% 100%,0 100%)" }}
        initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.45 }} />
      <div className="wrap relative flex min-h-[100svh] flex-col justify-center pb-20 pt-36">
        <div className="max-w-[640px]">
          <Rise d={0.3}><Kicker /></Rise>
          <h1 className="display mt-6 text-[clamp(52px,7vw,116px)] leading-[0.92]">
            <MaskLines delay={0.5} lines={["Built around", <Athlete key="a" className="text-[0.9em]" />]} />
          </h1>
          <Rise d={1} className="mt-7 max-w-[42ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-alabaster/80">{TAG}</Rise>
          <Rise d={1.2}><Ctas className="mt-10" /></Rise>
        </div>
      </div>
      <Rise d={1.4} className="absolute bottom-8 right-[4vw] hidden text-right font-sport text-[11px] uppercase italic tracking-[0.3em] text-white/70 md:block">
        Contracts · Brand · Legacy · Wealth
      </Rise>
    </section>
  );
}

/* ---------- 3 · Type mask (with layout variants for the copy/CTA area) ---------- */
type MaskLayout = "a" | "b" | "c" | "d" | "e";

function AthleteWord() {
  return (
    <motion.div className="relative select-none" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.2 }} aria-hidden>
      <svg viewBox="0 0 1000 210" className="block h-auto w-full">
        <defs>
          <clipPath id="tm-clip"><text x="500" y="182" textAnchor="middle" fontFamily="var(--font-saira)" fontStyle="italic" fontWeight="900" fontSize="232" letterSpacing="-6">ATHLETE</text></clipPath>
        </defs>
        <foreignObject x="0" y="0" width="1000" height="210" clipPath="url(#tm-clip)">
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster="/img/hero-wide-poster.webp" style={{ filter: "grayscale(1) contrast(1.2) brightness(2.1)" }}>
              <source src="/video/hero-wide.mp4" type="video/mp4" />
            </video>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(255,255,255,0.05),rgba(232,24,40,0.55))", mixBlendMode: "multiply" }} />
          </div>
        </foreignObject>
        <text x="500" y="182" textAnchor="middle" fontFamily="var(--font-saira)" fontStyle="italic" fontWeight="900" fontSize="232" letterSpacing="-6" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2">ATHLETE</text>
      </svg>
    </motion.div>
  );
}

function MaskHeadline({ center = false, big = false }: { center?: boolean; big?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <Rise d={0.2}><Kicker /></Rise>
      <Rise d={0.35}>
        <h1 className={`display mt-5 leading-[0.95] ${big ? "text-[clamp(48px,5.6vw,92px)]" : "text-[clamp(40px,4.6vw,76px)]"}`}>
          Built around{center ? " " : <br />}<span className="italic text-gold">the athlete.</span>
        </h1>
      </Rise>
    </div>
  );
}

function TextLinks({ className = "" }: { className?: string }) {
  const { openInquiry } = useInquiry();
  const cls = "group inline-flex items-center gap-2 border-b pb-1.5 font-sport text-[15px] font-semibold uppercase italic tracking-[0.14em] transition-colors";
  return (
    <div className={`flex flex-wrap gap-x-10 gap-y-4 ${className}`}>
      <button onClick={() => openInquiry({ type: "Representation" })} className={`${cls} border-gold text-gold hover:text-gold-soft`}>
        Seek Representation <ArrowRight size={17} className="transition-transform duration-500 group-hover:translate-x-1" />
      </button>
      <button onClick={() => openInquiry({ type: "Endorsement / Sponsorship" })} className={`${cls} border-white/40 text-white hover:border-white`}>
        Partner With IAG <ArrowRight size={17} className="transition-transform duration-500 group-hover:translate-x-1" />
      </button>
    </div>
  );
}

export function HeroTypeMask({ layout = "b" }: { layout?: MaskLayout }) {
  const shell = "relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian pt-32";
  const glow = <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_20%,rgba(32,56,120,0.55),transparent_60%)]" />;

  // A · Clean: headline + word only; the header's Inquire button carries the CTA.
  if (layout === "a") return (
    <section className={`${shell} justify-end pb-16`}>{glow}
      <div className="wrap"><MaskHeadline big /><div className="mt-10"><AthleteWord /></div></div>
    </section>
  );

  // B · Rail: a thin rule under the word, tagline left and buttons right on one line.
  if (layout === "b") return (
    <section className={`${shell} justify-end pb-12`}>{glow}
      <div className="wrap">
        <MaskHeadline big />
        <div className="mt-8"><AthleteWord /></div>
        <Rise d={0.8} className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-7">
          <p className="max-w-[52ch] text-[clamp(15px,1.15vw,18px)] text-alabaster/75">{TAG}</p>
          <Ctas />
        </Rise>
      </div>
    </section>
  );

  // C · Stacked left: tagline and side-by-side buttons directly under the headline, word below.
  if (layout === "c") return (
    <section className={`${shell} justify-end pb-14`}>{glow}
      <div className="wrap">
        <MaskHeadline />
        <Rise d={0.6} className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6">
          <p className="max-w-[44ch] text-[clamp(15px,1.15vw,18px)] text-alabaster/75">{TAG}</p>
          <Ctas />
        </Rise>
        <div className="mt-10"><AthleteWord /></div>
      </div>
    </section>
  );

  // D · Text links: no pill buttons, underlined links in the logo's italic caps.
  if (layout === "d") return (
    <section className={`${shell} justify-end pb-14`}>{glow}
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <MaskHeadline big />
          <Rise d={0.6}><TextLinks /></Rise>
        </div>
        <div className="mt-10"><AthleteWord /></div>
        <Rise d={0.9}><p className="mt-6 text-center text-[clamp(15px,1.1vw,17px)] text-alabaster/65">{TAG}</p></Rise>
      </div>
    </section>
  );

  // E · Centered: everything on the center line, buttons beneath the word.
  return (
    <section className={`${shell} justify-center pb-14`}>{glow}
      <div className="wrap flex flex-col items-center">
        <MaskHeadline center big />
        <div className="mt-8 w-full"><AthleteWord /></div>
        <Rise d={0.8} className="mt-8 flex flex-col items-center gap-7 text-center">
          <p className="max-w-[52ch] text-[clamp(15px,1.15vw,18px)] text-alabaster/75">{TAG}</p>
          <Ctas className="justify-center" />
        </Rise>
      </div>
    </section>
  );
}

/* ---------- 4 · Founder spotlight ---------- */
export function HeroFounder() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_45%,rgba(32,56,120,0.8),transparent_55%)]" />
      <div className="wrap grid min-h-[100svh] items-center gap-12 pb-16 pt-36 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Rise d={0.2}><Kicker /></Rise>
          <h1 className="display mt-6 text-[clamp(50px,6.4vw,108px)] leading-[0.92]">
            <MaskLines delay={0.4} lines={["Built around", <Athlete key="a" className="text-[0.88em]" />]} />
          </h1>
          <Rise d={1} className="mt-7 max-w-[44ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-alabaster/80">{TAG}</Rise>
          <Rise d={1.15}><Ctas className="mt-10" /></Rise>
          <Rise d={1.3} className="mt-12 flex items-center gap-4 border-t border-white/15 pt-6">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-gold font-sport text-[13px] font-bold italic text-gold">SS</span>
            <p className="text-sm leading-snug text-slate">Every athlete works directly with<br /><span className="font-sport text-[15px] uppercase italic tracking-[0.12em] text-white">Shaheed Samuel</span> · NFLPA Certified Contract Advisor</p>
          </Rise>
        </div>
        <motion.figure className="relative mx-auto aspect-[3/4] w-full max-w-[460px]" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.3 }}>
          <div className="absolute -inset-3 rounded-t-[260px] border border-gold/60" />
          <div className="absolute inset-0 overflow-hidden rounded-t-[240px] bg-carbon">
            <Image src="/img/shaheed-samuel-portrait.webp" alt="Shaheed Samuel, founder of Infinity Athletic Group" fill priority sizes="460px" className="object-cover" style={{ objectPosition: "50% 18%" }} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,22,51,0.9))]" />
          </div>
          <figcaption className="absolute -left-6 bottom-10 rounded-xl bg-gold px-5 py-4 font-sport uppercase italic text-white shadow-2xl">
            <span className="block text-[11px] tracking-[0.25em] text-white/80">Founder &amp; Agent</span>
            <span className="text-[20px] font-bold">Shaheed Samuel</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

/* ---------- 5 · Bento grid ---------- */
export function HeroBento() {
  const t = "relative overflow-hidden rounded-3xl border border-white/10";
  return (
    <section className="relative isolate min-h-[100svh] bg-obsidian pb-10 pt-32">
      <div className="wrap grid gap-3 md:grid-cols-4 md:grid-rows-[minmax(0,1.25fr)_minmax(0,1fr)] md:[height:calc(100svh-170px)] md:min-h-[600px]">
        <Rise d={0.1} className={`${t} flex flex-col justify-between bg-carbon p-8 md:col-span-2 md:p-10`} y={24}>
          <Kicker />
          <div>
            <h1 className="display text-[clamp(46px,5.2vw,92px)] leading-[0.92]">Built around<br /><Athlete className="text-[0.9em]" /></h1>
            <p className="mt-5 max-w-[42ch] text-[clamp(15px,1.1vw,17px)] text-alabaster/75">{TAG}</p>
          </div>
        </Rise>
        <Rise d={0.2} className={`${t} min-h-[260px] md:col-span-2`} y={24}>
          <HeroVideo tint={0.35} />
          <span className="absolute bottom-6 left-6 font-sport text-[12px] uppercase italic tracking-[0.3em] text-white">Your career. Mapped.</span>
        </Rise>
        <Rise d={0.3} className={`${t} min-h-[220px]`} y={24}>
          <Image src="/img/dunbar-signing.webp" alt="" fill sizes="25vw" className="object-cover" style={{ objectPosition: "50% 35%" }} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(10,22,51,0.9))]" />
          <span className="absolute bottom-5 left-5 font-sport text-[12px] uppercase italic tracking-[0.2em] text-white">Representation &amp; Contracts</span>
        </Rise>
        <Rise d={0.35} className={`${t} flex flex-col justify-between bg-gold p-7`} y={24}>
          <span className="font-sport text-[12px] uppercase italic tracking-[0.25em] text-white/85">Certified</span>
          <span className="font-sport text-[clamp(44px,4vw,64px)] font-extrabold uppercase italic leading-none text-white">NFLPA</span>
          <span className="text-sm text-white/85">Contract advisor on every deal.</span>
        </Rise>
        <Rise d={0.4} className={`${t} flex flex-col justify-between bg-white p-7 text-obsidian`} y={24}>
          <span className="font-sport text-[12px] uppercase italic tracking-[0.25em] text-gold">Four pillars</span>
          <ul className="space-y-1.5 font-sport text-[17px] font-semibold uppercase italic">
            {["Contracts", "Brand & NIL", "Community", "Wealth"].map((x, i) => <li key={x}><span className="mr-2 text-gold">0{i + 1}</span>{x}</li>)}
          </ul>
        </Rise>
        <Rise d={0.45} className={`${t} flex flex-col justify-between bg-carbon p-7`} y={24}>
          <span className="font-sport text-[12px] uppercase italic tracking-[0.25em] text-slate">Start here</span>
          <p className="display text-[30px] leading-tight">Ready for the next level?</p>
          <InquiryLink />
        </Rise>
      </div>
    </section>
  );
}
function InquiryLink() {
  const { openInquiry } = useInquiry();
  return (
    <button onClick={() => openInquiry({ type: "Representation" })} className="group inline-flex items-center justify-between rounded-full bg-gold px-5 py-3 text-sm font-medium text-white hover:bg-gold-soft">
      Seek Representation <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </button>
  );
}

/* ---------- 6 · Logo spotlight ---------- */
export function HeroSpotlight() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-obsidian">
      <Image src="/img/stadium-night.webp" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-30 grayscale" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_55%_at_50%_42%,rgba(32,56,120,0.55),rgba(10,22,51,0.97)_70%)]" />
      {/* light beams */}
      <motion.div aria-hidden className="absolute left-1/2 top-[-10%] -z-10 h-[90%] w-[70vw] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_160deg,rgba(255,255,255,0.10)_175deg,rgba(255,255,255,0.16)_180deg,rgba(255,255,255,0.10)_185deg,transparent_200deg)]"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }} />
      <div className="wrap flex flex-col items-center pb-16 pt-36 text-center">
        <motion.div className="rounded-[28px] bg-white px-8 pb-5 pt-6 shadow-[0_0_120px_rgba(232,24,40,0.35)]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease, delay: 0.2 }}>
          <Image src="/brand/iag-logo-original.webp" alt="Infinity Athletic Group" width={960} height={805} priority className="h-auto w-[170px] sm:w-[210px]" />
          <p className="mt-2 font-sport text-[10px] font-medium uppercase italic tracking-[0.48em] text-gold">— Sports Agency —</p>
        </motion.div>
        <h1 className="display mt-12 text-[clamp(48px,6.4vw,104px)] leading-[0.92]">
          <MaskLines delay={0.7} lines={[<span key="b">Built around <Athlete className="text-[0.88em]" /></span>]} />
        </h1>
        <Rise d={1.2} className="mt-6 max-w-[50ch] text-[clamp(16px,1.3vw,19px)] text-alabaster/75">{TAG}</Rise>
        <Rise d={1.35}><Ctas className="mt-9 justify-center" /></Rise>
        <motion.div aria-hidden className="mt-14 h-px w-[min(640px,80vw)] bg-[linear-gradient(90deg,transparent,#e81828,transparent)]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.4, ease, delay: 1.4 }} />
      </div>
    </section>
  );
}

/* ---------- 7 · Four-pillar panels ---------- */
const PANELS = [
  { n: "01", t: "Contracts", img: "/img/dunbar-signing.webp", pos: "50% 35%" },
  { n: "02", t: "Brand & NIL", img: "/img/brand-campaign.webp", pos: "50% 25%" },
  { n: "03", t: "Community", img: "/img/line-under-lights.webp", pos: "55% 55%" },
  { n: "04", t: "Wealth", img: "/img/concierge-advisor.webp", pos: "40% 40%" },
];
export function HeroPanels() {
  return (
    <section className="relative isolate grid min-h-[100svh] overflow-hidden bg-obsidian lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <div className="wrap flex flex-col justify-center pb-16 pt-36 lg:!pr-12">
        <Rise d={0.2}><Kicker /></Rise>
        <h1 className="display mt-6 text-[clamp(50px,6vw,104px)] leading-[0.92]">
          <MaskLines delay={0.4} lines={["Built around", <Athlete key="a" className="text-[0.88em]" />]} />
        </h1>
        <Rise d={1} className="mt-7 max-w-[42ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-alabaster/80">{TAG}</Rise>
        <Rise d={1.15}><Ctas className="mt-10" /></Rise>
      </div>
      <div className="group/p flex h-[60vh] gap-2 p-2 lg:h-auto lg:p-3 lg:pt-28">
        {PANELS.map((p, i) => (
          <motion.a key={p.n} href="/#what-we-do" className="group relative flex-1 overflow-hidden rounded-2xl transition-[flex] duration-700 ease-out hover:flex-[2.4]"
            initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.12 }}>
            <Image src={p.img} alt="" fill sizes="25vw" className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" style={{ objectPosition: p.pos }} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,51,0.1)_30%,rgba(10,22,51,0.92))] transition-opacity duration-700 group-hover:opacity-60" />
            <div className="absolute inset-0 bg-steel opacity-60 mix-blend-color transition-opacity duration-700 group-hover:opacity-0" />
            <span className="absolute left-5 top-5 font-sport text-[13px] font-bold italic text-gold">{p.n}</span>
            <span className="absolute bottom-6 left-5 origin-bottom-left whitespace-nowrap font-sport text-[clamp(16px,1.4vw,22px)] font-bold uppercase italic text-white">{p.t}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 8 · Broadcast ---------- */
export function HeroBroadcast() {
  const items = ["NFLPA Certified", "Contract Negotiation", "NIL & Endorsements", "Pre-Draft Training", "Community & Legacy", "Wealth & Tax Planning", "24/7 Concierge"];
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-obsidian">
      <HeroVideo tint={0.5} className="-z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.03)_0_1px,transparent_1px_3px)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,22,51,0.85),transparent_70%)]" />
      <div className="wrap flex flex-1 flex-col justify-end pb-10 pt-36">
        <Rise d={0.2} className="mb-4 flex items-center gap-3">
          <span className="flex items-center gap-2 rounded-sm bg-gold px-2.5 py-1 font-sport text-[11px] font-bold uppercase italic tracking-[0.2em] text-white"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />Live</span>
          <Kicker className="!text-white/80">Sports Agency · Miami</Kicker>
        </Rise>
        {/* lower-third graphic */}
        <motion.div className="max-w-[920px] overflow-hidden" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1, ease, delay: 0.4 }}>
          <div className="bg-white px-7 py-5 text-obsidian sm:px-10">
            <h1 className="font-sport text-[clamp(40px,6vw,96px)] font-extrabold uppercase italic leading-[0.95] tracking-[-0.01em]">Built around <span className="text-gold">the athlete.</span></h1>
          </div>
          <div className="flex items-center gap-6 bg-gold px-7 py-3 sm:px-10">
            <p className="text-[clamp(14px,1.1vw,17px)] text-white">{TAG}</p>
          </div>
        </motion.div>
        <Rise d={1.1}><Ctas className="mt-8" /></Rise>
      </div>
      {/* ticker */}
      <div className="flex h-12 items-center overflow-hidden border-t border-white/15 bg-carbon/95">
        <span className="z-10 flex h-full items-center bg-gold px-5 font-sport text-[12px] font-bold uppercase italic tracking-[0.2em] text-white">IAG</span>
        <div className="flex w-max" style={{ animation: "marquee 38s linear infinite" }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {items.map((x) => <span key={x} className="whitespace-nowrap px-8 font-sport text-[13px] uppercase italic tracking-[0.18em] text-white/85"><span className="mr-8 text-gold">◆</span>{x}</span>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 9 · Swiss poster ---------- */
export function HeroSwiss() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian">
      {/* grid lines */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%]" />
      <div className="grid min-h-[100svh] lg:grid-cols-12">
        <div className="relative flex flex-col justify-between px-[4vw] pb-12 pt-36 lg:col-span-7">
          <Rise d={0.2} className="flex items-start justify-between">
            <Kicker />
            <span className="font-mono text-[11px] tracking-[0.2em] text-slate">EST. MIAMI</span>
          </Rise>
          <div>
            <h1 className="font-sport font-extrabold uppercase italic leading-[0.86] tracking-[-0.02em]">
              <MaskLines delay={0.3} lines={[
                <span key="1" className="block text-[clamp(56px,8.4vw,150px)] text-white">Built</span>,
                <span key="2" className="block text-[clamp(56px,8.4vw,150px)] text-white">around</span>,
                <span key="3" className="block text-[clamp(56px,8.4vw,150px)] text-gold">the athlete.</span>,
              ]} />
            </h1>
            <Rise d={1.1} className="mt-8 grid max-w-[720px] gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-[40ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-alabaster/80">{TAG}</p>
              <Ctas />
            </Rise>
          </div>
        </div>
        <motion.div className="relative min-h-[50vh] bg-gold lg:col-span-5" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.2, ease, delay: 0.1 }}>
          <Image src="/img/sprint-start.webp" alt="" fill priority sizes="42vw" className="object-cover opacity-90 mix-blend-multiply grayscale" style={{ objectPosition: "45% 30%" }} />
          <span aria-hidden className="absolute -bottom-[0.12em] right-6 font-sport text-[clamp(140px,17vw,280px)] font-extrabold italic leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.9)]">IAG</span>
          <div className="absolute left-8 top-36 space-y-1 font-sport text-[13px] font-semibold uppercase italic tracking-[0.2em] text-white">
            {["01 Contracts", "02 Brand", "03 Legacy", "04 Wealth"].map((x) => <p key={x}>{x}</p>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- 10 · Career blueprint ---------- */
export function HeroBlueprint() {
  const steps = [
    { t: "Pre-draft training", d: "Speed, strength & combine prep" },
    { t: "Contract negotiation", d: "NFLPA-certified representation" },
    { t: "Brand & NIL deals", d: "Endorsements built to last" },
    { t: "Wealth & life after", d: "Tax, entities & transition" },
  ];
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden bg-obsidian">
      {/* blueprint grid */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_50%,rgba(32,56,120,0.7),transparent_60%)]" />
      {/* runner line-art */}
      <motion.svg aria-hidden viewBox={RUNNER_VIEWBOX} className="absolute right-[-6%] top-1/2 -z-10 w-[62%] -translate-y-1/2 overflow-visible">
        <motion.path d={RUNNER_PATH} fill="none" stroke="#e81828" strokeOpacity="0.55" strokeWidth={3} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.6, ease: "easeInOut", delay: 0.3 }} />
        <path d={RUNNER_PATH} fill="#fff" fillOpacity="0.035" />
      </motion.svg>
      <div className="wrap grid min-h-[100svh] items-center gap-14 pb-16 pt-36 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Rise d={0.2}><Kicker /></Rise>
          <h1 className="display mt-6 text-[clamp(50px,6.6vw,112px)] leading-[0.92]">
            <MaskLines delay={0.4} lines={["Built around", <Athlete key="a" className="text-[0.88em]" />]} />
          </h1>
          <Rise d={1} className="mt-7 max-w-[44ch] text-[clamp(16px,1.3vw,19px)] leading-relaxed text-alabaster/80">{TAG}</Rise>
          <Rise d={1.15}><Ctas className="mt-10" /></Rise>
        </div>
        <motion.div className="rounded-3xl border border-white/15 bg-white/[0.06] p-7 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0, y: 40, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.3, ease, delay: 0.6 }}>
          <div className="flex items-center justify-between">
            <p className="font-sport text-[12px] uppercase italic tracking-[0.28em] text-slate">Your career blueprint</p>
            <span className="rounded-full bg-gold/15 px-3 py-1 font-sport text-[11px] font-semibold uppercase italic tracking-[0.15em] text-gold">IAG</span>
          </div>
          <ol className="mt-7 space-y-5">
            {steps.map((s, i) => (
              <motion.li key={s.t} className="flex items-start gap-4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease, delay: 1.1 + i * 0.18 }}>
                <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${i < 3 ? "bg-gold text-white" : "border border-white/30 text-white/70"}`}>
                  {i < 3 ? <Check size={16} strokeWidth={3} /> : <span className="font-sport text-[12px] font-bold italic">04</span>}
                </span>
                <div className="flex-1 border-b border-white/10 pb-4">
                  <p className="font-sport text-[17px] font-semibold uppercase italic text-white">{s.t}</p>
                  <p className="mt-0.5 text-sm text-slate">{s.d}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-gold" initial={{ width: 0 }} animate={{ width: "75%" }} transition={{ duration: 1.6, ease, delay: 1.6 }} />
            </div>
            <span className="font-mono text-[11px] text-slate">On track</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
