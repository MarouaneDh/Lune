"use client";

import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { motion } from "framer-motion";
import { ArrowUp, Check, X } from "@phosphor-icons/react";
import Link from "next/link";
import { TrimesterOne, TrimesterTwo, TrimesterThree } from "@/components/illustrations";

const TRIMESTER_ART = [TrimesterOne, TrimesterTwo, TrimesterThree];

export default function MovementPage() {
  const { t } = useLang();

  return (
    <article>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pt-14 md:pt-24 pb-12">
        <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t({ en: "Chapter V", fr: "Chapitre V" })}
        </div>
        <h1 className="mt-6 font-display text-[2.75rem] sm:text-[4.5rem] md:text-[6rem] display-tight text-ink-900 max-w-4xl">
          {t(content.movement.title)}
          <span className="italic text-terracotta-600" style={{ fontVariationSettings: '"SOFT" 100' }}>.</span>
        </h1>
        <p className="mt-6 max-w-2xl font-display italic text-[1.4rem] md:text-[1.7rem] text-ink-800 leading-snug"
           style={{ fontVariationSettings: '"SOFT" 100' }}>
          {t(content.movement.sub)}
        </p>
      </section>

      {/* Trimester guide */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-900/10 border hairline rounded-2xl overflow-hidden">
          {content.movement.trimesters.map((tr, i) => {
            const Art = TRIMESTER_ART[i];
            return (
            <motion.div
              key={tr.roman}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 90, damping: 22, delay: i * 0.08 }}
              className="bg-cream-100 p-7 md:p-9 relative"
            >
              <div className="aspect-[5/4] rounded-xl overflow-hidden bg-cream-300 mb-6">
                <Art className="w-full h-full" />
              </div>
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-display text-[3.5rem] leading-none text-terracotta-600 italic"
                  style={{ fontVariationSettings: '"SOFT" 100' }}>
                  {tr.roman}
                </span>
                <span className="text-[0.7rem] tracking-[0.22em] uppercase font-mono text-ink-400">
                  {t(tr.weeks)}
                </span>
              </div>
              <h3 className="font-display text-[1.75rem] tracking-tightest text-ink-900 mb-3">
                {t(tr.title)}
              </h3>
              <p className="text-[0.95rem] text-ink-600 leading-relaxed">{t(tr.body)}</p>
            </motion.div>
            );
          })}
        </div>
      </section>

      {/* Safe / Avoid columns */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <div>
            <div className="flex items-center gap-3 text-[0.72rem] tracking-[0.25em] uppercase font-mono text-sage-600 mb-6">
              <Check size={14} weight="bold" />
              {t(content.movement.safeTitle)}
            </div>
            <ul className="divide-y hairline border-t border-b hairline">
              {content.movement.safe.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, type: "spring", stiffness: 100, damping: 20 }}
                  className="py-5 flex items-baseline gap-4"
                >
                  <span className="font-mono text-[0.78rem] text-ink-400 tracking-[0.15em] w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[1.25rem] md:text-[1.45rem] tracking-tightest text-ink-900 leading-snug">
                    {t(s)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3 text-[0.72rem] tracking-[0.25em] uppercase font-mono text-terracotta-700 mb-6">
              <X size={14} weight="bold" />
              {t(content.movement.avoidTitle)}
            </div>
            <ul className="divide-y hairline border-t border-b hairline">
              {content.movement.avoid.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, type: "spring", stiffness: 100, damping: 20 }}
                  className="py-5 flex items-baseline gap-4"
                >
                  <span className="font-mono text-[0.78rem] text-ink-400 tracking-[0.15em] w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[1.25rem] md:text-[1.45rem] tracking-tightest text-ink-900 leading-snug">
                    {t(s)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Body changes */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-24">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-10">
          <div className="col-span-12 md:col-span-4">
            <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400 mb-3">
              {t({ en: "Section II", fr: "Section II" })}
            </div>
            <h2 className="font-display text-[2.25rem] md:text-[3rem] display-tight">
              {t(content.movement.bodyTitle)}
            </h2>
          </div>
          <div className="col-span-12 md:col-span-8">
            <p className="text-[1.0625rem] text-ink-600 leading-relaxed max-w-2xl">
              {t({
                en: "Pregnancy is, in essence, a slow remodel of nearly every system. Knowing what changes is half of feeling at ease in a body that is suddenly doing two jobs at once.",
                fr: "La grossesse est, en essence, une lente refonte de presque chaque système. Comprendre ces changements, c'est déjà se sentir plus à l'aise dans un corps qui fait soudain deux choses à la fois.",
              })}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-900/10 border hairline rounded-2xl overflow-hidden">
          {content.movement.bodyItems.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 90, damping: 22, delay: i * 0.06 }}
              className="bg-cream-100 p-7 md:p-9"
            >
              <div className="text-[0.7rem] tracking-[0.22em] uppercase font-mono text-ink-400 mb-2">
                0{i + 1}
              </div>
              <h3 className="font-display text-[1.65rem] md:text-[1.85rem] tracking-tightest text-ink-900 mb-3">
                {t(b.title)}
              </h3>
              <p className="text-[1rem] text-ink-600 leading-relaxed">{t(b.body)}</p>
            </motion.li>
          ))}
        </ul>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-32 mb-16">
        <div className="border-t hairline pt-12 grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-8">
            <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400 mb-3">
              {t({ en: "The end, almost", fr: "Presque la fin" })}
            </div>
            <h2 className="font-display text-[2rem] md:text-[3rem] display-tight text-ink-900">
              {t({
                en: "There is much to learn, and most of it your body already knows.",
                fr: "Il y a beaucoup à apprendre, et votre corps en sait déjà l'essentiel.",
              })}
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 flex md:items-end md:justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full bg-ink-900 text-cream-100 pl-6 pr-5 py-3 text-[0.92rem] transition-transform active:scale-[0.98]"
            >
              <span>{t({ en: "Return to the beginning", fr: "Retour au début" })}</span>
              <span className="inline-flex w-7 h-7 items-center justify-center rounded-full bg-cream-100/12">
                <ArrowUp size={14} weight="bold" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
