"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { athletes } from "@/lib/athletes";
import { MaskLines, Reveal } from "../motion";

export function Roster() {
  return (
    <section id="roster" className="relative scroll-mt-24 bg-obsidian py-28 sm:py-36">
      <div className="wrap">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow mb-6">The Roster</p>
            <h2 className="display text-[clamp(44px,6.5vw,104px)]">
              <MaskLines lines={["Proven on", <em key="e" className="text-gold">Sundays.</em>]} />
            </h2>
          </div>
          <Reveal className="max-w-md text-slate">
            Two IAG clients, two very different roads to the NFL: an undrafted receiver who became a starting cornerback, and a national champion who rewrote Florida State&apos;s record book.
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {athletes.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.12} className="h-full">
              <Link href={`/athletes/${a.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-carbon shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)]">
                {/* photo */}
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10]">
                  <Image src={a.portrait} alt={a.portraitAlt} fill sizes="(min-width:1024px) 50vw, 100vw"
                    className="object-cover saturate-[0.55] brightness-[0.82] transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                    style={{ objectPosition: a.heroFocus }} />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(32,56,120,0.42)_0%,rgba(16,30,72,0.55)_45%,rgba(10,22,51,0.94)_100%)]" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-[13px] font-medium text-white backdrop-blur-md">
                    {a.position.split(" · ")[0]} · {a.teamShort}
                  </span>
                  <div className="absolute inset-x-6 bottom-5 sm:inset-x-8 sm:bottom-7">
                    <h3 className="font-sport text-[clamp(34px,3.6vw,54px)] font-bold uppercase italic leading-none tracking-tight text-white">
                      {a.first} {a.last}
                    </h3>
                    <span className="mt-3 block h-[3px] w-14 rounded-full bg-gold" />
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/80">{a.hook}</p>
                  </div>
                </div>

                {/* stats */}
                <dl className="grid flex-1 grid-cols-3 divide-x divide-white/10 border-b border-white/10">
                  {a.highlights.map((h) => (
                    <div key={h.label} className="px-5 py-5 sm:px-8">
                      <dt className="sr-only">{h.label}</dt>
                      <dd className="font-sport text-[clamp(22px,2.2vw,30px)] font-bold text-white">{h.value}</dd>
                      <dd className="mt-1 text-xs leading-snug text-slate">{h.label}</dd>
                    </div>
                  ))}
                </dl>

                {/* footer */}
                <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
                  <span className="text-sm text-slate">{a.college}</span>
                  <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-white transition-colors group-hover:bg-gold-soft">
                    View Profile <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
