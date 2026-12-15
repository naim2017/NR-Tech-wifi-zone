"use client";

import { Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, waLink } from "@/lib/site";
import { RouterArt } from "./Illustrations";
import { WhatsAppIcon } from "./icons";

export default function FinalCTA() {
  const { t } = useI18n();

  return (
    <section className="pb-12 pt-6 md:pb-20">
      <div className="container-app">
        <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-brand text-white shadow-hard-ink dark:border-brand dark:shadow-hard">
          <div className="stripes-ink absolute inset-0 opacity-30" />
          <div className="relative grid items-center gap-8 p-6 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <h2 className="text-3xl font-extrabold md:text-5xl">{t.cta.title}</h2>
              <p className="mt-3 max-w-xl text-lg text-white/85">{t.cta.sub}</p>
              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <a href={`tel:${site.calls[0].tel}`} className="btn border-2 border-ink bg-white text-ink hover:bg-lime">
                  <Phone className="h-5 w-5" />
                  <span className="num-en">{site.calls[0].display}</span>
                </a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn border-2 border-ink bg-ink text-white hover:bg-black">
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  {t.cta.whatsapp}
                </a>
              </div>
            </div>
            <RouterArt className="hidden w-60 md:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
