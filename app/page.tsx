"use client";

import { useLang } from "@/components/LanguageProvider";
import { content } from "@/lib/content";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Moon } from "@phosphor-icons/react";
import {
  HeroIllustration,
  CycleThumb,
  ConceptionThumb,
  JourneyThumb,
  FoodsThumb,
  MovementThumb,
} from "@/components/illustrations";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reassure />
      <Chapters />
      <Quote />
    </>
  );
}

function Hero() {
  const { t } = useLang();

  const word = (text: string, delay = 0) => (
    <motion.span
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 90, damping: 20, delay }}
      className="block"
    >
      {text}
    </motion.span>
  );

  return (
    <section className="relative">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 pt-10 md:pt-20 pb-20 md:pb-32">
        <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
          {/* LEFT: headline */}
          <div className="col-span-12 md:col-span-7 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 text-[0.75rem] tracking-[0.25em] uppercase text-ink-400 font-mono"
            >
              <Moon size={14} weight="light" />
              <span>{t(content.home.eyebrow)}</span>
            </motion.div>

            <h1 className="mt-7 md:mt-10 font-display text-[3rem] sm:text-[4.25rem] md:text-[5.5rem] lg:text-[6.75rem] display-tight text-ink-900">
              {word(t(content.home.heroLine1), 0.05)}
              {word(t(content.home.heroLine2), 0.18)}
              <span className="block">
                <motion.span
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 90, damping: 20, delay: 0.32 }}
                  className="italic text-terracotta-600"
                  style={{ fontVariationSettings: '"SOFT" 100' }}
                >
                  {t(content.home.heroLine3)}
                </motion.span>
              </span>
              {word(t(content.home.heroLine4), 0.46)}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-8 md:mt-12 max-w-xl text-[1.0625rem] text-ink-600 leading-relaxed"
            >
              {t(content.home.heroSub)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/cycle"
                className="group inline-flex items-center gap-3 rounded-full bg-ink-900 text-cream-100 pl-6 pr-5 py-3 text-[0.92rem] transition-transform active:scale-[0.98]"
              >
                <span>{t(content.home.ctaPrimary)}</span>
                <span className="inline-flex w-7 h-7 items-center justify-center rounded-full bg-cream-100/12 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={14} weight="bold" />
                </span>
              </Link>
              <Link
                href="/journey"
                className="inline-flex items-center gap-2 text-[0.92rem] text-ink-800 hover:text-terracotta-600"
              >
                {t(content.home.ctaSecondary)}
                <ArrowUpRight size={14} weight="bold" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="col-span-12 md:col-span-5 lg:col-span-5 relative md:translate-y-6"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-cream-300">
              <HeroIllustration className="absolute inset-0 w-full h-full" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-ink-800">
                <div className="font-mono text-[0.7rem] tracking-[0.22em] uppercase opacity-70">
                  Lune · Edition I
                </div>
                <div className="font-display text-[0.95rem] italic opacity-70">
                  Vol. nuit
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -left-4 md:-left-10 -bottom-10 hidden sm:block max-w-[16rem] rounded-2xl bg-cream-100 border hairline p-5 shadow-[0_18px_40px_-22px_rgba(28,24,19,0.18)]"
            >
              <div className="text-[0.65rem] tracking-[0.22em] uppercase text-ink-400 font-mono">
                {t({ en: "Chapter I", fr: "Chapitre I" })}
              </div>
              <div className="mt-1 font-display text-[1.1rem] tracking-tightest leading-tight">
                {t({ en: "Twenty-eight days,", fr: "Vingt-huit jours," })}
                <br />
                <span className="italic text-terracotta-600">{t({ en: "more or less.", fr: "plus ou moins." })}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* marquee */}
      <div className="border-t border-b hairline overflow-hidden">
        <div className="flex gap-12 py-4 whitespace-nowrap animate-marquee text-[0.78rem] font-mono tracking-[0.2em] uppercase text-ink-600 select-none">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12 shrink-0">
              <span>The cycle</span><span className="text-terracotta-500">·</span>
              <span>Conception, natural</span><span className="text-terracotta-500">·</span>
              <span>Conception, IVF</span><span className="text-terracotta-500">·</span>
              <span>Forty weeks</span><span className="text-terracotta-500">·</span>
              <span>Nourishment</span><span className="text-terracotta-500">·</span>
              <span>Movement</span><span className="text-terracotta-500">·</span>
              <span>The body</span><span className="text-terracotta-500">·</span>
              <span>The mind</span><span className="text-terracotta-500">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reassure() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-24 md:py-32">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        <div className="hidden md:block md:col-span-2">
          <div className="sticky top-24 text-[0.7rem] tracking-[0.25em] uppercase font-mono text-ink-400">
            · A note
          </div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <h2 className="font-display text-[2.25rem] md:text-[3.25rem] lg:text-[3.75rem] display-tight text-ink-900 max-w-3xl">
            {t(content.home.reassureTitle)}
          </h2>
          <p className="mt-8 max-w-2xl text-[1.0625rem] text-ink-600 leading-relaxed">
            {t(content.home.reassureBody)}
          </p>
        </div>
      </div>
    </section>
  );
}

function ChapterThumb({ keyName }: { keyName: string }) {
  const cls = "w-full h-full";
  switch (keyName) {
    case "cycle": return <CycleThumb className={cls} />;
    case "conception": return <ConceptionThumb className={cls} />;
    case "journey": return <JourneyThumb className={cls} />;
    case "foods": return <FoodsThumb className={cls} />;
    case "movement": return <MovementThumb className={cls} />;
    default: return null;
  }
}

function Chapters() {
  const { t } = useLang();
  const items = content.home.chapters;

  return (
    <section className="mx-auto max-w-[1400px] px-6 md:px-10 pb-20 md:pb-32">
      <div className="flex items-end justify-between mb-10 md:mb-14">
        <div className="text-[0.7rem] tracking-[0.25em] uppercase font-mono text-ink-400">
          {t(content.home.chaptersTitle)} · I—V
        </div>
        <div className="h-px flex-1 ml-6 bg-ink-900/10" />
      </div>

      <ul className="divide-y hairline border-t border-b hairline">
        {items.map((c, i) => {
          const flip = i % 2 === 1;
          return (
            <li key={c.key}>
              <Link
                href={c.href}
                className="group block py-10 md:py-14 transition-colors hover:bg-cream-200/40 -mx-6 md:-mx-10 px-6 md:px-10"
              >
                <div className={`grid grid-cols-12 gap-6 md:gap-10 items-center ${flip ? "md:flow-row-reverse" : ""}`}>
                  <div className={`col-span-12 md:col-span-2 ${flip ? "md:order-2 md:text-right" : ""}`}>
                    <div className="font-display text-[2.5rem] md:text-[3.5rem] leading-none text-ink-900 group-hover:text-terracotta-600 transition-colors">
                      {c.roman}
                    </div>
                  </div>
                  <div className={`col-span-12 md:col-span-6 ${flip ? "md:order-1" : ""}`}>
                    <div className="text-[0.72rem] tracking-[0.22em] uppercase font-mono text-ink-400 mb-2">
                      {t(c.kicker)}
                    </div>
                    <h3 className="font-display text-[2rem] md:text-[3rem] display-tight text-ink-900">
                      {t(c.title)}
                    </h3>
                    <p className="mt-4 max-w-xl text-[1rem] text-ink-600 leading-relaxed">
                      {t(c.body)}
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 text-[0.85rem] text-ink-800 group-hover:text-terracotta-600 transition-colors">
                      {t({ en: "Read the chapter", fr: "Lire le chapitre" })}
                      <ArrowUpRight size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                  <div className={`col-span-12 md:col-span-4 ${flip ? "md:order-3" : ""}`}>
                    <div className="aspect-[5/4] w-full overflow-hidden rounded-2xl bg-cream-300 transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]">
                      <ChapterThumb keyName={c.key} />
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Quote() {
  const { t } = useLang();
  return (
    <section className="mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-32">
      <div className="grid grid-cols-12 gap-6 md:gap-10">
        <div className="col-span-12 md:col-start-2 md:col-span-10">
          <div className="text-terracotta-600 font-display text-5xl leading-none">“</div>
          <blockquote className="mt-2 font-display text-[2rem] md:text-[3rem] lg:text-[3.5rem] display-tight italic text-ink-900 max-w-4xl"
            style={{ fontVariationSettings: '"SOFT" 100' }}
          >
            {t(content.home.quote).replace(/^[“"]|[”"]$/g, "")}
          </blockquote>
          <div className="mt-6 text-[0.85rem] font-mono tracking-[0.18em] text-ink-400 uppercase">
            {t(content.home.quoteAttr)}
          </div>
        </div>
      </div>
    </section>
  );
}
