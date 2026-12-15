"use client";

import { Phone, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site } from "@/lib/site";

export default function TopBar() {
  const { t } = useI18n();
  return (
    <div className="hidden border-b border-white/10 bg-ink text-[13px] text-white/75 md:block">
      <div className="container-app flex h-9 items-center justify-between gap-4">
        <p className="hidden truncate md:block">{t.tagline}</p>
        <div className="flex w-full items-center justify-between gap-5 md:w-auto md:justify-end">
          <a href={`tel:${site.calls[0].tel}`} className="inline-flex items-center gap-1.5 hover:text-lime">
            <Phone className="h-3.5 w-3.5" />
            <span className="num-en">{site.calls[0].display}</span>
          </a>
          <a href={`tel:${site.calls[1].tel}`} className="inline-flex items-center gap-1.5 hover:text-lime">
            <Phone className="h-3.5 w-3.5" />
            <span className="num-en">{site.calls[1].display}</span>
          </a>
          <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-lime sm:inline-flex">
            <Mail className="h-3.5 w-3.5" />
            <span className="num-en">{site.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
