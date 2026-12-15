"use client";

import { useI18n } from "@/lib/i18n-context";

export default function LangToggle({ className = "" }) {
  const { lang, toggleLang } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
      className={`inline-flex h-10 items-center rounded-lg border-2 border-app px-1 text-xs font-bold transition hover:border-app-strong ${className}`}
    >
      <span className={`rounded-md px-2 py-1 ${lang === "bn" ? "bg-ink text-white dark:bg-lime dark:text-ink" : "text-muted"}`}>বাং</span>
      <span className={`num-en rounded-md px-2 py-1 ${lang === "en" ? "bg-ink text-white dark:bg-lime dark:text-ink" : "text-muted"}`}>EN</span>
    </button>
  );
}
