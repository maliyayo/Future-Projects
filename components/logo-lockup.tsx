import Image from "next/image";

/**
 * The original IAG logo with the red "SPORTS AGENCY" line beneath it,
 * matching the intro splash. Sits on white, as the logo file requires.
 */
const sizes = {
  sm: { img: "h-8 w-auto", text: "text-[6.5px] tracking-[0.3em] pl-[0.3em]", gap: "mt-1 gap-1", line: "h-px", hint: "60px" },
  md: { img: "h-12 w-auto sm:h-[66px]", text: "text-[7px] sm:text-[8.5px] tracking-[0.24em] pl-[0.24em]", gap: "mt-1 gap-1.5", line: "h-px", hint: "110px" },
  lg: { img: "h-auto w-[240px]", text: "text-[13px] tracking-[0.48em] pl-[0.48em]", gap: "mt-3 gap-3", line: "h-[2px]", hint: "260px" },
} as const;

export function LogoLockup({ size = "md", alt = "", priority = false, lines = true }: {
  size?: keyof typeof sizes; alt?: string; priority?: boolean; lines?: boolean;
}) {
  const s = sizes[size];
  return (
    <span className="inline-flex flex-col items-stretch">
      <Image src="/brand/iag-logo-original.webp" alt={alt} width={960} height={805} sizes={s.hint} priority={priority} className={`${s.img} self-center`} />
      <span className={`flex items-center ${s.gap}`}>
        {lines && <span aria-hidden className={`${s.line} min-w-1 flex-1 bg-[#e81828]`} />}
        <span className={`whitespace-nowrap font-sport font-semibold uppercase italic leading-none text-[#e81828] ${s.text}`}>
          Sports Agency
        </span>
        {lines && <span aria-hidden className={`${s.line} min-w-1 flex-1 bg-[#e81828]`} />}
      </span>
    </span>
  );
}
