// Client-review page: each hero concept on top of the full homepage. Not linked anywhere and not indexed; remove after a hero is chosen.
import type { Metadata } from "next";
import { HeroPreview } from "@/components/home/hero-preview";
import { Metrics } from "@/components/home/metrics";
import { Roster } from "@/components/home/roster";
import { Pillars } from "@/components/home/pillars";
import { Marketing } from "@/components/home/marketing";
import { PullQuote } from "@/components/home/pull-quote";
import { Partner } from "@/components/home/partner";

export const metadata: Metadata = { title: "Hero concepts (preview)", robots: { index: false, follow: false } };

const options = [
  { k: "0", label: "Current" },
  { k: "1", label: "1 · Cinematic" },
  { k: "2", label: "2 · Diagonal" },
  { k: "3a", label: "3A · Clean" },
  { k: "3b", label: "3B · Rail" },
  { k: "3c", label: "3C · Stacked" },
  { k: "3d", label: "3D · Text links" },
  { k: "3e", label: "3E · Centered" },
  { k: "4", label: "4 · Founder" },
  { k: "5", label: "5 · Bento" },
  { k: "6", label: "6 · Spotlight" },
  { k: "7", label: "7 · Pillars" },
  { k: "8", label: "8 · Broadcast" },
  { k: "9", label: "9 · Swiss" },
  { k: "10", label: "10 · Blueprint" },
];

export default async function HeroConcepts({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const v = (await searchParams).v ?? "1";
  const current = options.find((o) => o.k === v) ?? options[1];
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
      <HeroPreview v={current.k} />
      <Metrics />
      <Roster />
      <Pillars />
      <Marketing />
      <PullQuote />
      <Partner />
    </>
  );
}
