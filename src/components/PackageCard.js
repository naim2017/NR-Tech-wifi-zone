"use client";

import { motion } from "framer-motion";
import { ArrowRight, Infinity as InfinityIcon, Server, Headphones, Tv, HardDriveDownload, Gamepad2, PhoneCall, Flame, Star } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { MAX_SPEED, MAX_DAYS } from "@/lib/packages-data";
import { waLink, num } from "@/lib/site";
import { PackageArt } from "./Illustrations";

const perkIcons = {
  unlimited: InfinityIcon,
  bdix: Server,
  support: Headphones,
  iptv: Tv,
  ftp: HardDriveDownload,
  gaming: Gamepad2,
};

const SEGMENTS = 12;

export default function PackageCard({ pkg, kind = "home", index = 0 }) {
  const { lang, t } = useI18n();
  const featured = pkg.badge === "popular";
  const isValue = pkg.badge === "value";
  const name = lang === "bn" ? pkg.nameBn : pkg.nameEn;

  const ratio = kind === "home" ? pkg.speed / MAX_SPEED : pkg.duration / MAX_DAYS;
  const filled = Math.max(1, Math.round(ratio * SEGMENTS));

  // Featured card is always dark ("ink") so it pops in both themes
  const tone = featured
    ? {
        card: "bg-ink text-white border-lime shadow-hard",
        soft: "text-white/60",
        line: "border-white/10",
        empty: "bg-white/10",
        art: "text-lime opacity-30",
        perkIcon: "text-lime",
        btn: "btn-lime w-full",
      }
    : {
        card: "surface text-app border-app hover:border-app-strong",
        soft: "text-soft",
        line: "border-app",
        empty: "bg-[rgb(var(--border))]",
        art: "text-brand opacity-20 dark:opacity-30",
        perkIcon: "text-accent",
        btn: "btn-outline w-full hover:!bg-ink hover:!text-white hover:!border-ink dark:hover:!bg-lime dark:hover:!text-ink dark:hover:!border-lime",
      };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
      className={`relative isolate flex h-full flex-col rounded-2xl border-2 p-6 transition duration-200 ${tone.card}`}
    >
      <PackageArt id={pkg.id} className={`pointer-events-none absolute right-4 top-12 -z-10 w-[108px] ${tone.art}`} />

      {/* Top row: plan name + badge */}
      <div className="flex items-center justify-between gap-3">
        <span className={`text-sm font-bold uppercase tracking-[0.12em] ${tone.soft}`}>{name}</span>
        {featured && (
          <span className="inline-flex items-center gap-1 rounded-md bg-lime px-2 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink">
            <Flame className="h-3 w-3" />
            {t.pkg.popular}
          </span>
        )}
        {isValue && (
          <span className="inline-flex items-center gap-1 rounded-md bg-brand px-2 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
            <Star className="h-3 w-3 fill-current" />
            {t.pkg.value}
          </span>
        )}
      </div>

      {/* Headline: speed (home) or days (hotspot) */}
      <div className="mt-4 flex items-end gap-2">
        {kind === "home" ? (
          <>
            <span className="num-display text-7xl font-extrabold leading-[0.85]">{pkg.speed}</span>
            <span className="num-display pb-1 text-2xl font-bold">Mbps</span>
          </>
        ) : (
          <span className="text-5xl font-bold leading-none font-display">{t.pkg.days(num(pkg.duration, lang))}</span>
        )}
      </div>

      {/* Stat bar */}
      <div className="mt-4 flex gap-1" aria-hidden="true">
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <span
            key={i}
            className={`h-2.5 flex-1 rounded-[2px] ${i < filled ? (featured ? "bg-lime" : "bg-brand") : tone.empty}`}
          />
        ))}
      </div>

      {/* Price */}
      <div className={`mt-5 flex items-baseline gap-1 border-t-2 border-dashed pt-5 ${tone.line}`}>
        <span className="num-display text-2xl font-bold">৳</span>
        <span className="num-display text-5xl font-extrabold leading-none">{pkg.price}</span>
        <span className={`ml-1 text-sm font-semibold ${tone.soft}`}>
          {kind === "home" ? t.pkg.perMonth : t.pkg.forDays(num(pkg.duration, lang))}
        </span>
      </div>

      {/* Perks */}
      <ul className="mt-5 space-y-2.5 text-sm">
        {kind === "home" && pkg.freeMinutes ? (
          <li className="flex items-center gap-2.5 font-semibold">
            <PhoneCall className={`h-4 w-4 shrink-0 ${featured ? "text-lime" : "text-brand"}`} />
            {t.pkg.freeMinutes(num(pkg.freeMinutes, lang))}
          </li>
        ) : null}
        {pkg.perks.map((perk) => {
          const Icon = perkIcons[perk];
          return (
            <li key={perk} className="flex items-center gap-2.5">
              <Icon className={`h-4 w-4 shrink-0 ${tone.perkIcon}`} />
              <span>{t.perks[perk]}</span>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pt-6">
        <a
          href={waLink(t.pkg.waMessage(`${name} (${kind === "home" ? `${pkg.speed} Mbps` : t.pkg.days(pkg.duration)}, ৳${pkg.price})`))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${tone.btn} group`}
        >
          {t.pkg.choose}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </motion.article>
  );
}
