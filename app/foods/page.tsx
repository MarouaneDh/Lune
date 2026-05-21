"use client";

import { useState, useMemo } from "react";
import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { FOODS, FoodVerdict } from "@/lib/foods";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle, MinusCircle, XCircle } from "@phosphor-icons/react";
import Link from "next/link";

type Filter = FoodVerdict | "all";

const VERDICT_LABEL = {
  safe: { en: "Eats well", fr: "Mange bien" },
  moderate: { en: "In moderation", fr: "Avec mesure" },
  avoid: { en: "Better skipped", fr: "À éviter" },
} as const;

const VERDICT_COLOR: Record<FoodVerdict, { bg: string; text: string; ring: string; icon: any }> = {
  safe: { bg: "bg-sage-200/50", text: "text-sage-600", ring: "ring-sage-400/30", icon: CheckCircle },
  moderate: { bg: "bg-terracotta-300/30", text: "text-terracotta-700", ring: "ring-terracotta-400/30", icon: MinusCircle },
  avoid: { bg: "bg-ink-900/5", text: "text-ink-800", ring: "ring-ink-900/15", icon: XCircle },
};

export default function FoodsPage() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(
    () => (filter === "all" ? FOODS : FOODS.filter((f) => f.verdict === filter)),
    [filter]
  );

  const counts = useMemo(() => ({
    all: FOODS.length,
    safe: FOODS.filter((f) => f.verdict === "safe").length,
    moderate: FOODS.filter((f) => f.verdict === "moderate").length,
    avoid: FOODS.filter((f) => f.verdict === "avoid").length,
  }), []);

  return (
    <article>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pt-14 md:pt-24 pb-12">
        <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t({ en: "Chapter IV", fr: "Chapitre IV" })}
        </div>
        <h1 className="mt-6 font-display text-[2.75rem] sm:text-[4.5rem] md:text-[6rem] display-tight text-ink-900 max-w-4xl">
          {t(content.foods.title)}
          <span className="italic text-terracotta-600" style={{ fontVariationSettings: '"SOFT" 100' }}>.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] text-ink-600">{t(content.foods.sub)}</p>
      </section>

      {/* Encouragement */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="rounded-3xl bg-cream-200/50 border hairline p-6 md:p-10 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 md:col-span-3 text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            {t({ en: "Before you scroll", fr: "Avant de lire" })}
          </div>
          <p className="col-span-12 md:col-span-9 font-display text-[1.3rem] md:text-[1.5rem] italic text-ink-800 leading-snug max-w-3xl"
             style={{ fontVariationSettings: '"SOFT" 100' }}>
            {t(content.foods.encouragement)}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-16 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {(["all", "safe", "moderate", "avoid"] as const).map((f) => {
            const isActive = filter === f;
            const label = f === "all" ? content.foods.filters.all : VERDICT_LABEL[f];
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`group inline-flex items-center gap-3 rounded-full border transition-all px-4 py-2.5 text-[0.85rem] ${
                  isActive
                    ? "bg-ink-900 text-cream-100 border-ink-900"
                    : "border-ink-900/15 text-ink-700 hover:border-ink-900/40 bg-cream-100"
                }`}
              >
                <span>{t(label)}</span>
                <span className={`font-mono text-[0.7rem] tracking-[0.15em] ${isActive ? "text-cream-100/60" : "text-ink-400"}`}>
                  {counts[f]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pb-20">
        <motion.ul layout className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-900/10 border hairline rounded-2xl overflow-hidden">
          <AnimatePresence mode="popLayout">
            {filtered.map((f, i) => {
              const conf = VERDICT_COLOR[f.verdict];
              const Icon = conf.icon;
              return (
                <motion.li
                  layout
                  key={f.key}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 120, damping: 22, delay: (i % 8) * 0.02 }}
                  className="bg-cream-100"
                >
                  <div className="p-6 md:p-8 h-full flex flex-col gap-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[0.65rem] tracking-[0.22em] uppercase font-mono text-ink-400 mb-2">
                          {t(f.group)}
                        </div>
                        <h3 className="font-display text-[1.5rem] md:text-[1.7rem] tracking-tightest text-ink-900 leading-tight">
                          {t(f.name)}
                        </h3>
                      </div>
                      <div className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.7rem] tracking-[0.12em] uppercase font-mono ${conf.bg} ${conf.text} ring-1 ${conf.ring}`}>
                        <Icon size={12} weight="bold" />
                        {t(VERDICT_LABEL[f.verdict])}
                      </div>
                    </div>
                    <p className="text-[0.95rem] text-ink-600 leading-relaxed">
                      {t(f.why)}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </section>

      {/* Continue */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-12">
        <Link
          href="/movement"
          className="group block border-t hairline py-10 md:py-14 -mx-6 md:-mx-10 px-6 md:px-10 hover:bg-cream-200/40 transition-colors"
        >
          <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            {t({ en: "Next chapter", fr: "Chapitre suivant" })}
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-6">
            <h3 className="font-display text-[2rem] md:text-[3rem] display-tight">
              V. {t(content.nav.movement)}
            </h3>
            <ArrowRight size={28} weight="light" className="text-ink-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </section>
    </article>
  );
}
