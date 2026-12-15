"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Wifi, Phone, LayoutGrid, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site } from "@/lib/site";

// App-style bottom tab bar, phones only. Desktop keeps the top navigation.
export default function MobileNav() {
  const { t } = useI18n();
  const pathname = usePathname();

  const tabs = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/packages", label: t.nav.packages, icon: Wifi },
    null, // raised Call button sits in the middle
    { href: "/services", label: t.nav.services, icon: LayoutGrid },
    { href: "/contact", label: t.nav.contact, icon: MessageCircle },
  ];

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-app bg-[rgb(var(--surface)/0.96)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid h-[68px] max-w-md grid-cols-5 items-center">
        {tabs.map((tab) => {
          if (!tab) {
            return (
              <li key="call" className="flex justify-center">
                <a href={`tel:${site.calls[0].tel}`} className="-mt-9 flex flex-col items-center gap-1.5">
                  <span className="grid h-[58px] w-[58px] place-items-center rounded-2xl border-2 border-ink bg-brand text-white shadow-hard-ink dark:border-lime dark:shadow-none">
                    <Phone className="h-6 w-6" />
                  </span>
                  <span className="text-[11px] font-bold leading-none text-app">{t.callNow}</span>
                </a>
              </li>
            );
          }
          const active = pathname === tab.href;
          const Icon = tab.icon;
          return (
            <li key={tab.href}>
              <Link href={tab.href} aria-current={active ? "page" : undefined} className="flex flex-col items-center gap-1.5">
                <span
                  className={`grid h-8 w-14 place-items-center rounded-full transition-colors ${
                    active ? "bg-lime text-ink" : "text-soft"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
                </span>
                <span className={`text-[11px] font-semibold leading-none ${active ? "text-app" : "text-muted"}`}>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
