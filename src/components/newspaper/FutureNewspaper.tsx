import type { Timeline } from "@/lib/timeline.schema";

export function FutureNewspaper({ t }: { t: Timeline }) {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 30);
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.96_0.01_85)] p-6 text-[oklch(0.15_0.02_60)] shadow-2xl sm:p-10"
         style={{ fontFamily: "var(--font-serif)" }}>
      <div className="flex items-center justify-between border-b-2 border-[oklch(0.15_0.02_60)] pb-3 text-xs uppercase tracking-[0.3em]">
        <span>The Future Chronicle</span>
        <span>{date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</span>
        <span>Vol. {date.getFullYear() % 100} · No. 1</span>
      </div>
      <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">{t.newspaperHeadline}</h2>
      <div className="mt-3 text-xs uppercase tracking-widest opacity-70">Feature · Lives in Parallel</div>
      <div className="mt-6 columns-1 gap-8 text-[15px] leading-relaxed sm:columns-2">
        <p className="first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85]">
          {t.newspaperBody}
        </p>
        <p className="mt-3 italic opacity-80">— Filed from a future that did not happen, but could have.</p>
      </div>
    </div>
  );
}
