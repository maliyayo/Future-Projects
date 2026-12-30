"use client";

/**
 * Four layouts for a stand-alone client roster page (client review at /preview/roster).
 * Remove the unused layouts once one is chosen.
 */
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { athletes, type Athlete } from "@/lib/athletes";
import { MaskLines, Reveal, ease } from "./motion";
import { useInquiry } from "./inquiry";

/* ---------- shared ---------- */

export function RosterHeader() {
  return (
    <section className="relative isolate overflow-hidden bg-obsidian pb-16 pt-40 sm:pb-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_0%,rgba(32,56,120,0.6),transparent_60%)]" />
      <div className="wrap flex flex-wrap items-end justify-between gap-10">
        <div>
          <p className="mb-6 font-sport text-[13px] font-medium uppercase italic tracking-[0.32em] text-gold">The Roster · Client Results</p>
          <h1 className="display text-[clamp(52px,8vw,128px)]">
            <MaskLines delay={0.2} lines={["Proven on", <em key="e" className="text-gold">Sundays.</em>]} />
          </h1>
        </div>
        <Reveal delay={0.3} className="max-w-md text-lg leading-relaxed text-slate">
          Two IAG clients, two very different roads to the NFL: an undrafted receiver who became a starting cornerback, and a national champion who rewrote Florida State&apos;s record book.
        </Reveal>
      </div>
    </section>
  );
}

function NextCta() {
  const { openInquiry } = useInquiry();
  return (
    <section className="bg-obsidian pb-28 pt-6">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-gold px-8 py-14 sm:px-14">
          <span aria-hidden className="pointer-events-none absolute -right-6 -top-10 font-sport text-[220px] font-extrabold italic leading-none text-white/10">NEXT</span>
          <p className="font-sport text-[13px] uppercase italic tracking-[0.3em] text-white/80">Your road starts here</p>
          <h2 className="display mt-4 max-w-[16ch] text-[clamp(38px,4.6vw,68px)] leading-[0.95] text-white">The next name on this page could be yours.</h2>
          <button onClick={() => openInquiry({ type: "Representation" })}
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-medium text-obsidian transition-colors hover:bg-obsidian hover:text-white">
            Seek Representation <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

function Stats({ a, className = "" }: { a: Athlete; className?: string }) {
  return (
    <dl className={`grid grid-cols-3 divide-x divide-white/10 ${className}`}>
      {a.highlights.map((h) => (
        <div key={h.label} className="px-5 first:pl-0">
          <dt className="sr-only">{h.label}</dt>
          <dd className="font-sport text-[clamp(24px,2.4vw,34px)] font-bold text-white">{h.value}</dd>
          <dd className="mt-1 text-xs leading-snug text-slate">{h.label}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- A · Showcase cards (current cards, plus an open "your name here" card) ---------- */
export function RosterCards() {
  const { openInquiry } = useInquiry();
  return (
    <>
      <RosterHeader />
      <section className="bg-obsidian pb-20">
        <div className="wrap grid gap-6 lg:grid-cols-2">
          {athletes.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.12} className="h-full">
              <Link href={`/athletes/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.06] transition duration-500 hover:-translate-y-1.5 hover:border-white/20">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={a.portrait} alt={a.portraitAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover brightness-[0.78] saturate-[0.5] transition-transform duration-[1200ms] group-hover:scale-[1.06]" style={{ objectPosition: a.heroFocus }} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,22,51,0.35),rgba(10,22,51,0.55)_45%,#0a1633)]" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">{a.position.split(" · ")[0]} · {a.teamShort}</span>
                  <div className="absolute inset-x-8 bottom-7">
                    <h2 className="font-sport text-[clamp(34px,3.6vw,54px)] font-bold uppercase italic leading-none text-white">{a.first} {a.last}</h2>
                    <span className="mt-3 block h-[3px] w-14 rounded-full bg-gold" />
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/80">{a.hook}</p>
                  </div>
                </div>
                <Stats a={a} className="border-b border-white/[0.06] px-8 py-6" />
                <div className="flex items-center justify-between px-8 py-5">
                  <span className="text-sm text-slate">{a.college}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-white group-hover:bg-gold-soft">View Profile <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="lg:col-span-2">
            <button onClick={() => openInquiry({ type: "Representation" })}
              className="group flex w-full flex-wrap items-center justify-between gap-6 rounded-[28px] border-2 border-dashed border-white/20 px-8 py-10 text-left transition-colors hover:border-gold">
              <span className="flex items-center gap-6">
                <span className="grid h-16 w-16 place-items-center rounded-full border border-gold text-gold transition-colors group-hover:bg-gold group-hover:text-white"><Plus size={26} /></span>
                <span>
                  <span className="block font-sport text-[clamp(26px,2.6vw,40px)] font-bold uppercase italic leading-none text-white">Your name here</span>
                  <span className="mt-2 block text-slate">Prospects and pros: tell Shaheed about your game.</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-white">Seek Representation <ArrowRight size={18} /></span>
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ---------- B · Editorial rows ---------- */
export function RosterEditorial() {
  return (
    <>
      <RosterHeader />
      <section className="bg-obsidian pb-20">
        <div className="wrap space-y-24">
          {athletes.map((a, i) => (
            <article key={a.slug} className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal className="relative aspect-[16/11] overflow-hidden rounded-[24px]">
                <Image src={a.portrait} alt={a.portraitAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: a.heroFocus }} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(10,22,51,0.7))]" />
                <span className="absolute bottom-4 right-6 font-sport text-[96px] font-extrabold italic leading-none text-white/25">{a.number}</span>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="font-sport text-[13px] uppercase italic tracking-[0.28em] text-gold">{a.index} · {a.position}</p>
                <h2 className="mt-4 font-sport text-[clamp(44px,5vw,80px)] font-extrabold uppercase italic leading-[0.9] text-white">{a.first}<br />{a.last}</h2>
                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-alabaster/80">{a.dek}</p>
                <Stats a={a} className="mt-8 border-y border-white/10 py-6" />
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link href={`/athletes/${a.slug}`} className="group inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-medium text-white hover:bg-gold-soft">
                    Read {a.first}&apos;s story <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-sm text-slate">{a.college} · {a.team}</span>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <NextCta />
    </>
  );
}

/* ---------- C · Road to the NFL (timeline) ---------- */
export function RosterTimeline() {
  return (
    <>
      <RosterHeader />
      <section className="bg-obsidian pb-20">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          {athletes.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.12} className="overflow-hidden rounded-[28px] border border-white/10 bg-carbon">
              <div className="relative h-56 overflow-hidden">
                <Image src={a.portrait} alt={a.portraitAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover brightness-75 saturate-[0.6]" style={{ objectPosition: a.heroFocus }} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,30,68,0.2),#0f1e44)]" />
                <div className="absolute inset-x-8 bottom-5">
                  <p className="font-sport text-[12px] uppercase italic tracking-[0.28em] text-gold">{a.position.split(" · ")[0]} · {a.teamShort}</p>
                  <h2 className="mt-2 font-sport text-[clamp(32px,3.2vw,48px)] font-extrabold uppercase italic leading-none text-white">{a.first} {a.last}</h2>
                </div>
              </div>
              <div className="px-8 pb-8 pt-6">
                <p className="font-sport text-[12px] uppercase italic tracking-[0.28em] text-slate">Road to the NFL</p>
                <ol className="relative mt-6 space-y-6 border-l border-white/15 pl-7">
                  {a.timeline.slice(0, 5).map((m) => (
                    <li key={m.title} className="relative">
                      <span className={`absolute -left-[33px] top-1 h-3 w-3 rounded-full ring-4 ring-carbon ${m.era === "pro" ? "bg-gold" : "bg-white/60"}`} />
                      <p className="font-mono text-[11px] tracking-[0.15em] text-gold">{m.year}</p>
                      <p className="mt-1 font-sport text-[17px] font-semibold uppercase italic text-white">{m.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate">{m.body}</p>
                    </li>
                  ))}
                </ol>
                <Link href={`/athletes/${a.slug}`} className="group mt-8 inline-flex items-center gap-2 font-sport text-[14px] font-semibold uppercase italic tracking-[0.14em] text-gold">
                  Full career story <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <NextCta />
    </>
  );
}

/* ---------- D · Index list with photo reveal on hover ---------- */
export function RosterIndex() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <>
      <RosterHeader />
      <section className="bg-obsidian pb-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <ul className="border-t border-white/15">
            {athletes.map((a, i) => (
              <li key={a.slug} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                <Link href={`/athletes/${a.slug}`} className="group block border-b border-white/15 py-10 transition-colors">
                  <div className="flex items-baseline justify-between gap-6">
                    <span className="font-mono text-[12px] text-slate">{a.index}</span>
                    <h2 className="flex-1 font-sport text-[clamp(40px,5.4vw,88px)] font-extrabold uppercase italic leading-[0.9] text-white/90 transition-colors group-hover:text-gold">{a.first} {a.last}</h2>
                    <ArrowUpRight className="shrink-0 text-slate transition-all duration-500 group-hover:rotate-45 group-hover:text-gold" size={34} />
                  </div>
                  <div className="mt-5 grid gap-6 pl-10">
                    <p className="max-w-[60ch] text-slate">{a.hook}</p>
                    <Stats a={a} className="max-w-[520px]" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[24px] bg-carbon">
              <AnimatePresence mode="popLayout">
                {(() => { const a = athletes[hover ?? 0]; return (
                  <motion.div key={a.slug} className="absolute inset-0" initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.1 }} animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }}>
                    <Image src={a.altImage} alt={a.altImageAlt} fill sizes="35vw" className="object-cover" style={{ objectPosition: "50% 30%" }} />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(10,22,51,0.9))]" />
                    <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                      <span className="font-sport text-[13px] uppercase italic tracking-[0.22em] text-white">{a.position.split(" · ")[0]} · {a.teamShort}</span>
                      <span className="font-sport text-[90px] font-extrabold italic leading-none text-gold">{a.number}</span>
                    </div>
                  </motion.div>
                ); })()}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
      <NextCta />
    </>
  );
}
