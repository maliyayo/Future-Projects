import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-parts";
import { Reveal } from "@/components/motion";
import { InquireButton } from "@/components/inquire-button";

export const metadata: Metadata = {
  title: "Our Approach: Mission, Vision, Philosophy",
  description: "Infinity Athletic Group's mission, vision and philosophy, and how IAG approaches career management and post-career planning for professional athletes.",
};

/* Copy from the IAG booklet (client-supplied), lightly corrected for spelling and punctuation only. */
const sections = [
  {
    id: "mission",
    label: "Mission",
    title: "Top-level service, with the utmost integrity.",
    intro: "It is our mission to provide top-level service with the utmost integrity and ethics to help facilitate:",
    list: ["Growth", "Quality management", "Success in all aspects of the athlete's life"],
    body: ["Infinity Athletic Group is dedicated and privileged to be a part of an athlete's journey in life. Through perseverance and hard work, together we will make dreams become reality."],
    image: "/img/line-under-lights.webp",
    alt: "Football players lined up under stadium lights at dusk",
  },
  {
    id: "vision",
    label: "Vision",
    title: "Recruit the best. Grow their empire.",
    intro: "To recruit and obtain top-level athletes by providing premier services such as:",
    list: ["Professional development", "Image consulting", "Brand building", "Contract management", "Marketing"],
    body: ["We will provide each athlete with unique management strategies which will result in remarkable growth of their empire."],
    image: "/img/basketball.webp",
    alt: "A player rising for a shot in front of a packed arena",
  },
  {
    id: "philosophy",
    label: "Philosophy",
    title: "You are the CEO of your own enterprise.",
    body: [
      "Infinity Athletic Group's philosophy is to empower the athlete's career path by getting them to understand that they are the CEO of their own enterprise.",
      "Infinity Athletic Group is personally dedicated to the success of every individual they represent!",
      "We look forward to being a part of and effectuating a plan for your athletic career and beyond.",
    ],
    image: "/img/shaheed-samuel-portrait.webp",
    alt: "Shaheed Samuel, founder of Infinity Athletic Group",
    focus: "50% 18%",
  },
  {
    id: "career-management",
    label: "Career Management",
    title: "Run your career the way a CEO runs an organization.",
    body: [
      "When establishing a relationship with a contract advisor, we believe an athlete needs to team up with an agency that can help establish and coordinate priorities, set goals, and then develop and implement the processes needed to ensure the athlete achieves measured success in line with those goals, whether on or off the field.",
      "An athlete needs to treat his career and his own brand just as a CEO runs an organization. As the CEO, an athlete needs a dedicated team in place to handle all matters, with every facet working with and on behalf of the athlete to ensure all goals and needs are consistently met and exceeded.",
      "At IAG, we're dedicated to working tirelessly to ensure the absolute success of our clients, both on and off the field!",
    ],
    image: "/img/contract-signing.webp",
    alt: "An advisor guiding a client's signature on a contract",
    focus: "62% 50%",
  },
  {
    id: "post-career-planning",
    label: "Post-Career Planning",
    title: "Plan the second career from day one.",
    body: [
      "No matter how great the athlete, the reality is that every athletic career comes to an end someday. No one wants to think about it, but early planning is the absolute key to success, and it's never too early to strategize about how you're going to excel after your athletic career.",
      "We're here to help our clients plan for that second career when the time comes. It should be the culmination of everything you and your agency have worked for throughout your athletic career.",
      "You should enjoy the fruits of your labor after your athletic career, thanks to the diligent planning that took place during it.",
    ],
    image: "/img/stadium-night.webp",
    alt: "A stadium lit up at night",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageHero eyebrow="Our Approach" lead="A blueprint for your career" em="and beyond."
        lede="Our mission, vision and philosophy, and how Infinity Athletic Group manages every career from the first contract to the second career." />

      <nav aria-label="Approach sections" className="sticky top-[96px] z-20 border-y hairline bg-obsidian/85 backdrop-blur-lg">
        <div className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full border hairline px-4 py-2 text-sm text-alabaster/80 transition-colors hover:border-gold hover:text-gold">{s.label}</a>
          ))}
        </div>
      </nav>

      {sections.map((s, i) => {
        const light = i % 2 === 1;
        return (
          <section key={s.id} id={s.id} className={`scroll-mt-44 py-24 sm:py-32 ${light ? "bg-paper text-obsidian" : "bg-obsidian"}`}>
            <div className={`wrap grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "" : ""}`}>
              <div className={i % 2 ? "lg:order-2" : ""}>
                <p className={`eyebrow mb-6 ${light ? "!text-gold-deep" : ""}`}>{s.label}</p>
                <h2 className="display text-[clamp(38px,4.6vw,72px)]">{s.title}</h2>
                {s.intro && <Reveal as="p" className={`mt-8 text-lg ${light ? "text-obsidian/80" : "text-alabaster/80"}`}>{s.intro}</Reveal>}
                {s.list && (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {s.list.map((li) => (
                      <li key={li} className={`flex gap-3 border-b pb-3 ${light ? "hairline-dark" : "hairline"}`}>
                        <Check size={18} className={`mt-0.5 shrink-0 ${light ? "text-gold-deep" : "text-gold"}`} />{li}
                      </li>
                    ))}
                  </ul>
                )}
                <div className={`mt-8 grid gap-5 text-[17px] leading-[1.75] ${light ? "text-obsidian/75" : "text-alabaster/75"}`}>
                  {s.body.map((t) => <Reveal as="p" key={t.slice(0, 30)}>{t}</Reveal>)}
                </div>
              </div>
              <Reveal className={`relative aspect-[4/3] overflow-hidden rounded-[28px] ${i % 2 ? "lg:order-1" : ""}`}>
                <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: s.focus }} />
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="bg-gold text-white">
        <div className="wrap flex flex-col items-start justify-between gap-8 py-14 lg:flex-row lg:items-center">
          <h2 className="display max-w-3xl text-[clamp(30px,3.6vw,54px)] leading-[1.02]">Ready to build your blueprint?</h2>
          <div className="flex flex-wrap gap-3">
            <InquireButton type="Representation" label="Talk to Shaheed" />
            <Link href="/athletes" className="group inline-flex items-center gap-3 rounded-full border border-white/60 px-8 py-5 transition-colors hover:bg-white hover:text-obsidian">
              Explore the Roster <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
