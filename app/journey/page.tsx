"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { WEEKS } from "@/lib/weeks";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart } from "@phosphor-icons/react";
import Link from "next/link";
import { WeekIllustration } from "@/components/illustrations";

const TRIMESTERS = [
  { n: 1, range: [1, 13], en: "First trimester", fr: "Premier trimestre" },
  { n: 2, range: [14, 27], en: "Second trimester", fr: "Deuxième trimestre" },
  { n: 3, range: [28, 40], en: "Third trimester", fr: "Troisième trimestre" },
] as const;

export default function JourneyPage() {
  const { t, locale } = useLang();
  const [week, setWeek] = useState(8);
  const data = useMemo(() => WEEKS.find((w) => w.n === week)!, [week]);

  const ribbonRef = useRef<HTMLDivElement>(null);

  // Scroll selected chip into view
  useEffect(() => {
    const el = document.getElementById(`chip-${week}`);
    if (el && ribbonRef.current) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [week]);

  const prev = () => setWeek((w) => Math.max(1, w - 1));
  const next = () => setWeek((w) => Math.min(40, w + 1));

  const trimester = TRIMESTERS.find((t) => week >= t.range[0] && week <= t.range[1])!;

  return (
    <article>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pt-14 md:pt-24 pb-10">
        <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t({ en: "Chapter III", fr: "Chapitre III" })}
        </div>
        <h1 className="mt-6 font-display text-[2.75rem] sm:text-[4.5rem] md:text-[6rem] display-tight text-ink-900">
          {t(content.journey.title)}
          <span className="italic text-terracotta-600" style={{ fontVariationSettings: '"SOFT" 100' }}>.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] text-ink-600">{t(content.journey.sub)}</p>
      </section>

      {/* Trimester pills */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          {TRIMESTERS.map((tr) => {
            const isActive = trimester.n === tr.n;
            return (
              <button
                key={tr.n}
                onClick={() => setWeek(tr.range[0])}
                className={`text-[0.78rem] tracking-[0.15em] uppercase font-mono px-3.5 py-2 rounded-full border transition-all ${
                  isActive ? "bg-ink-900 text-cream-100 border-ink-900" : "border-ink-900/15 text-ink-600 hover:border-ink-900/40"
                }`}
              >
                {locale === "en" ? tr.en : tr.fr} · {tr.range[0]}—{tr.range[1]}
              </button>
            );
          })}
        </div>
      </section>

      {/* Week ribbon */}
      <section className="border-y hairline bg-cream-200/30">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-5 relative">
          <div
            ref={ribbonRef}
            className="no-scrollbar overflow-x-auto"
          >
            <div className="flex items-end gap-1 min-w-max">
              {WEEKS.map((w) => {
                const isActive = week === w.n;
                const isMilestone = [1, 4, 13, 14, 20, 24, 28, 37, 40].includes(w.n);
                return (
                  <button
                    key={w.n}
                    id={`chip-${w.n}`}
                    onClick={() => setWeek(w.n)}
                    className="group relative flex flex-col items-center"
                    aria-label={`Week ${w.n}`}
                  >
                    <div
                      className={`w-px transition-all ${
                        isActive
                          ? "h-12 bg-terracotta-500"
                          : isMilestone
                          ? "h-7 bg-ink-800/40 group-hover:bg-ink-800/80"
                          : "h-4 bg-ink-800/15 group-hover:bg-ink-800/40"
                      }`}
                    />
                    <div className={`mt-2 font-mono text-[0.65rem] transition-colors ${
                      isActive ? "text-terracotta-600" : isMilestone ? "text-ink-600" : "text-transparent"
                    }`}>
                      {w.n}
                    </div>
                    <div className={`w-10 h-2 ${isActive ? "" : "opacity-0"}`} />
                  </button>
                );
              })}
            </div>
          </div>
          <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button onClick={prev} aria-label="Previous week" className="w-9 h-9 inline-flex items-center justify-center rounded-full border hairline bg-cream-100 hover:border-ink-900 transition">
              <ArrowLeft size={14} weight="bold" />
            </button>
            <button onClick={next} aria-label="Next week" className="w-9 h-9 inline-flex items-center justify-center rounded-full border hairline bg-cream-100 hover:border-ink-900 transition">
              <ArrowRight size={14} weight="bold" />
            </button>
          </div>
        </div>
      </section>

      {/* Detail */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-16 md:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={data.n}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ type: "spring", stiffness: 90, damping: 22 }}
            className="grid grid-cols-12 gap-8 md:gap-12"
          >
            {/* Left: huge number + image */}
            <div className="col-span-12 md:col-span-5">
              <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400 mb-3">
                {t(content.journey.weekLabel)} · {locale === "en" ? `T${data.trimester}` : `T${data.trimester}`}
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[7rem] md:text-[10rem] leading-none display-tight text-ink-900">
                  {String(data.n).padStart(2, "0")}
                </span>
                <span className="font-display italic text-[1.5rem] text-terracotta-600" style={{ fontVariationSettings: '"SOFT" 100' }}>
                  / 40
                </span>
              </div>
              <div className="mt-8 aspect-[4/5] rounded-2xl overflow-hidden bg-cream-300 relative">
                <WeekIllustration week={data.n} className="absolute inset-0 w-full h-full" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-cream-100/95 backdrop-blur px-4 py-2 text-[0.8rem] font-mono">
                    <span className="text-ink-400 tracking-[0.18em] uppercase text-[0.65rem]">
                      {t(content.journey.sizeLabel)}
                    </span>
                    <span className="text-ink-900">{t(data.size)}</span>
                    {data.dim && (
                      <>
                        <span className="text-ink-300">·</span>
                        <span className="text-ink-600">{data.dim}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: two columns of body copy */}
            <div className="col-span-12 md:col-span-7">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400 mb-3">
                    {t(content.journey.babyLabel)}
                  </div>
                  <p className="font-display text-[1.45rem] md:text-[1.65rem] italic leading-snug text-ink-800"
                     style={{ fontVariationSettings: '"SOFT" 100' }}>
                    {t(data.baby)}
                  </p>
                </div>
                <div>
                  <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400 mb-3">
                    {t(content.journey.motherLabel)}
                  </div>
                  <p className="text-[1.0625rem] text-ink-600 leading-relaxed">
                    {t(data.mother)}
                  </p>
                </div>
              </div>

              {/* Tiny heartbeat indicator */}
              <div className="mt-12 inline-flex items-center gap-3 text-[0.78rem] tracking-[0.18em] uppercase font-mono text-ink-400">
                <Heart size={14} weight="light" className="text-terracotta-500 animate-soft-blink" />
                <span>
                  {locale === "en"
                    ? `Trimester ${data.trimester} · Week ${data.n}`
                    : `Trimestre ${data.trimester} · Semaine ${data.n}`}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Continue */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-12">
        <Link
          href="/foods"
          className="group block border-t hairline py-10 md:py-14 -mx-6 md:-mx-10 px-6 md:px-10 hover:bg-cream-200/40 transition-colors"
        >
          <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            {t({ en: "Next chapter", fr: "Chapitre suivant" })}
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-6">
            <h3 className="font-display text-[2rem] md:text-[3rem] display-tight">
              IV. {t(content.nav.foods)}
            </h3>
            <ArrowRight size={28} weight="light" className="text-ink-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </section>
    </article>
  );
}
