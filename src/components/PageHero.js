"use client";

import { useI18n } from "@/lib/i18n-context";
import { SpeedArt, RouterArt, FaqArt } from "./Illustrations";

const arts = {
  speed: <SpeedArt className="w-full" />,
  router: <RouterArt className="mx-auto w-3/4" wave="#C6F432" />,
  chat: <FaqArt className="mx-auto w-4/5" />,
};

// Top banner for inner pages. `k` picks the copy block from translations.
export default function PageHero({ k, art }) {
  const { t } = useI18n();
  const c = t[k];

  return (
    <section className="relative overflow-hidden border-b-2 border-app">
      <div className="dots absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-app relative grid items-center gap-10 py-8 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="tag">{c.tag}</span>
          <h1 className="mt-3 text-[2rem] font-extrabold leading-[1.2] md:mt-4 md:text-6xl">{c.title}</h1>
          <p className="sub-heading mt-3 max-w-2xl md:mt-5">{c.sub}</p>
        </div>
        {art && (
          <div className="hidden lg:col-span-5 lg:block">
            <div className="rounded-3xl border-2 border-ink bg-ink p-8 shadow-hard dark:border-[rgb(var(--border))]">{arts[art]}</div>
          </div>
        )}
      </div>
    </section>
  );
}
