"use client";

import { useEffect, useState } from "react";
import { Hero } from "./hero";

/** Remounts the hero when the intro splash finishes so its entrance plays as the curtain lifts. */
export function HeroWithIntro() {
  const [gen, setGen] = useState(0);
  useEffect(() => {
    const bump = () => setGen((g) => g + 1);
    window.addEventListener("iag:intro-done", bump);
    return () => window.removeEventListener("iag:intro-done", bump);
  }, []);
  return <Hero key={gen} />;
}
