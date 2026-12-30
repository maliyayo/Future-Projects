"use client";

/**
 * First impression: the full IAG logo with "SPORTS AGENCY" on a clean white screen,
 * which lifts away to reveal the site. Plays on every fresh load of the homepage; click or key to skip.
 * `intro-seen` on <html> stops it replaying when visitors navigate around the site within that visit.
 */
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const ease = [0.76, 0, 0.24, 1] as const;
// The homepage, plus the hero-concept preview page so clients see each concept exactly as it would load.
const playsIntro = (p: string) => p === "/" || p.startsWith("/preview/heroes");

export function IntroSplash() {
  const pathname = usePathname();
  const [show, setShow] = useState(true);
  const done = useRef(false);
  const reduce = useReducedMotion();

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    document.documentElement.classList.add("intro-seen");
    setShow(false);
    window.dispatchEvent(new Event("iag:intro-done")); // hero remounts so its entrance plays as the curtain lifts
  }, []);

  useEffect(() => {
    if (!playsIntro(pathname)) { document.documentElement.classList.add("intro-seen"); setShow(false); return; }
    if (document.documentElement.classList.contains("intro-seen")) { done.current = true; setShow(false); return; }
    document.body.style.overflow = "hidden";
    const t = setTimeout(finish, reduce ? 900 : 2600);
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    return () => { clearTimeout(t); window.removeEventListener("keydown", skip); document.body.style.overflow = ""; };
  }, [finish, reduce, pathname]);

  useEffect(() => { if (!show) document.body.style.overflow = ""; }, [show]);

  if (!playsIntro(pathname)) return null;
  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div key="intro" role="presentation" onClick={finish}
            className="iag-intro fixed inset-0 z-[120] grid cursor-pointer place-items-center bg-white"
            exit={{ clipPath: "inset(0 0 100% 0)" }} initial={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.9, ease }}>
            <motion.div className="flex w-[min(520px,78vw)] flex-col items-center"
              exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5, ease }}>
              <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="w-full">
                <Image src="/brand/iag-logo-original.webp" alt="Infinity Athletic Group" width={960} height={805} priority sizes="520px" className="h-auto w-full" />
              </motion.div>
              <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-6 flex w-[92%] items-center gap-4">
                <motion.span className="h-[2px] flex-1 origin-right bg-[#e81828]" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
                <motion.span initial={reduce ? false : { letterSpacing: "0.2em", opacity: 0 }} animate={{ letterSpacing: "0.48em", opacity: 1 }}
                  transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="whitespace-nowrap pl-[0.48em] font-sport text-[clamp(15px,2.4vw,22px)] font-medium uppercase italic text-[#e81828]">
                  Sports Agency
                </motion.span>
                <motion.span className="h-[2px] flex-1 origin-left bg-[#e81828]" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
