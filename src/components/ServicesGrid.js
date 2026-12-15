"use client";

import { Router, Wifi, HardDriveDownload, Tv, Network, Gamepad2 } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";

const icons = [Router, Wifi, HardDriveDownload, Tv, Network, Gamepad2];

export default function ServicesGrid() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-app grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.services.items.map((s, i) => {
          const Icon = icons[i];
          return (
            <article key={s.title} className="card group p-7 transition hover:-translate-y-1 hover:border-ink hover:shadow-hard dark:hover:border-lime">
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl border-2 border-ink ${
                  i % 3 === 0 ? "bg-lime text-ink" : i % 3 === 1 ? "bg-brand text-white" : "bg-white text-ink"
                }`}
              >
                <Icon className="h-7 w-7" />
              </span>
              <h2 className="mt-6 text-2xl font-bold">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-soft">{s.desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
