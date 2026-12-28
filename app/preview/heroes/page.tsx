// Client-review page for the ten new hero concepts. Not linked anywhere and not indexed; remove after a hero is chosen.
import type { Metadata } from "next";
import { HeroCinematic, HeroDiagonal, HeroTypeMask, HeroFounder, HeroBento, HeroSpotlight, HeroPanels, HeroBroadcast, HeroSwiss, HeroBlueprint } from "@/components/home/hero-pro";
import { Hero } from "@/components/home/hero";

export const metadata: Metadata = { title: "Hero concepts (preview)", robots: { index: false, follow: false } };

const options = [
  { k: "0", label: "Current", C: Hero },
  { k: "1", label: "1 · Cinematic", C: HeroCinematic },
  { k: "2", label: "2 · Diagonal", C: HeroDiagonal },
  { k: "3", label: "3 · Type mask", C: HeroTypeMask },
  { k: "4", label: "4 · Founder", C: HeroFounder },
  { k: "5", label: "5 · Bento", C: HeroBento },
  { k: "6", label: "6 · Spotlight", C: HeroSpotlight },
  { k: "7", label: "7 · Pillars", C: HeroPanels },
  { k: "8", label: "8 · Broadcast", C: HeroBroadcast },
  { k: "9", label: "9 · Swiss", C: HeroSwiss },
  { k: "10", label: "10 · Blueprint", C: HeroBlueprint },
];

export default async function HeroConcepts({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const v = (await searchParams).v ?? "1";
  const current = options.find((o) => o.k === v) ?? options[1];
  const H = current.C;
  return (
    <>
      <nav aria-label="Hero concepts" className="fixed inset-x-0 bottom-4 z-[85] flex justify-center px-3">
        <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-gold/40 bg-obsidian/90 p-1.5 shadow-2xl backdrop-blur-xl">
          {options.map((o) => (
            <a key={o.k} href={`/preview/heroes?v=${o.k}`} aria-current={o.k === current.k ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${o.k === current.k ? "bg-gold text-white" : "text-alabaster/80 hover:text-alabaster"}`}>
              {o.label}
            </a>
          ))}
        </div>
      </nav>
      <H />
    </>
  );
}
