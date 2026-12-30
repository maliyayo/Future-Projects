"use client";

// Client-review helper: renders one of the hero concepts and replays its entrance when the intro splash lifts.
import { useEffect, useState } from "react";
import { Hero } from "./hero";
import { HeroCinematic, HeroDiagonal, HeroTypeMask, HeroFounder, HeroBento, HeroSpotlight, HeroPanels, HeroBroadcast, HeroSwiss, HeroBlueprint } from "./hero-pro";

const Mask = (layout: "a" | "b" | "c" | "d" | "e") => function MaskVariant() { return <HeroTypeMask layout={layout} />; };
const MAP = { "0": Hero, "1": HeroCinematic, "2": HeroDiagonal, "3": HeroTypeMask, "3a": Mask("a"), "3b": Mask("b"), "3c": Mask("c"), "3d": Mask("d"), "3e": Mask("e"), "4": HeroFounder, "5": HeroBento, "6": HeroSpotlight, "7": HeroPanels, "8": HeroBroadcast, "9": HeroSwiss, "10": HeroBlueprint } as const;

export function HeroPreview({ v }: { v: string }) {
  const [gen, setGen] = useState(0);
  useEffect(() => {
    const bump = () => setGen((g) => g + 1);
    window.addEventListener("iag:intro-done", bump);
    return () => window.removeEventListener("iag:intro-done", bump);
  }, []);
  const H = MAP[v as keyof typeof MAP] ?? HeroCinematic;
  return <H key={gen} />;
}
