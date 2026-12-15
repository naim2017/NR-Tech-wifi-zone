"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { homePackages } from "@/lib/packages-data";
import PackageCard from "./PackageCard";

export default function HomePackages() {
  const { t } = useI18n();
  const c = t.homePackages;

  return (
    <section id="packages" className="section">
      <div className="container-app">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="tag">{c.tag}</span>
            <h2 className="heading mt-3">{c.title}</h2>
            <p className="sub-heading mt-3 max-w-xl">{c.sub}</p>
          </div>
          <Link href="/packages" className="btn-outline group shrink-0 self-start md:self-auto">
            {c.viewAll}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 pt-1 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:p-0 lg:grid-cols-3">
          {homePackages.map((pkg, i) => (
            <div key={pkg.id} className="w-[82%] shrink-0 snap-center sm:w-auto">
              <PackageCard pkg={pkg} index={i} />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-muted sm:hidden">{c.swipe}</p>
      </div>
    </section>
  );
}
