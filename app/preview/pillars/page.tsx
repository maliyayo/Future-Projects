import type { Metadata } from "next";
import { PillarsCards, PillarsColumns, PillarsPanel, PillarsRows } from "@/components/home/pillars-variants";

export const metadata: Metadata = { title: "Pillars options (review)", robots: { index: false, follow: false } };

export default function PillarsPreview() {
  return (
    <div className="pt-24">
      <div id="a"><PillarsCards /></div>
      <div id="b"><PillarsColumns /></div>
      <div id="c"><PillarsPanel /></div>
      <div id="d"><PillarsRows /></div>
    </div>
  );
}
