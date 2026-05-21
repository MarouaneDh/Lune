"use client";

import Link from "next/link";
import { useLang } from "./LanguageProvider";
import { content } from "@/lib/content";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const ROUTES = [
  { href: "/cycle", key: "cycle" as const },
  { href: "/conception", key: "conception" as const },
  { href: "/journey", key: "journey" as const },
  { href: "/foods", key: "foods" as const },
  { href: "/movement", key: "movement" as const },
];

export function Nav() {
  const { t, locale, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md transition-colors duration-500 ${
        scrolled ? "bg-cream-100/85 border-b hairline" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 flex items-center justify-between">
        <Link href="/" className="group inline-flex items-center gap-2">
          <span className="font-display text-[1.35rem] tracking-tightest text-ink-900">Lune</span>
          <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-terracotta-500 group-hover:scale-150 transition-transform" />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[0.86rem] text-ink-600">
          {ROUTES.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="relative hover:text-ink-900 transition-colors"
            >
              {t(content.nav[r.key])}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            aria-label="Toggle language"
            className="text-[0.78rem] tracking-[0.18em] font-mono text-ink-600 hover:text-ink-900 transition-colors"
          >
            {locale === "en" ? "EN · fr" : "FR · en"}
          </button>
          <button
            className="md:hidden -mr-2 p-2 text-ink-800"
            aria-label="Menu"
            onClick={() => setOpen(true)}
          >
            <List size={22} weight="light" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-cream-100 md:hidden"
          >
            <div className="flex items-center justify-between h-16 px-6 border-b hairline">
              <span className="font-display text-xl">Lune</span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="p-2 text-ink-800"
              >
                <X size={22} weight="light" />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
              }}
              className="px-8 py-10 space-y-5"
            >
              {ROUTES.map((r) => (
                <motion.li
                  key={r.href}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
                  }}
                >
                  <Link
                    href={r.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl tracking-tightest text-ink-900"
                  >
                    {t(content.nav[r.key])}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
