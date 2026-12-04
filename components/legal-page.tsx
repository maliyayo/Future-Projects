import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "./page-parts";
import { legalLinks, site } from "@/lib/site";

export const LEGAL_UPDATED = "December 4, 2026";


export type LegalSection = { h: string; body: ReactNode[] };

export function LegalPage({ title, em, lede, sections }: { title: string; em: string; lede: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" lead={title} em={em} lede={lede} />
      <section className="bg-paper py-20 text-obsidian sm:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-dark">Last updated</p>
            <p className="mt-2 font-medium">{LEGAL_UPDATED}</p>
            <nav aria-label="Legal pages" className="mt-8 grid gap-2 border-t hairline-dark pt-6">
              {legalLinks.map((l) => (
                <Link key={l.href} href={l.href} className="font-sport text-[15px] font-semibold uppercase italic tracking-[0.04em] text-obsidian/70 hover:text-gold-deep">{l.label}</Link>
              ))}
            </nav>
          </aside>
          <div className="max-w-3xl">
            {sections.map((s, i) => (
              <div key={s.h} className="border-b hairline-dark py-8 first:pt-0">
                <h2 className="display text-[clamp(24px,2.4vw,32px)]"><span className="mr-3 font-sport text-base font-bold italic text-gold-deep">{String(i + 1).padStart(2, "0")}</span>{s.h}</h2>
                <div className="mt-4 grid gap-4 text-[16px] leading-[1.75] text-obsidian/75">
                  {s.body.map((b, j) => <p key={j}>{b}</p>)}
                </div>
              </div>
            ))}
            <p className="mt-10 text-[16px] leading-[1.75] text-obsidian/75">
              Questions about this page? Contact {site.name} at{" "}
              <a href={`mailto:${site.email}`} className="text-gold-deep underline underline-offset-4">{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
