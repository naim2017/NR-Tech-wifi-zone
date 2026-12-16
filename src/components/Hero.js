"use client";

import Link from "next/link";
import { Phone, ArrowRight, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site } from "@/lib/site";
import { HeroArt } from "./Illustrations";

export default function Hero() {
  const { t } = useI18n();
  const h = t.hero;

  return (
    <section className="relative overflow-hidden">
      <div className="container-app grid items-center gap-12 pb-14 pt-6 md:grid-cols-12 md:gap-6 md:pb-16 md:pt-10 lg:gap-10 lg:pb-20 lg:pt-14">
        <div className="md:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-app px-3.5 py-1.5 text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-lime" />
            </span>
            {h.badge}
          </span>

          {/* Each phrase stays on one line; lines only break between phrases */}
          <h1 className="mt-6 text-[2.1rem] font-extrabold leading-[1.3] sm:text-5xl md:text-[2.15rem] lg:text-[3.1rem] xl:text-[3.9rem]">
            <span className="block">
              <span className="whitespace-nowrap">{h.line1}</span> <span className="marker whitespace-nowrap">{h.line1Accent}</span>
            </span>
            <span className="block">
              <span className="whitespace-nowrap">{h.line2}</span> <span className="marker whitespace-nowrap">{h.line2Accent}</span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft md:text-base lg:text-lg">{h.sub}</p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <a href={`tel:${site.calls[0].tel}`} className="btn-primary !px-3 !py-3.5 text-[15px] sm:!px-7 sm:text-base md:!px-4 md:text-sm lg:!px-7 lg:text-base">
              <Phone className="h-5 w-5" />
              <span className="sm:hidden">{t.callNow}</span>
              <span className="hidden sm:inline">{h.cta1}</span>
            </a>
            <Link href="/packages" className="btn-outline group !px-3 !py-3.5 text-[15px] sm:!px-7 sm:text-base md:!px-4 md:text-sm lg:!px-7 lg:text-base">
              {h.cta2}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-semibold">
            {h.chips.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-md bg-lime text-ink">
                  <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative md:col-span-6">
          <div className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-lime p-3 shadow-hard-ink dark:border-lime dark:shadow-hard-brand sm:p-5">
            <div className="stripes-ink absolute inset-0 opacity-50" />
            <HeroArt className="relative w-full" />
          </div>

          <div className="absolute -left-2 top-5 -rotate-6 rounded-2xl border-2 border-ink bg-brand px-4 py-2.5 text-white shadow-hard-ink sm:-left-6 sm:top-8">
            <div className="text-xs font-bold opacity-90">{h.priceFrom}</div>
            <div className="num-display text-5xl font-extrabold leading-none">500</div>
            <div className="text-xs font-bold opacity-90">{h.priceFromUnit}</div>
          </div>

          <div className="absolute -bottom-5 right-3 rotate-3 rounded-2xl border-2 border-ink bg-white px-4 py-2 text-ink shadow-hard-ink sm:right-6">
            {h.speedPre && <span className="mr-1.5 text-sm font-bold">{h.speedPre}</span>}
            <span className="num-display text-4xl font-extrabold leading-none">150</span>
            <span className="num-display ml-1 text-xl font-bold">Mbps</span>
            {h.speedPost && <span className="ml-1.5 text-sm font-bold">{h.speedPost}</span>}
          </div>
        </div>
      </div>

      <div className="border-y-2 border-app">
        <div className="container-app grid grid-cols-2 md:grid-cols-4">
          {h.stats.map((s, i) => (
            <div
              key={s.label}
              className={`border-app px-4 py-6 md:px-6 ${i % 2 === 0 ? "border-r-2" : ""} ${i < 2 ? "border-b-2 md:border-b-0" : ""} ${
                i !== 3 ? "md:border-r-2" : ""
              } ${i === 0 ? "md:pl-0" : ""}`}
            >
              <div className="font-display text-4xl font-bold leading-none md:text-5xl">{s.value}</div>
              <div className="mt-2 text-sm font-medium text-soft">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
