"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { site, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function ContactContent() {
  const { t } = useI18n();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    const text = `*${c.waIntro}*\n${c.waName}: ${form.name}\n${c.waPhone}: ${form.phone}\n${c.waMessage}: ${form.message}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  const channels = [
    { icon: WhatsAppIcon, tone: "bg-[#25D366] text-white", title: c.whatsappTitle, desc: c.whatsappDesc, lines: [[site.whatsapp.display, waLink()]], external: true },
    { icon: Phone, tone: "bg-brand text-white", title: c.callTitle, desc: c.callDesc, lines: site.calls.map((p) => [p.display, `tel:${p.tel}`]) },
    { icon: Mail, tone: "bg-lime text-ink", title: c.emailTitle, desc: c.emailDesc, lines: [[site.email, `mailto:${site.email}`]] },
    { icon: MapPin, tone: "bg-white text-ink", title: c.addressTitle, desc: c.addressDesc, lines: [[c.viewMap, site.mapUrl]], external: true, plain: true },
  ];

  return (
    <>
      <section className="pt-12">
        <div className="container-app grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((ch) => (
            <div key={ch.title} className="card p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-xl border-2 border-ink ${ch.tone}`}>
                <ch.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-lg font-bold">{ch.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-soft">{ch.desc}</p>
              <div className="mt-4 space-y-1.5">
                {ch.lines.map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    target={ch.external ? "_blank" : undefined}
                    rel={ch.external ? "noopener noreferrer" : undefined}
                    className={`group flex items-center gap-1.5 font-bold text-brand ${ch.plain ? "" : "num-en"} break-all`}
                  >
                    {label}
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-app grid gap-6 lg:grid-cols-5">
          <div className="card p-6 md:p-8 lg:col-span-3">
            <h2 className="text-2xl font-bold md:text-3xl">{c.formTitle}</h2>
            <p className="mt-2 text-soft">{c.formSub}</p>
            <form onSubmit={onSubmit} className="mt-7 space-y-4">
              <Field label={c.name} value={form.name} onChange={(v) => setForm({ ...form, name: v })} autoComplete="name" />
              <Field label={c.phone} value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} type="tel" autoComplete="tel" />
              <Field label={c.message} value={form.message} onChange={(v) => setForm({ ...form, message: v })} textarea />
              <button type="submit" className="btn-primary w-full !py-3.5">
                <Send className="h-5 w-5" />
                {c.send}
              </button>
            </form>
          </div>

          <div id="coverage" className="card p-6 md:p-8 lg:col-span-2">
            <span className="tag">{c.coverageTitle}</span>
            <h2 className="mt-3 text-xl font-bold md:text-2xl">{c.coverageSub}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {t.coverage.areas.map((a) => (
                <li key={a} className="inline-flex items-center gap-1.5 rounded-lg border-2 border-app px-3 py-1.5 text-sm font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-brand" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-6 overflow-hidden rounded-2xl border-2 border-app">
              <iframe
                src={site.mapEmbed}
                className="h-60 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="NR Tech office map"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, value, onChange, type = "text", textarea, autoComplete }) {
  const cls =
    "mt-2 w-full rounded-xl border-2 border-app surface px-4 py-3 text-app placeholder:text-muted transition focus:border-brand focus:outline-none";
  return (
    <label className="block">
      <span className="text-sm font-bold">{label}</span>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} required rows={4} className={`${cls} resize-none`} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required autoComplete={autoComplete} className={cls} />
      )}
    </label>
  );
}
