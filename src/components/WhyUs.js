"use client";

import { Gamepad2, Server, Cable, Moon, ReceiptText, Clock3 } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";

const icons = [Gamepad2, Server, Cable, Moon, ReceiptText, Clock3];

export default function WhyUs() {
  const { t } = useI18n();
  const c = t.why;

  return (
    <section className="section border-y-2 border-app bg-app-soft">
      <div className="container-app">
        <span className="tag">{c.tag}</span>
        <h2 className="heading mt-3 max-w-2xl">{c.title}</h2>
        <p className="sub-heading mt-3">{c.sub}</p>

        <div className="mt-10 grid gap-[2px] overflow-hidden rounded-2xl border-2 border-app bg-[rgb(var(--border))] sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <div key={item.title} className="surface group relative flex gap-4 p-5 md:block md:p-8">
                <span className="num-display absolute right-6 top-5 hidden text-xl font-bold text-muted md:block">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border-2 border-ink transition-transform group-hover:-rotate-6 ${
                    i % 2 === 0 ? "bg-lime text-ink" : "bg-brand text-white"
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <div>
                  <h3 className="text-lg font-bold md:mt-5 md:text-xl">{item.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-soft md:mt-2 md:text-base">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
