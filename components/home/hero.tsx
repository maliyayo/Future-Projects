"use client";

/**
 * "Velocity" hero: a live motion piece built from the IAG flyer.
 * Layers (back → front): three navy duotone bands (athlete / video / athlete) split by white rules,
 * the red flyer wave, streaking speed lines, the traced running man (draw-on, stride loop, motion
 * trail, light sweep), the logo lockup + tagline, and an animated infinity scroll icon.
 */
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { RUNNER_PATH, RUNNER_VIEWBOX } from "@/lib/runner";
import { site } from "@/lib/site";
import { Magnetic, ease } from "../motion";
import { useInquiry } from "../inquiry";

const NAVY = "10,22,51";
const LOOP = "M50,25 C38,8 14,6 10,25 C6,44 38,42 50,25 C62,8 86,6 90,25 C94,44 62,42 50,25 Z";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  // pointer parallax
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  const runX = useTransform(sx, (v) => v * 26), runY = useTransform(sy, (v) => v * 16);
  const bgX = useTransform(sx, (v) => v * -14), bgY = useTransform(sy, (v) => v * -8);
  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  // scroll: runner sprints out to the right, copy lifts away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const exitX = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="vh-anim relative isolate min-h-[100svh] overflow-hidden bg-obsidian" aria-label="Introduction">
      {/* ---- background bands (flyer composition) ---- */}
      <motion.div className="absolute inset-[-3%] -z-30 grid grid-rows-[1fr_1fr_1fr]" style={reduce ? undefined : { x: bgX, y: bgY }} aria-hidden>
        <Band src="/img/quinton-1.webp" pos="60% 30%" delay={0.1} />
        <div className="relative overflow-hidden border-y-2 border-white/80">
          <video className="h-full w-full object-cover grayscale" autoPlay muted loop playsInline preload="auto" poster="/img/hero-wide-poster.webp">
            <source src="/video/hero-wide.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0" style={{ background: `rgba(${NAVY},0.72)` }} />
          <div className="absolute inset-0 bg-[#203878] mix-blend-color" />
        </div>
        <Band src="/img/rashad-2.webp" pos="40% 25%" delay={0.25} />
      </motion.div>
      <div className="absolute inset-0 -z-20" style={{ background: `linear-gradient(90deg, rgba(${NAVY},0.92) 0%, rgba(${NAVY},0.55) 45%, rgba(${NAVY},0.15) 100%)` }} aria-hidden />

      {/* ---- red wave (from the flyer) ---- */}
      <motion.svg aria-hidden viewBox="0 0 1000 700" preserveAspectRatio="none"
        className="absolute bottom-0 right-0 -z-10 h-[62%] w-[72%] sm:h-[70%] sm:w-[58%]"
        initial={reduce ? false : { clipPath: "inset(100% 0 0 100%)" }} animate={{ clipPath: "inset(0% 0 0 0%)" }} transition={{ duration: 1.3, ease, delay: 0.35 }}>
        <defs>
          <linearGradient id="vh-red" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#c8101f" /><stop offset="0.55" stopColor="#e81828" /><stop offset="1" stopColor="#ff3b47" />
          </linearGradient>
        </defs>
        <path d="M1000,120 C870,170 760,290 640,420 C520,550 380,640 150,700 L1000,700 Z" fill="url(#vh-red)" />
        <path d="M1000,40 C860,100 720,230 600,370 C480,510 330,620 60,700" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
      </motion.svg>

      {/* ---- speed lines ---- */}
      {!reduce && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {STREAKS.map((s, i) => (
            <span key={i} className="absolute right-[-30vw] block rounded-full"
              style={{ top: `${s.top}%`, width: `${s.w}vw`, height: s.h, background: s.red ? "linear-gradient(90deg,transparent,#e81828)" : "linear-gradient(90deg,transparent,rgba(255,255,255,0.9))", animation: `streak ${s.d}s linear ${s.delay}s infinite` }} />
          ))}
        </div>
      )}

      {/* ---- the running man ---- */}
      <motion.div aria-hidden className="pointer-events-none absolute bottom-[2%] right-[-4%] w-[92%] sm:bottom-[10%] sm:right-[3%] sm:w-[52%] lg:w-[46%]"
        style={reduce ? undefined : { x: exitX, scale: exitScale }}>
        <motion.div style={reduce ? undefined : { x: runX, y: runY }}>
          <div style={reduce ? undefined : { animation: "stride 0.62s ease-in-out infinite" }}>
            <Runner reduce={!!reduce} />
          </div>
        </motion.div>
      </motion.div>

      {/* ---- copy ---- */}
      <motion.div className="wrap relative flex min-h-[100svh] flex-col justify-center pb-[78vw] pt-28 sm:pb-24 sm:pt-32" style={reduce ? undefined : { y: copyY, opacity: copyFade }}>
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.92, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.2, ease, delay: 0.2 }}
          className="w-[min(560px,86vw)]">
          <h1 className="sr-only">Infinity Athletic Group: unboundedly formulating a blueprint for your professional athletic career and beyond.</h1>
          <Image src="/brand/iag-logo-dark.webp" alt="Infinity Athletic Group" width={904} height={751} priority sizes="(min-width:640px) 560px, 86vw" className="h-auto w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]" />
        </motion.div>
        <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1 }}
          className="mt-8 max-w-[34ch] font-sport text-[clamp(17px,1.7vw,24px)] font-medium uppercase leading-[1.35] tracking-[0.08em] text-white [font-stretch:110%]">
          Unboundedly formulating a blueprint for your professional athletic career and beyond.
        </motion.p>
        <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.2 }} className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Link href="/#roster" className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 font-sport text-[15px] font-semibold uppercase tracking-[0.08em] text-white shadow-[0_12px_30px_-10px_rgba(232,24,40,0.8)] transition-colors hover:bg-gold-soft">
              Explore the Roster <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <button onClick={() => openInquiry({ type: "Representation" })} className="inline-flex items-center gap-3 rounded-full border-2 border-white/80 px-7 py-[14px] font-sport text-[15px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-white hover:text-obsidian">
              Partner With IAG
            </button>
          </Magnetic>
        </motion.div>
        <motion.a href={`mailto:${site.email}`} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 inline-flex items-center gap-3 self-start font-sport text-sm uppercase tracking-[0.14em] text-white/85 hover:text-white">
          <Mail size={16} className="text-gold" /> Email us today · <span className="normal-case tracking-normal">{site.email}</span>
        </motion.a>
      </motion.div>

      {/* ---- animated infinity icon / scroll cue ---- */}
      <Link href="/#impact" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex" aria-label="Scroll to learn more">
        <InfinityIcon reduce={!!reduce} />
        <span className="font-sport text-[10px] uppercase tracking-[0.3em] text-white/70">Scroll</span>
      </Link>
    </section>
  );
}

function Band({ src, pos, delay }: { src: string; pos: string; delay: number }) {
  return (
    <div className="relative overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay }}>
        <div className="absolute inset-0" style={{ animation: "pan-slow 24s ease-in-out infinite alternate" }}>
          <Image src={src} alt="" fill priority sizes="100vw" className="object-cover grayscale" style={{ objectPosition: pos }} />
        </div>
      </motion.div>
      <div className="absolute inset-0" style={{ background: `rgba(${NAVY},0.62)` }} />
      <div className="absolute inset-0 bg-[#203878] mix-blend-color" />
    </div>
  );
}

function Runner({ reduce }: { reduce: boolean }) {
  return (
    <svg viewBox={RUNNER_VIEWBOX} className="h-auto w-full overflow-visible">
      <defs>
        <linearGradient id="vh-sheen" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          {!reduce && <animateTransform attributeName="gradientTransform" type="translate" from="-1 0" to="1.4 0" dur="3.2s" begin="2.4s" repeatCount="indefinite" />}
        </linearGradient>
        <clipPath id="vh-runner-clip"><path d={RUNNER_PATH} /></clipPath>
        <filter id="vh-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="18" /></filter>
      </defs>
      {/* motion trail: red ghosts behind */}
      {!reduce && [0.32, 0.18, 0.09].map((o, i) => (
        <motion.g key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 + i * 0.1, duration: 0.8 }}>
          <path d={RUNNER_PATH} fill="#e81828" fillOpacity={o} transform={`translate(${-(i + 1) * 70},${(i + 1) * 6})`}
            style={{ animation: `ghost ${0.62 + i * 0.05}s ease-in-out infinite` }} />
        </motion.g>
      ))}
      {/* soft glow */}
      <motion.path d={RUNNER_PATH} fill="#fff" filter="url(#vh-glow)" initial={{ opacity: 0 }} animate={{ opacity: 0.35 }} transition={{ delay: 1.4, duration: 1 }} />
      {/* draw-on outline, then fill */}
      <motion.path d={RUNNER_PATH} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0, opacity: 1 }} animate={{ pathLength: 1, opacity: 0 }}
        transition={{ pathLength: { duration: 1.6, ease: "easeInOut", delay: 0.5 }, opacity: { delay: 2.3, duration: 0.4 } }} />
      <motion.path d={RUNNER_PATH} fill="#fff" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.7, duration: 0.7 }} />
      {/* light sweep across the body */}
      <rect width="100%" height="100%" fill="url(#vh-sheen)" clipPath="url(#vh-runner-clip)" opacity="0.55" />
    </svg>
  );
}

function InfinityIcon({ reduce }: { reduce: boolean }) {
  return (
    <span className="relative block h-7 w-14">
      <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
        <path d={LOOP} stroke="#fff" strokeOpacity="0.35" strokeWidth="4" />
        <motion.path d={LOOP} stroke="#fff" strokeWidth="4" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.8, ease: "easeInOut" }} />
      </svg>
      {!reduce && (
        <span className="absolute left-0 top-0 block h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_12px_3px_rgba(232,24,40,0.8)]"
          style={{ offsetPath: `path("${LOOP.replace(/[\d.]+/g, (n) => String(+n * 0.56))}")`, animation: "orbit 2.4s linear infinite" }} />
      )}
    </span>
  );
}

const STREAKS = [
  { top: 22, w: 26, h: 2, d: 1.6, delay: 0.2, red: false },
  { top: 31, w: 40, h: 3, d: 1.2, delay: 0.9, red: true },
  { top: 44, w: 18, h: 1, d: 1.9, delay: 0.4, red: false },
  { top: 52, w: 34, h: 2, d: 1.4, delay: 1.3, red: false },
  { top: 61, w: 46, h: 4, d: 1.1, delay: 0.6, red: true },
  { top: 70, w: 22, h: 2, d: 1.7, delay: 1.8, red: false },
  { top: 78, w: 30, h: 3, d: 1.3, delay: 0.1, red: true },
  { top: 86, w: 16, h: 1, d: 2.0, delay: 1.1, red: false },
];
