"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { athletes, type Athlete } from "@/lib/athletes";
import { MaskLines, Reveal } from "../motion";

function RosterHeader() {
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

/** Client roster: a full-width editorial row per athlete, photo alternating sides. */
export function RosterPage() {
  return (
    <>
      <RosterHeader />
      <section className="bg-obsidian pb-28 sm:pb-36">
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
    </>
  );
}
