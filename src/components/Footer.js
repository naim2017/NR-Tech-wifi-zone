"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, UserRound, Heart } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, waLink } from "@/lib/site";
import { Logo, WhatsAppIcon } from "./icons";

export default function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white/75 md:pb-0">
      <div className="container-app relative grid gap-10 py-10 sm:grid-cols-2 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo forceLight className="h-11" />
          <p className="mt-5 max-w-sm leading-relaxed">{t.footer.about}</p>
          <a href={site.selfCare} target="_blank" rel="noopener noreferrer" className="btn mt-6 border-2 border-white/20 !px-4 !py-2 text-sm text-white hover:border-lime hover:text-lime">
            <UserRound className="h-4 w-4" />
            {t.selfCare}
          </a>
        </div>

        <div className="hidden md:block lg:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-lime">{t.footer.links}</h3>
          <ul className="mt-5 space-y-3">
            {[
              ["/", t.nav.home],
              ["/packages", t.nav.packages],
              ["/services", t.nav.services],
              ["/contact", t.nav.contact],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:block lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-lime">{t.footer.services}</h3>
          <ul className="mt-5 space-y-3">
            {t.services.items.map((s) => (
              <li key={s.title}>
                <Link href="/services" className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-lime">{t.footer.contact}</h3>
          <ul className="mt-5 space-y-3.5">
            {site.calls.map((c) => (
              <li key={c.tel}>
                <a href={`tel:${c.tel}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <Phone className="h-4 w-4 text-brand-400" />
                  <span className="num-en">{c.display}</span>
                </a>
              </li>
            ))}
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span className="num-en">{site.whatsapp.display}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <span className="num-en break-all">{site.email}</span>
              </a>
            </li>
            <li className="inline-flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              {t.footer.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="num-en">{year}</span> NR Tech Wifi Zone. {t.footer.rights}
          </p>
          <a
            href="https://www.linkedin.com/in/nynakram/"
            target="_blank"
            rel="noopener noreferrer"
            className="num-en inline-flex items-center gap-1.5 text-white/60 transition hover:text-lime"
          >
            Made with <Heart className="h-4 w-4 fill-[#F2453D] text-[#F2453D]" aria-label="love" /> by{" "}
            <span className="font-bold text-white underline decoration-lime decoration-2 underline-offset-4">Akram</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
