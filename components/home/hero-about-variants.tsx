"use client";

/**
 * Hero concepts that feature IAG's "About" statement (client copy, verbatim).
 * Preview-only until the client picks one; see /preview/hero.
 */
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { MaskLines, Magnetic, Reveal, ease } from "../motion";
import { useInquiry } from "../inquiry";

export const ABOUT = {
  lead: "Infinity Athletic Group (IAG)",
  s1: "is a sports agency that strives to deliver an unparalleled relationship with our clients.",
  s2: "With over a decade of negotiating and business experience, IAG provides athletes with strategic long term career plans to assist them on and off the field without ever compromising our ethical standards.",
  s3: "Our success lies in the fact that we distinctively separate ourselves from the competition by offering personalized attention, because we understand that each athlete is different.",
  s4: "IAG's sophisticated and professional team will ensure that you have a successful athletic career and beyond.",
  s5: "There aren't any barriers that we are not willing to challenge to achieve the highest level of success for you, which is why IAG is the leading sports agency in the industry.",
};
const FULL = [ABOUT.s2, ABOUT.s3, ABOUT.s4, ABOUT.s5].join(" ");

const Video = ({ className = "" }: { className?: string }) => (
  <video className={`h-full w-full object-cover ${className}`} autoPlay muted loop playsInline preload="auto" poster="/img/hero-wide-poster.webp" aria-hidden>
    <source src="/video/hero-wide.mp4" type="video/mp4" />
  </video>
);

function Ctas() {
  const { openInquiry } = useInquiry();
  return (
    <div className="flex flex-wrap gap-3">
      <Magnetic>
        <Link href="/#roster" className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-medium text-white transition-colors hover:bg-gold-soft">
          Explore the Roster <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
        </Link>
      </Magnetic>
      <Magnetic>
        <button onClick={() => openInquiry({ type: "Representation" })} className="inline-flex items-center gap-3 rounded-full border border-alabaster/30 px-7 py-4 text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-obsidian">
          Partner With IAG
        </button>
      </Magnetic>
    </div>
  );
}

/* F · Statement + lede: the name as a monumental headline, the paragraph as a two-column lede. */
export function HeroStatement() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-obsidian" aria-label="Introduction">
      <div className="absolute inset-0 -z-20"><Video /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,51,0.55),rgba(10,22,51,0.97)_78%)]" />
      <div className="wrap pb-16 pt-40">
        <h1 className="display text-[clamp(48px,8.2vw,140px)]">
          <MaskLines delay={0.3} lines={["Infinity Athletic", <>Group <span className="text-gold">(IAG)</span></>]} />
        </h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.8 }}
          className="mt-6 max-w-3xl font-serif text-[clamp(24px,2.4vw,36px)] italic leading-snug text-alabaster">
          {ABOUT.s1.charAt(0).toUpperCase() + ABOUT.s1.slice(1)}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.1 }}
          className="mt-10 max-w-6xl gap-12 border-t hairline pt-8 text-[15px] leading-[1.75] text-alabaster/75 md:columns-2">
          <p className="mb-4 break-inside-avoid">{ABOUT.s2}</p>
          <p className="mb-4 break-inside-avoid">{ABOUT.s3}</p>
          <p className="mb-4 break-inside-avoid">{ABOUT.s4}</p>
          <p className="break-inside-avoid">{ABOUT.s5}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.9, ease }} className="mt-10"><Ctas /></motion.div>
      </div>
    </section>
  );
}

/* G · Scroll-reveal manifesto: short hero, then the full statement lights up word by word as you scroll. */
export function HeroManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const text = `${ABOUT.lead} ${ABOUT.s1} ${FULL}`;
  const words = text.split(" ");
  const gold = new Set(["unparalleled", "relationship", "decade", "personalized", "attention,", "ethical", "beyond.", "barriers"]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.15], [0.55, 0.18]);
  return (
    <div ref={ref} className="relative h-[260vh] bg-obsidian" aria-label="Introduction">
      <section className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div className="absolute inset-0" style={reduce ? { opacity: 0.2 } : { opacity: videoOpacity }}><Video /></motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgba(10,22,51,0.55),rgba(10,22,51,0.95))]" />
        <div className="wrap relative">
          <p className="eyebrow mb-8">About Infinity Athletic Group</p>
          <h1 className="font-serif text-[clamp(22px,2.6vw,40px)] font-medium leading-[1.32] text-alabaster">
            {words.map((w, i) => (
              <Word key={i} p={scrollYProgress} range={[0.04 + (i / words.length) * 0.8, 0.04 + ((i + 1) / words.length) * 0.8]} reduce={!!reduce}
                className={i < 4 ? "font-semibold text-alabaster" : gold.has(w.toLowerCase()) ? "text-gold" : ""}>{w}</Word>
            ))}
          </h1>
          <div className="mt-10 flex items-center justify-between"><Ctas /><span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate sm:flex">Keep scrolling <ArrowDown size={14} /></span></div>
        </div>
      </section>
    </div>
  );
}
function Word({ children, p, range, reduce, className = "" }: { children: string; p: MotionValue<number>; range: [number, number]; reduce: boolean; className?: string }) {
  const opacity = useTransform(p, range, [0.16, 1]);
  return <><motion.span className={className} style={reduce ? undefined : { opacity }}>{children}</motion.span>{" "}</>;
}

/* H · Headline + three proof cards: the first sentence leads, the rest becomes three scannable cards. */
export function HeroCards() {
  const cards = [
    { k: "Over a decade of experience", t: ABOUT.s2 },
    { k: "Personalized attention", t: `${ABOUT.s3} ${ABOUT.s4}` },
    { k: "No barriers", t: ABOUT.s5 },
  ];
  return (
    <section className="grain relative isolate overflow-hidden bg-obsidian pb-16 pt-36" aria-label="Introduction">
      <div className="absolute inset-0 -z-20 h-[78%]"><Video /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,51,0.5),rgba(10,22,51,0.85)_55%,#0a1633_78%)]" />
      <div className="wrap">
        <p className="eyebrow mb-6">{ABOUT.lead}</p>
        <h1 className="display max-w-[18ch] text-[clamp(44px,6.4vw,104px)]">
          <MaskLines delay={0.3} lines={["A sports agency built on", <span key="g" className="text-gold">unparalleled relationships.</span>]} />
        </h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }} className="mt-6 max-w-2xl text-lg text-alabaster/80">
          {ABOUT.lead} {ABOUT.s1}
        </motion.p>
        <div className="mt-8"><Ctas /></div>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => (
            <motion.article key={c.k} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.12, duration: 0.9, ease }}
              className="border hairline bg-carbon/80 p-7 backdrop-blur">
              <span className="mb-5 block h-px w-10 bg-gold" />
              <h2 className="text-lg font-semibold text-alabaster">{c.k}</h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-alabaster/70">{c.t}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* I · Glass card over video: a short headline left, the full statement in a frosted card right. */
export function HeroGlass() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-obsidian py-32" aria-label="Introduction">
      <div className="absolute inset-0 -z-20"><Video /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,22,51,0.85),rgba(10,22,51,0.35))]" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <p className="eyebrow mb-6">Miami · NFLPA Certified</p>
          <h1 className="display text-[clamp(48px,7vw,116px)]">
            <MaskLines delay={0.3} lines={["Unparalleled", <span key="g" className="text-gold">relationships.</span>]} />
          </h1>
          <div className="mt-10"><Ctas /></div>
        </div>
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 1.1, ease }}
          className="rounded-[28px] border border-white/15 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-2xl sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-alabaster">{ABOUT.lead}</h2>
          <p className="mt-4 text-[16px] leading-[1.75] text-alabaster/85">{ABOUT.s1} {FULL}</p>
        </motion.div>
      </div>
    </section>
  );
}

/* J · Rotating promise: a headline that cycles through the statement's four promises, full text beneath. */
export function HeroRotating() {
  const phrases = ["unparalleled relationships.", "a decade of negotiating.", "personalized attention.", "no barriers."];
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % phrases.length), 2600);
    return () => clearInterval(t);
  }, [reduce, phrases.length]);
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-obsidian" aria-label="Introduction">
      <div className="absolute inset-0 -z-20"><Video /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,22,51,0.45),rgba(10,22,51,0.96)_75%)]" />
      <div className="wrap pb-16 pt-40">
        <p className="eyebrow mb-6">{ABOUT.lead}</p>
        <h1 className="display text-[clamp(46px,7.4vw,124px)]">
          <span className="block">IAG means</span>
          <span className="relative block h-[2.1em] overflow-hidden sm:h-[1.05em]">
            <AnimatePresence mode="wait">
              <motion.span key={i} className="absolute left-0 top-0 block text-gold sm:whitespace-nowrap"
                initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.6, ease }}>
                {phrases[i]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>
        <div className="mt-10 grid gap-10 border-t hairline pt-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
          <p className="max-w-3xl text-[16px] leading-[1.75] text-alabaster/80"><strong className="text-alabaster">{ABOUT.lead}</strong> {ABOUT.s1} {FULL}</p>
          <Ctas />
        </div>
      </div>
    </section>
  );
}

/* K · Editorial split: athlete imagery left, the statement set like a magazine feature right. */
export function HeroEditorial() {
  return (
    <section className="relative grid min-h-[100svh] bg-paper pt-[84px] text-obsidian lg:grid-cols-[0.9fr_1.1fr]" aria-label="Introduction">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[84px] bg-obsidian" />
      <motion.div initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1.4, ease }} className="relative min-h-[46vh] overflow-hidden bg-obsidian">
        <Video />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(10,22,51,0.7))]" />
        <div className="absolute bottom-6 left-6 flex gap-2">
          {["/img/quinton-1.webp", "/img/rashad-1.webp"].map((s) => (
            <span key={s} className="relative block h-16 w-16 overflow-hidden rounded-full border-2 border-paper"><Image src={s} alt="" fill sizes="64px" className="object-cover" /></span>
          ))}
          <span className="self-center pl-2 text-sm text-paper">Proven on Sundays</span>
        </div>
      </motion.div>
      <div className="flex flex-col justify-center px-[clamp(16px,4vw,64px)] py-14">
        <p className="eyebrow mb-6 !text-gold-deep">Who we are</p>
        <h1 className="display text-[clamp(44px,5.6vw,92px)]">{ABOUT.lead}</h1>
        <Reveal as="p" className="mt-6 font-serif text-[clamp(22px,2vw,30px)] italic leading-snug text-obsidian/90">{ABOUT.s1.charAt(0).toUpperCase() + ABOUT.s1.slice(1)}</Reveal>
        <div className="mt-8 grid gap-4 text-[16px] leading-[1.75] text-obsidian/75">
          <p className="first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-[3.4em] first-letter:leading-[0.85] first-letter:text-gold-deep">{ABOUT.s2}</p>
          <p>{ABOUT.s3} {ABOUT.s4}</p>
          <p className="border-l-2 border-gold-deep pl-4 font-medium text-obsidian">{ABOUT.s5}</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/#roster" className="group inline-flex items-center gap-3 rounded-full bg-obsidian px-7 py-4 text-paper hover:bg-carbon">Explore the Roster <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </div>
    </section>
  );
}
