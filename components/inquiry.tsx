"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { X, ArrowRight, Check } from "lucide-react";
import { athletes } from "@/lib/athletes";
import { inquiryTypes, site } from "@/lib/site";
import { ease } from "./motion";

const partnerTypes = inquiryTypes.filter((t) => t !== "Representation");

type Prefill = { athlete?: string; type?: string };
const Ctx = createContext<{ openInquiry: (p?: Prefill) => void }>({ openInquiry: () => {} });
export const useInquiry = () => useContext(Ctx);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>({});
  const lastFocus = useRef<HTMLElement | null>(null);

  const openInquiry = useCallback((p: Prefill = {}) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setPrefill(p);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, close]);

  const athleteName = athletes.find((a) => a.slug === prefill.athlete)?.name;

  return (
    <Ctx.Provider value={{ openInquiry }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[90]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close inquiry" className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={athleteName ? `Inquiry about ${athleteName}` : "Partnership and representation inquiry"}
              className="absolute right-0 top-0 h-full w-full max-w-xl overflow-y-auto border-l hairline bg-carbon px-6 pb-10 pt-6 sm:px-10"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.7, ease }}
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="eyebrow">Inquiry · {athleteName ?? "IAG"}</span>
                <button onClick={close} className="grid h-11 w-11 place-items-center rounded-full border hairline text-alabaster transition hover:border-gold hover:text-gold" aria-label="Close">
                  <X size={18} />
                </button>
              </div>
              <h2 className="display mb-3 text-4xl sm:text-5xl">
                {athleteName ? <>Partner with <em className="text-gold">{athleteName}</em></> : <>Start the <em className="text-gold">conversation</em></>}
              </h2>
              <p className="mb-10 text-slate">Athletes looking for representation, and brands looking to partner. Every inquiry is read personally by {site.founder}.</p>
              <InquiryForm key={`${prefill.athlete}-${prefill.type}`} defaultAthlete={prefill.athlete} defaultType={prefill.type} autoFocus />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

type Field = "name" | "email" | "sport" | "position" | "age" | "height" | "weight" | "school" | "message";
type Errors = Partial<Record<Field, string>>;
type Mode = "athlete" | "partner";

export function InquiryForm({ defaultAthlete, defaultType, autoFocus }: { defaultAthlete?: string; defaultType?: string; autoFocus?: boolean }) {
  const id = useId();
  const [mode, setMode] = useState<Mode>(defaultAthlete || (defaultType && defaultType !== "Representation") ? "partner" : "athlete");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<null | { mailto: string }>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const next: Errors = {};
    if (v("name").length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) next.email = "Please enter a valid email address.";
    if (mode === "athlete") {
      if (!v("sport")) next.sport = "Please enter your sport.";
      if (!v("position")) next.position = "Please enter your position.";
      const age = Number(v("age"));
      if (!Number.isInteger(age) || age < 12 || age > 60) next.age = "Please enter your age.";
      if (!v("height")) next.height = "Please enter your height.";
      if (!v("weight")) next.weight = "Please enter your weight.";
      if (!v("school")) next.school = "Please enter your school.";
    } else if (v("message").length < 10) next.message = "Tell us a little more (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    let subject: string;
    let body: string;
    if (mode === "athlete") {
      subject = `Athlete representation inquiry: ${v("name")}, ${v("sport")} (${v("position")}), ${v("school")}`;
      body = [
        `Name: ${v("name")}`,
        `Email: ${v("email")}`,
        `Sport: ${v("sport")}`,
        `Position: ${v("position")}`,
        `Age: ${v("age")}`,
        `Height: ${v("height")}`,
        `Weight: ${v("weight")}`,
        `School: ${v("school")}`,
        "",
        v("message") || "(No additional message)",
      ].join("\n");
    } else {
      const athlete = athletes.find((a) => a.slug === defaultAthlete)?.name;
      subject = `${v("type")} inquiry${athlete ? `: ${athlete}` : ""} (${v("org") || v("name")})`;
      body = [
        `Name: ${v("name")}`,
        `Email: ${v("email")}`,
        `Organization / Brand: ${v("org") || "-"}`,
        ...(athlete ? [`Athlete of interest: ${athlete}`] : []),
        `Inquiry type: ${v("type")}`,
        "",
        v("message"),
      ].join("\n");
    }
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent({ mailto });
    window.location.href = mailto;
  }

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="border hairline p-8" role="status">
        <div className="mb-6 grid h-14 w-14 place-items-center rounded-full bg-gold text-white"><Check /></div>
        <h3 className="display mb-3 text-3xl">Your inquiry is ready to send.</h3>
        <p className="text-slate">
          Your email app should have opened with everything filled in. Just hit send. If it didn&apos;t open,{" "}
          <a className="text-gold underline underline-offset-4" href={sent.mailto}>click here</a> or write to{" "}
          <a className="text-gold underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </motion.div>
    );
  }

  const label = "mb-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-slate";
  const err = (k: Field) =>
    errors[k] ? <p id={`${id}-${k}-err`} className="mt-2 text-sm text-red-400">{errors[k]}</p> : null;
  const a11y = (k: Field) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${id}-${k}-err` : undefined });
  const input = (k: Field, text: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label className={label} htmlFor={`${id}-${k}`}>{text}</label>
      <input id={`${id}-${k}`} name={k} className="field" {...a11y(k)} {...extra} />
      {err(k)}
    </div>
  );
  const tab = (m: Mode, text: string) => (
    <button type="button" role="radio" aria-checked={mode === m} onClick={() => { setMode(m); setErrors({}); }}
      className={`flex-1 rounded-full px-4 py-3 font-sport text-[15px] font-medium italic transition-colors ${mode === m ? "bg-gold text-white" : "text-slate hover:text-alabaster"}`}>
      {text}
    </button>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7">
      <div role="radiogroup" aria-label="I am" className="flex gap-1 rounded-full border hairline p-1">
        {tab("athlete", "I'm an athlete")}
        {tab("partner", "Brand / partner")}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        {input("name", "Full name *", { autoComplete: "name", autoFocus })}
        {input("email", "Email *", { type: "email", autoComplete: "email" })}
      </div>

      {mode === "athlete" ? (
        <>
          <div className="grid gap-7 sm:grid-cols-2">
            {input("sport", "Sport *", { placeholder: "e.g. Football" })}
            {input("position", "Position *", { placeholder: "e.g. Wide receiver" })}
          </div>
          <div className="grid grid-cols-3 gap-5 sm:gap-7">
            {input("age", "Age *", { type: "number", inputMode: "numeric", min: 12, max: 60 })}
            {input("height", "Height *", { placeholder: "6'1\"" })}
            {input("weight", "Weight *", { placeholder: "195 lbs" })}
          </div>
          {input("school", "School *", { placeholder: "High school or college", autoComplete: "organization" })}
          <div>
            <label className={label} htmlFor={`${id}-message`}>Anything else</label>
            <textarea id={`${id}-message`} name="message" rows={3} className="field resize-none"
              placeholder="Highlight film link, stats, graduation year, goals." />
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-7 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor={`${id}-org`}>Organization / Brand</label>
              <input id={`${id}-org`} name="org" className="field" autoComplete="organization" placeholder="Company, team or school" />
            </div>
            <div>
              <label className={label} htmlFor={`${id}-type`}>Inquiry type</label>
              <select id={`${id}-type`} name="type" className="field" defaultValue={defaultType && defaultType !== "Representation" ? defaultType : partnerTypes[0]}>
                {partnerTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className={label} htmlFor={`${id}-message`}>Message *</label>
            <textarea id={`${id}-message`} name="message" rows={4} className="field resize-none" placeholder="Dates, goals, budget, anything that helps." {...a11y("message")} />
            {err("message")}
          </div>
        </>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 font-medium text-white transition hover:bg-gold-soft">
          {mode === "athlete" ? "Request Representation" : "Send Inquiry"} <ArrowRight size={18} className="transition-transform duration-500 group-hover:translate-x-1" />
        </button>
        <p className="text-xs text-slate">Confidential. Opens in your email app, ready to send to {site.founder}.</p>
      </div>
    </form>
  );
}
