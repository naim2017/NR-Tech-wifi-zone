"use client";

import { ListChecks, MessageCircle, Router, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const icons = [ListChecks, MessageCircle, Router];

export default function RegisterSteps() {
  const { t } = useI18n();
  const c = t.steps;

  return (
    <section className="section">
      <div className="container-app">
        <span className="tag">{c.tag}</span>
        <h2 className="heading mt-3">{c.title}</h2>
        <p className="sub-heading mt-3">{c.sub}</p>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {c.items.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.title} className="card relative p-7">
                <div className="flex items-start justify-between">
                  <span className="outline-num num-display text-6xl font-extrabold leading-none md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{step.desc}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <a href={`tel:${site.calls[0].tel}`} className="btn-primary">
            <Phone className="h-4 w-4" />
            {c.cta} <span className="num-en">{site.calls[0].display}</span>
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            {t.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
