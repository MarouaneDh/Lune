"use client";

import { useLang } from "./LanguageProvider";
import { content } from "@/lib/content";
import Link from "next/link";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t hairline bg-cream-200/40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-display text-3xl tracking-tightest">Lune</div>
            <p className="mt-4 max-w-sm text-[0.95rem] text-ink-600 leading-relaxed">
              {t(content.tagline)}
            </p>
          </div>
          <div className="md:col-span-4">
            <div className="text-[0.7rem] tracking-[0.22em] uppercase text-ink-400 mb-4">
              {t({ en: "Chapters", fr: "Chapitres" })}
            </div>
            <ul className="space-y-2.5 text-[0.92rem] text-ink-600">
              {(["cycle","conception","journey","foods","movement"] as const).map(k => (
                <li key={k}>
                  <Link href={`/${k}`} className="hover:text-ink-900">{t(content.nav[k])}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="text-[0.7rem] tracking-[0.22em] uppercase text-ink-400 mb-4">
              {t({ en: "A note", fr: "Une note" })}
            </div>
            <p className="text-[0.85rem] text-ink-600 leading-relaxed">
              {t(content.common.footerNote)}
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t hairline flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[0.75rem] font-mono text-ink-400">
          <div>© {year} Lune Journal</div>
          <div className="tracking-[0.2em]">{t({ en: "MADE WITH CARE", fr: "FAIT AVEC SOIN" })}</div>
        </div>
      </div>
    </footer>
  );
}
