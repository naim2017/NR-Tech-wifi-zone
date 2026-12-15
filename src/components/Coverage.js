"use client";

import { MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site } from "@/lib/site";
import { CoverageArt } from "./Illustrations";

export default function Coverage() {
  const { t } = useI18n();
  const c = t.coverage;

  return (
    <section id="coverage" className="section border-y-2 border-app bg-app-soft">
      <div className="container-app grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="tag">{c.tag}</span>
          <h2 className="heading mt-3">{c.title}</h2>
          <p className="sub-heading mt-3">{c.sub}</p>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {c.areas.map((a) => (
              <li key={a} className="inline-flex items-center gap-2 rounded-xl border-2 border-app surface px-4 py-2.5 font-semibold">
                <MapPin className="h-4 w-4 text-brand" />
                {a}
              </li>
            ))}
          </ul>

          <p className="mt-7 text-soft">
            {c.notListed}{" "}
            <a href={`tel:${site.calls[0].tel}`} className="inline-flex items-center gap-1 font-bold text-app underline decoration-lime decoration-[3px] underline-offset-4">
              <Phone className="h-4 w-4" />
              <span className="num-en">{site.calls[0].display}</span>
            </a>
          </p>
        </div>

        <div className="rounded-3xl border-2 border-ink bg-ink p-4 shadow-hard dark:border-[rgb(var(--border))] sm:p-6">
          <CoverageArt className="w-full" />
        </div>
      </div>
    </section>
  );
}
