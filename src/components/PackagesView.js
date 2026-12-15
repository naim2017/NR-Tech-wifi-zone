"use client";

import { useState } from "react";
import { Home, Wifi } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { hotspotPackages, homePackages } from "@/lib/packages-data";
import PackageCard from "./PackageCard";

export default function PackagesView() {
  const { t } = useI18n();
  const [tab, setTab] = useState("home");
  const data = tab === "home" ? homePackages : hotspotPackages;

  const tabs = [
    { id: "home", icon: Home, label: t.packagesPage.tabHome },
    { id: "hotspot", icon: Wifi, label: t.packagesPage.tabHotspot },
  ];

  return (
    <section className="pb-20">
      <div className="container-app">
        <div className="sticky top-[62px] z-20 -mx-4 flex flex-col items-stretch gap-2 bg-app px-4 py-3 sm:static sm:mx-0 sm:flex-row sm:items-center sm:justify-between sm:bg-transparent sm:p-0">
          <div role="tablist" aria-label={t.packagesPage.tag} className="grid grid-cols-2 rounded-xl border-2 border-app surface p-1 sm:inline-flex">
            {tabs.map((tb) => {
              const active = tab === tb.id;
              return (
                <button
                  key={tb.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(tb.id)}
                  className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition ${
                    active ? "bg-ink text-white dark:bg-lime dark:text-ink" : "text-soft hover:text-app"
                  }`}
                >
                  <tb.icon className="h-4 w-4" />
                  {tb.label}
                </button>
              );
            })}
          </div>
          <p className="text-sm text-soft">{tab === "home" ? t.packagesPage.homeNote : t.packagesPage.hotspotNote}</p>
        </div>

        <div key={tab} className="mt-4 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {data.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} kind={tab} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
