"use client";

import { MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";

// Lime strip that scrolls through the areas we cover.
export default function AreaTicker() {
  const { t } = useI18n();
  const items = [...t.coverage.areas, ...t.coverage.areas];

  return (
    <div className="overflow-hidden border-y-2 border-ink bg-lime py-3 text-ink">
      <div className="flex w-max animate-marquee items-center">
        {items.map((a, i) => (
          <span key={`${a}-${i}`} className="flex items-center gap-2 px-6 font-display text-lg font-bold">
            <MapPin className="h-4 w-4" strokeWidth={2.5} />
            {a}
          </span>
        ))}
      </div>
    </div>
  );
}
