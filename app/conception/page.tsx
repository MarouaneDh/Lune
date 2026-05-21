"use client";

import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkle, Flask } from "@phosphor-icons/react";
import Link from "next/link";
import {
  NaturalStep1, NaturalStep2, NaturalStep3, NaturalStep4, NaturalStep5,
  IvfStep1, IvfStep2, IvfStep3, IvfStep4, IvfStep5,
} from "@/components/illustrations";

const NATURAL = [NaturalStep1, NaturalStep2, NaturalStep3, NaturalStep4, NaturalStep5];
const IVF = [IvfStep1, IvfStep2, IvfStep3, IvfStep4, IvfStep5];

type Mode = "natural" | "ivf";

export default function ConceptionPage() {
  const { t } = useLang();
  const [mode, setMode] = useState<Mode>("natural");

  const steps = mode === "natural" ? content.conception.naturalSteps : content.conception.ivfSteps;
  const intro = mode === "natural" ? content.conception.naturalIntro : content.conception.ivfIntro;
  const sectionTitle = mode === "natural" ? content.conception.naturalTitle : content.conception.ivfTitle;

  return (
    <article>
      {/* Header */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 pt-14 md:pt-24 pb-12">
        <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t({ en: "Chapter II", fr: "Chapitre II" })}
        </div>
        <h1 className="mt-6 font-display text-[2.75rem] sm:text-[4rem] md:text-[5.5rem] display-tight text-ink-900 max-w-5xl">
          {t(content.conception.title)}
        </h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] text-ink-600">{t(content.conception.sub)}</p>
      </section>

      {/* Mode toggle */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mb-12">
        <div className="inline-flex p-1 rounded-full bg-cream-200/70 border hairline relative">
          <motion.div
            className="absolute top-1 bottom-1 rounded-full bg-ink-900"
            initial={false}
            animate={{
              left: mode === "natural" ? "4px" : "50%",
              right: mode === "natural" ? "50%" : "4px",
            }}
            transition={{ type: "spring", stiffness: 200, damping: 24 }}
          />
          {(["natural", "ivf"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`relative z-10 flex items-center gap-2 px-5 md:px-7 py-2.5 text-[0.85rem] tracking-[0.1em] uppercase font-mono transition-colors ${
                mode === m ? "text-cream-100" : "text-ink-600"
              }`}
            >
              {m === "natural" ? <Sparkle size={14} weight="light" /> : <Flask size={14} weight="light" />}
              {m === "natural"
                ? t({ en: "Natural", fr: "Naturelle" })
                : t({ en: "IVF", fr: "FIV" })}
            </button>
          ))}
        </div>
      </section>

      <AnimatePresence mode="wait">
        <motion.section
          key={mode}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ type: "spring", stiffness: 90, damping: 22 }}
          className="mx-auto max-w-[1400px] px-6 md:px-10"
        >
          {/* Section title + intro */}
          <div className="grid grid-cols-12 gap-8 md:gap-12 mb-16">
            <div className="col-span-12 md:col-span-5">
              <h2 className="font-display text-[2.25rem] md:text-[3rem] display-tight">{t(sectionTitle)}</h2>
            </div>
            <div className="col-span-12 md:col-span-7">
              <p className="font-display italic text-[1.3rem] md:text-[1.6rem] text-ink-800 leading-snug"
                 style={{ fontVariationSettings: '"SOFT" 100' }}>
                {t(intro)}
              </p>
            </div>
          </div>

          {/* Steps */}
          <ol className="space-y-0">
            {steps.map((s, i) => {
              const StepIllustration = (mode === "natural" ? NATURAL : IVF)[i];
              return (
                <li key={s.n} className="border-t hairline">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 90, damping: 22, delay: i * 0.05 }}
                    className="grid grid-cols-12 gap-6 md:gap-10 py-10 md:py-16 items-center"
                  >
                    <div className="col-span-3 md:col-span-2">
                      <div className="font-mono text-[0.78rem] tracking-[0.2em] text-ink-400 uppercase">{s.n}</div>
                    </div>
                    <div className="col-span-9 md:col-span-5">
                      <h3 className="font-display text-[1.75rem] md:text-[2.5rem] display-tight text-ink-900">
                        {t(s.title)}
                      </h3>
                      <p className="mt-4 max-w-xl text-[1rem] text-ink-600 leading-relaxed">{t(s.body)}</p>
                    </div>
                    <div className="col-span-12 md:col-span-5">
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-cream-300">
                        <StepIllustration className="w-full h-full" />
                      </div>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>

          {/* Closing note for IVF */}
          {mode === "ivf" && (
            <div className="mt-16 border-t hairline pt-12 grid grid-cols-12 gap-8">
              <div className="col-span-12 md:col-span-4">
                <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
                  {t({ en: "By the numbers", fr: "En chiffres" })}
                </div>
                <h3 className="mt-3 font-display text-[1.75rem] md:text-[2.25rem] display-tight">
                  {t(content.conception.successTitle)}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="text-[1.0625rem] text-ink-600 leading-relaxed max-w-2xl">
                  {t(content.conception.successBody)}
                </p>
              </div>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      {/* Continue */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10 mt-32">
        <Link
          href="/journey"
          className="group block border-t hairline py-10 md:py-14 -mx-6 md:-mx-10 px-6 md:px-10 hover:bg-cream-200/40 transition-colors"
        >
          <div className="text-[0.72rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            {t({ en: "Next chapter", fr: "Chapitre suivant" })}
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-6">
            <h3 className="font-display text-[2rem] md:text-[3rem] display-tight">
              III. {t(content.nav.journey)}
            </h3>
            <ArrowRight size={28} weight="light" className="text-ink-800 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </section>
    </article>
  );
}
