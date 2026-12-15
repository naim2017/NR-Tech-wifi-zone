"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, UserRound } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, waLink } from "@/lib/site";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";
import { Logo, WhatsAppIcon } from "./icons";

const links = [
  { href: "/", key: "home" },
  { href: "/packages", key: "packages" },
  { href: "/services", key: "services" },
  { href: "/contact", key: "contact" },
];

export default function Header() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b-2 transition-colors ${
        scrolled || open ? "border-app bg-[rgb(var(--bg)/0.92)] backdrop-blur" : "border-transparent bg-app"
      }`}
    >
      <div className="container-app flex h-[60px] items-center justify-between gap-3 md:h-[72px]">
        <Link href="/" aria-label="NR Tech Wifi Zone" className="shrink-0">
          <Logo className="h-8 md:h-10" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`relative px-4 py-2 font-semibold transition ${active ? "text-app" : "text-soft hover:text-app"}`}
              >
                {t.nav[l.key]}
                {active && <span className="absolute inset-x-4 -bottom-[1px] h-1 rounded-full bg-lime" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
          <a href={site.selfCare} target="_blank" rel="noopener noreferrer" className="btn-outline hidden !px-4 !py-2 text-sm xl:inline-flex">
            <UserRound className="h-4 w-4" />
            {t.selfCare}
          </a>
          <a href={`tel:${site.calls[0].tel}`} className="btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">
            <Phone className="h-4 w-4" />
            {t.callNow}
          </a>
          <a
            href={site.selfCare}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.selfCare}
            className="grid h-10 w-10 place-items-center rounded-lg border-2 border-app md:hidden"
          >
            <UserRound className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="hidden h-10 w-10 place-items-center rounded-lg border-2 border-app md:grid lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="hidden border-t-2 border-app bg-app md:block lg:hidden">
          <div className="container-app py-4">
            <nav className="grid gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-xl px-4 py-3 text-lg font-bold ${pathname === l.href ? "bg-lime text-ink" : "hover:surface-2"}`}
                >
                  {t.nav[l.key]}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid gap-2 border-t-2 border-app pt-4 text-sm">
              {site.calls.map((c) => (
                <a key={c.tel} href={`tel:${c.tel}`} className="flex items-center gap-3 rounded-lg px-4 py-2.5 hover:surface-2">
                  <Phone className="h-4 w-4 text-brand" />
                  <span className="num-en font-semibold">{c.display}</span>
                </a>
              ))}
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg px-4 py-2.5 hover:surface-2">
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span className="num-en font-semibold">{site.whatsapp.display}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-lg px-4 py-2.5 hover:surface-2">
                <Mail className="h-4 w-4 text-brand" />
                <span className="num-en font-semibold">{site.email}</span>
              </a>
              <a href={site.selfCare} target="_blank" rel="noopener noreferrer" className="btn-outline mt-2 w-full">
                <UserRound className="h-4 w-4" />
                {t.selfCare}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
