// Client-review page: four layouts for a stand-alone roster page. Not linked anywhere and not indexed; remove once one is chosen.
import type { Metadata } from "next";
import { RosterCards, RosterEditorial, RosterTimeline, RosterIndex } from "@/components/roster-layouts";

export const metadata: Metadata = { title: "Roster page options (preview)", robots: { index: false, follow: false } };

const options = [
  { k: "a", label: "A · Showcase cards", C: RosterCards },
  { k: "b", label: "B · Editorial rows", C: RosterEditorial },
  { k: "c", label: "C · Road to the NFL", C: RosterTimeline },
  { k: "d", label: "D · Index list", C: RosterIndex },
];

export default async function RosterPreview({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const v = (await searchParams).v ?? "a";
  const current = options.find((o) => o.k === v) ?? options[0];
  const C = current.C;
  return (
    <>
      <nav aria-label="Roster layouts" className="fixed inset-x-0 bottom-4 z-[85] flex justify-center px-3">
        <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-gold/40 bg-obsidian/90 p-1.5 shadow-2xl backdrop-blur-xl">
          {options.map((o) => (
            <a key={o.k} href={`/preview/roster?v=${o.k}`} aria-current={o.k === current.k ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${o.k === current.k ? "bg-gold text-white" : "text-alabaster/80 hover:text-alabaster"}`}>
              {o.label}
            </a>
          ))}
        </div>
      </nav>
      <C />
    </>
  );
}
