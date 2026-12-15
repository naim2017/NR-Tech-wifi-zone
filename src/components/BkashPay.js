"use client";

import { useState } from "react";
import { Copy, Check, Info } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, num } from "@/lib/site";
import { PayArt } from "./Illustrations";

export default function BkashPay() {
  const { t, lang } = useI18n();
  const p = t.pay;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.bkash.replace(/-/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="payment" className="section">
      <div className="container-app">
        <div className="grid overflow-hidden rounded-3xl border-2 border-app surface lg:grid-cols-2">
          <div className="p-5 md:p-10 lg:p-12">
            <span className="tag">{p.tag}</span>
            <h2 className="heading mt-3">{p.title}</h2>
            <p className="sub-heading mt-3">{p.sub}</p>

            <div className="mt-7 rounded-2xl border-2 border-dashed border-bkash/50 bg-bkash/5 p-5">
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-bkash">
                {p.numberLabel} · {p.merchant}
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <span className="num-display text-4xl font-extrabold tracking-wide md:text-5xl">{site.bkash}</span>
                <button
                  type="button"
                  onClick={copy}
                  className={`btn !px-4 !py-2 text-sm ${copied ? "bg-lime text-ink" : "bg-bkash text-white hover:bg-[#c40f5e]"}`}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? t.copied : t.copy}
                </button>
              </div>
            </div>

            <ol className="mt-7 space-y-3.5">
              {p.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-ink text-sm font-bold text-white dark:bg-lime dark:text-ink">
                    {num(i + 1, lang)}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>

            <p className="mt-7 flex items-start gap-2 text-sm text-soft">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {p.other}
            </p>
          </div>

          <div className="relative flex min-h-[280px] items-center justify-center bg-bkash p-6 md:min-h-[340px]">
            <div className="stripes-ink absolute inset-0 opacity-40" />
            <PayArt className="relative w-full max-w-[340px]" label={p.success} />
          </div>
        </div>
      </div>
    </section>
  );
}
