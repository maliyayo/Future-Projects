import { HeroWithIntro } from "@/components/home/intro";
import { Metrics } from "@/components/home/metrics";
import { Pillars } from "@/components/home/pillars";
import { Marketing } from "@/components/home/marketing";
import { PullQuote } from "@/components/home/pull-quote";
import { Partner } from "@/components/home/partner";

export default function Home() {
  return (
    <>
      <HeroWithIntro />
      <Metrics />
      <Pillars />
      <Marketing />
      <PullQuote />
      <Partner />
    </>
  );
}
