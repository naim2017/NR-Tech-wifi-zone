"use client";

import { useState } from "react";
import { Plus, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { getFaqs } from "@/lib/packages-data";
import { site, waLink } from "@/lib/site";
import { FaqArt } from "./Illustrations";

export default function FAQ({ limit }) {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(0);
  const faqs = getFaqs(lang).slice(0, limit ?? undefined);

  return (
    <section id="faq" className="section">
      <div className="container-app">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: title + art + contact */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="tag">{t.faq.tag}</span>
              <h2 className="heading mt-3">{t.faq.title}</h2>
              <p className="sub-heading mt-3">{t.faq.sub}</p>

              <FaqArt className="mt-8 hidden w-full max-w-[300px] lg:block" />

              <div className="mt-8 rounded-2xl border-2 border-dashed border-app p-5">
                <p className="font-display text-lg font-bold">{t.faq.stillAsk}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={`tel:${site.calls[0].tel}`} className="btn-primary !px-4 !py-2.5 text-sm">
                    <Phone className="h-4 w-4" />
                    <span className="num-en">{site.calls[0].display}</span>
                  </a>
                  <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-outline !px-4 !py-2.5 text-sm">
                    {t.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: questions */}
          <div className="lg:col-span-8">
            <ul className="divide-y-2 divide-[rgb(var(--border))] border-y-2 border-app">
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <li key={faq.q}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="group flex w-full items-center gap-4 py-5 text-left"
                      >
                        <span className="num-display w-8 shrink-0 text-xl font-bold text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-display text-lg font-semibold md:text-xl">{faq.q}</span>
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border-2 transition ${
                            isOpen ? "rotate-45 border-lime bg-lime text-ink" : "border-app text-app group-hover:border-app-strong"
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-${i}`}
                      className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-12 pr-12 text-base leading-relaxed text-soft">{faq.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
