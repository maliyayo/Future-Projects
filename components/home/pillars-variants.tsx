"use client";

/** Review-only: photo-free layouts for the homepage "What We Do" section. */
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, FileSignature, Megaphone, HeartHandshake, Landmark, Plus } from "lucide-react";
import { pillars } from "@/lib/pillars";
import { ease } from "../motion";

const icons = [FileSignature, Megaphone, HeartHandshake, Landmark];
const points = (i: number) => pillars[i].included.flatMap((g) => g.items).slice(0, 4);

function Intro({ dark }: { dark?: boolean }) {
  return (
    <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
      <div>
        <p className={`eyebrow mb-6 ${dark ? "" : "!text-gold-deep"}`}>What We Do</p>
        <h2 className="display text-[clamp(44px,6vw,96px)]">Four disciplines.<br /><em className={dark ? "text-gold" : "text-gold-deep"}>One blueprint.</em></h2>
      </div>
      <p className={`max-w-md lg:justify-self-end ${dark ? "text-slate" : "text-slate-dark"}`}>
        Most athletes juggle an agent, a publicist, an accountant and a lawyer who never talk to each other. At IAG every discipline answers to one plan, built around you.
      </p>
    </div>
  );
}

/* A: four white cards on a soft grey ground */
export function PillarsCards() {
  return (
    <section className="bg-[#f3f5fa] py-28 text-obsidian">
      <div className="wrap">
        <Intro />
        <div className="grid gap-5 md:grid-cols-2">
          {pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <Link key={p.n} href={`/pillars/${p.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-[24px] border border-obsidian/10 bg-white p-8 shadow-[0_20px_50px_-30px_rgba(10,22,51,0.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(10,22,51,0.5)] sm:p-10">
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                <div className="mb-8 flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-obsidian text-white"><Icon size={24} strokeWidth={1.6} /></span>
                  <span className="font-sport text-[44px] font-bold italic leading-none text-obsidian/10">{p.n}</span>
                </div>
                <h3 className="display text-[clamp(28px,2.6vw,38px)]">{p.title}</h3>
                <p className="mt-4 text-slate-dark">{p.lede}</p>
                <ul className="mt-7 grid gap-3 border-t border-obsidian/10 pt-6 sm:grid-cols-2">
                  {points(i).map((pt) => <li key={pt} className="flex gap-2.5 text-sm text-obsidian/80"><Check size={16} className="mt-0.5 shrink-0 text-gold-deep" />{pt}</li>)}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 font-sport text-sm font-semibold uppercase italic tracking-[0.06em] text-gold-deep">
                  Explore {p.short} <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* B: navy section, four columns divided by thin rules */
export function PillarsColumns() {
  return (
    <section className="bg-obsidian py-28 text-white">
      <div className="wrap">
        <Intro dark />
        <div className="grid border-y border-white/10 md:grid-cols-2 xl:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <Link key={p.n} href={`/pillars/${p.slug}`}
                className={`group relative flex flex-col px-0 py-10 transition-colors duration-500 hover:bg-white/[0.03] md:px-8 ${i > 0 ? "border-t border-white/10 md:border-t-0" : ""} ${i % 2 ? "md:border-l md:border-white/10" : ""} ${i === 2 ? "md:border-t xl:border-t-0" : ""} ${i === 3 ? "md:border-t xl:border-t-0" : ""} ${i > 0 ? "xl:border-l xl:border-white/10" : ""}`}>
                <span className="absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                <div className="flex items-start justify-between">
                  <span className="font-sport text-[64px] font-bold italic leading-none text-gold">{p.n}</span>
                  <Icon size={26} strokeWidth={1.5} className="mt-2 text-white/50 transition-colors group-hover:text-white" />
                </div>
                <h3 className="mt-8 font-sport text-[24px] font-bold uppercase italic leading-[1.1] tracking-[0.02em]">{p.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-slate">{p.lede}</p>
                <ul className="mt-6 grid gap-2.5">
                  {points(i).map((pt) => <li key={pt} className="flex gap-3 text-sm text-white/75"><span className="mt-2 h-px w-3 shrink-0 bg-gold" />{pt}</li>)}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-white">
                  <span className="link-underline">Explore {p.short}</span> <ArrowUpRight size={16} className="text-gold transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* C: keeps the accordion; the photo becomes a navy feature panel */
export function PillarsPanel() {
  const [open, setOpen] = useState(2);
  const p = pillars[open];
  const Icon = icons[open];
  return (
    <section className="bg-paper py-28 text-obsidian">
      <div className="wrap">
        <Intro />
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="border-t hairline-dark">
            {pillars.map((q, i) => {
              const active = open === i;
              const QIcon = icons[i];
              return (
                <button key={q.n} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} aria-expanded={active}
                  className={`group flex w-full items-center gap-5 border-b hairline-dark py-6 text-left transition-colors ${active ? "" : ""}`}>
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${active ? "bg-gold text-white" : "bg-obsidian/5 text-obsidian/50"}`}><QIcon size={20} strokeWidth={1.6} /></span>
                  <span className={`display flex-1 text-[clamp(26px,2.8vw,42px)] transition-colors duration-500 ${active ? "text-obsidian" : "text-obsidian/40 group-hover:text-obsidian/70"}`}>{q.title}</span>
                  <span className={`font-sport text-lg font-bold italic ${active ? "text-gold-deep" : "text-obsidian/25"}`}>{q.n}</span>
                </button>
              );
            })}
          </div>
          <div className="relative overflow-hidden rounded-[28px] bg-obsidian p-10 text-white sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-16 font-sport text-[280px] font-bold italic leading-none text-white/[0.04]">{p.n}</div>
            <div className="absolute inset-x-0 top-0 h-1 bg-gold" />
            <AnimatePresence mode="wait">
              <motion.div key={open} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }} className="relative">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold text-white"><Icon size={24} strokeWidth={1.6} /></span>
                <p className="mt-8 font-sport text-sm font-semibold uppercase italic tracking-[0.12em] text-gold">Pillar {p.n}</p>
                <h3 className="display mt-2 text-[clamp(32px,3vw,46px)]">{p.title}</h3>
                <p className="mt-5 text-lg text-slate">{p.lede}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {points(open).map((pt) => <li key={pt} className="flex gap-2.5 text-[15px] text-white/85"><Check size={17} className="mt-0.5 shrink-0 text-gold" />{pt}</li>)}
                </ul>
                <Link href={`/pillars/${p.slug}`} className="group mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-sport text-sm font-semibold uppercase italic tracking-[0.06em] text-obsidian transition-colors hover:bg-gold hover:text-white">
                  Explore {p.short} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* D: slim numbered rows, everything visible, no clicking */
export function PillarsRows() {
  return (
    <section className="bg-paper py-28 text-obsidian">
      <div className="wrap">
        <Intro />
        <div className="border-t-2 border-obsidian">
          {pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <Link key={p.n} href={`/pillars/${p.slug}`} className="group grid gap-6 border-b hairline-dark py-10 transition-colors hover:bg-[#f3f5fa] lg:grid-cols-[110px_1.1fr_1.3fr_48px] lg:items-start lg:gap-10 lg:px-4">
                <span className="font-sport text-[56px] font-bold italic leading-none text-gold-deep">{p.n}</span>
                <div>
                  <h3 className="display text-[clamp(28px,2.6vw,40px)]">{p.title}</h3>
                  <p className="mt-3 max-w-md text-slate-dark">{p.lede}</p>
                </div>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:pt-3">
                  {points(i).map((pt) => <li key={pt} className="flex gap-2.5 text-sm text-obsidian/80"><Icon size={15} strokeWidth={1.8} className="mt-0.5 shrink-0 text-gold-deep" />{pt}</li>)}
                </ul>
                <span className="hidden h-12 w-12 place-items-center rounded-full border border-obsidian/15 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-white lg:grid"><ArrowUpRight size={18} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
