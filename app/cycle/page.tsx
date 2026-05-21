"use client";

import { useState, useMemo } from "react";
import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import Link from "next/link";

const PHASE_DAYS = [
  { key: "menstrual", start: 0, end: 5 },
  { key: "follicular", start: 5, end: 13 },
  { key: "ovulation", start: 13, end: 14 },
  { key: "luteal", start: 14, end: 28 },
] as const;

const PHASE_COLORS: Record<string, string> = {
  menstrual: "#B0654A",
  follicular: "#A8B097",
  ovulation: "#D88E70",
  luteal: "#E6A48A",
};

export default function CyclePage() {
  const { t } = useLang();
  const [active, setActive] = useState<string>("ovulation");
  const phase = useMemo(
    () => content.cycle.phases.find((p) => p.key === active)!,
    [active]
  );

  return (
    <article>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pt-14 md:pt-24 pb-16">
        <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t({ en: "Chapter I", fr: "Chapitre I" })}
        </div>
        <h1 className="mt-6 font-display text-[3rem] sm:text-[4.5rem] md:text-[6rem] display-tight text-ink-900 max-w-4xl">
          {t(content.cycle.title)}
          <span className="italic text-terracotta-600" style={{ fontVariationSettings: '"SOFT" 100' }}>.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] text-ink-600">{t(content.cycle.sub)}</p>
      </section>

      {/* Interactive visualizer + phase detail */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pb-20">
        <div className="grid grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-display text-[1.45rem] md:text-[1.7rem] italic text-ink-800 leading-snug max-w-2xl"
               style={{ fontVariationSettings: '"SOFT" 100' }}>
              {t(content.cycle.intro)}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {content.cycle.facts.map((f) => (
                <div key={f.value} className="border-t hairline pt-4">
                  <div className="font-mono text-[2rem] md:text-[2.5rem] text-ink-900 leading-none">{f.value}</div>
                  <div className="mt-2 text-[0.75rem] tracking-[0.18em] uppercase text-ink-400 font-mono">
                    {t(f.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wheel */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* SVG wheel */}
          <div className="col-span-12 lg:col-span-6 relative">
            <CycleWheel active={active} onSelect={setActive} />
          </div>

          {/* Phase detail */}
          <div className="col-span-12 lg:col-span-6">
            <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
              {t(phase.day)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={phase.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
              >
                <h2 className="mt-3 font-display text-[2.25rem] md:text-[3rem] display-tight text-ink-900">
                  {t(phase.name)}
                </h2>
                <p className="mt-5 max-w-xl text-[1.0625rem] text-ink-600 leading-relaxed">
                  {t(phase.body)}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 flex items-center gap-2 flex-wrap">
              {content.cycle.phases.map((p) => (
                <button
                  key={p.key}
                  onClick={() => setActive(p.key)}
                  className={`text-[0.78rem] tracking-[0.15em] uppercase font-mono px-3.5 py-2 rounded-full border transition-all ${
                    active === p.key
                      ? "bg-ink-900 text-cream-100 border-ink-900"
                      : "border-ink-900/15 text-ink-600 hover:border-ink-900/40"
                  }`}
                >
                  {t(p.name)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Continue */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-32">
        <Link
          href="/conception"
          className="group block border-t hairline py-10 md:py-14 -mx-6 md:-mx-10 px-6 md:px-10 hover:bg-cream-200/40 transition-colors"
        >
          <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            {t({ en: "Next chapter", fr: "Chapitre suivant" })}
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-6">
            <h3 className="font-display text-[2rem] md:text-[3rem] display-tight">
              II. {t(content.nav.conception)}
            </h3>
            <ArrowRight size={28} weight="light" className="text-ink-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </section>
    </article>
  );
}

function CycleWheel({ active, onSelect }: { active: string; onSelect: (k: string) => void }) {
  const cx = 220;
  const cy = 220;
  const r = 160;
  const C = 2 * Math.PI * r;
  const dayLen = C / 28;

  return (
    <div className="relative w-full max-w-[440px] mx-auto aspect-square">
      <svg viewBox="0 0 440 440" className="absolute inset-0 w-full h-full">
        <defs>
          <radialGradient id="centerGlow">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="100%" stopColor="#F2EDE3" />
          </radialGradient>
        </defs>

        {/* Outer faint ring */}
        <circle cx={cx} cy={cy} r={r + 28} fill="none" stroke="#1C1813" strokeOpacity="0.06" strokeWidth="1" />

        {/* Center */}
        <circle cx={cx} cy={cy} r={r - 36} fill="url(#centerGlow)" />

        {/* Phase arcs */}
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {PHASE_DAYS.map((p) => {
            const len = (p.end - p.start) * dayLen;
            const offset = -p.start * dayLen;
            const isActive = active === p.key;
            return (
              <circle
                key={p.key}
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={PHASE_COLORS[p.key]}
                strokeOpacity={isActive ? 1 : 0.45}
                strokeWidth={isActive ? 30 : 22}
                strokeLinecap="butt"
                strokeDasharray={`${len} ${C - len}`}
                strokeDashoffset={offset}
                onClick={() => onSelect(p.key)}
                style={{ cursor: "pointer", transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)" }}
              />
            );
          })}
        </g>

        {/* Day tick numbers */}
        {Array.from({ length: 28 }).map((_, i) => {
          const day = i + 1;
          const angle = (day / 28) * Math.PI * 2 - Math.PI / 2;
          const tx = cx + (r + 12) * Math.cos(angle);
          const ty = cy + (r + 12) * Math.sin(angle);
          const show = day === 1 || day === 7 || day === 14 || day === 21 || day === 28;
          if (!show) return null;
          return (
            <text
              key={day}
              x={tx}
              y={ty}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-ink-400 font-mono"
              style={{ fontSize: "10px", letterSpacing: "0.1em" }}
            >
              {day}
            </text>
          );
        })}

        {/* Center label */}
        <text x={cx} y={cy - 8} textAnchor="middle" className="fill-ink-400 font-mono" style={{ fontSize: "10px", letterSpacing: "0.22em" }}>
          DAY
        </text>
        <text x={cx} y={cy + 18} textAnchor="middle" className="fill-ink-900" style={{ fontFamily: "var(--font-display)", fontSize: "36px", fontWeight: 400 }}>
          28
        </text>
      </svg>

      {/* Orbiting moon */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-ink-900"
        style={{ transformOrigin: "0% 50%" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-[160px] -top-1 w-3 h-3 rounded-full bg-ink-900 shadow-[0_0_20px_rgba(28,24,19,0.3)]" />
      </motion.div>
    </div>
  );
}
