"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight, CreditCard, MapPin, Package, PlugZap, Send, Trash2, User, WifiOff, X } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { translations } from "@/lib/translations";
import { findAnswer, answerLang, hasSalam } from "@/lib/chat-answers";
import { loadChat, saveChat, loadStrikes, saveStrikes } from "@/lib/chat-store";
import { waLink, num } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const chipClass =
  "inline-flex items-center gap-1.5 rounded-lg border-2 border-app px-3 py-1.5 text-[13px] font-semibold transition hover:border-app-strong";

const TYPING_MS = 900; // a short "typing…" pause before each reply
const RUDE_WARNINGS = 3; // the rude message after these blocks the chat
const QUICK_ICONS = [Package, PlugZap, CreditCard, MapPin, WifiOff]; // same order as chat.quick

// Today's messages show the time; older saved ones also show the day
function timeOf(at, lang) {
  const date = new Date(at);
  const today = date.toDateString() === new Date().toDateString();
  return date.toLocaleString(lang === "bn" ? "bn-BD" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    ...(!today && { day: "numeric", month: "short" }),
  });
}

// The chat takes plain questions only. React already shows everything as text,
// so nothing typed here can run; this also keeps markup and code out of the box.
const looksLikeCode = (text) => /[<>{}`]|javascript:|=>|\bfunction\s*\(|\bon\w+\s*=|;\s*$/i.test(text);
const clean = (text) => text.replace(/<[^>]*>/g, "").replace(/[<>{}`]/g, "").replace(/javascript:/gi, "");

// Saved history comes back from the browser's storage, so check links before using them
const safeHref = (href) => /^(\/(?!\/)|tel:|https?:\/\/)/.test(href);

function AnswerLink({ link, onNavigate }) {
  if (!safeHref(link.href)) return null;
  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} onClick={onNavigate} className={chipClass}>
        {link.label}
      </Link>
    );
  }
  const newTab = link.href.startsWith("http");
  return (
    <a href={link.href} className={chipClass} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
      {link.label}
    </a>
  );
}

// A drawn woman with a headset for our replies, a plain person for the visitor
function AgentAvatar({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={`shrink-0 overflow-hidden rounded-full ${className}`}>
      <circle cx="20" cy="20" r="20" fill="#C6F432" />
      {/* long hair behind the shoulders */}
      <path d="M8.5 35c-1-6 1-10 1.200-16C10 11 14 6.500 20 6.500S30 11 30.300 19c.2 6 2.200 10 1.200 16-2.500 2-6 1.500-7.500-.5h-8C14.500 36.500 11 37 8.500 35z" fill="#3A2320" />
      <path d="M7 40c1-7 6.500-10 13-10s12 3 13 10z" fill="#1769D6" />
      <path d="M16.500 23h7v7.500c-1 2.800-6 2.800-7 0z" fill="#EBB08A" />
      <path d="M16.500 30.200 20 33.800l3.500-3.600" stroke="#fff" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <ellipse cx="20" cy="18.500" rx="8" ry="9" fill="#F7C9A4" />
      {/* side-swept fringe */}
      <path d="M11.500 20c-.8-8 3-12.500 9-12.500 5.500 0 8.800 4 8.200 11.500-3-1-5.300-3.500-6.200-6.500-2 3.800-6.200 6.800-11 7.500z" fill="#3A2320" />
      <path d="M14.800 17.200q1.800-1.100 3.600-.2M21.800 17q1.800-.9 3.500.2" stroke="#3A2320" strokeWidth=".7" fill="none" strokeLinecap="round" />
      <ellipse cx="16.800" cy="19.400" rx="1.15" ry="1.4" fill="#1E1210" />
      <ellipse cx="23.400" cy="19.400" rx="1.15" ry="1.4" fill="#1E1210" />
      <circle cx="17.200" cy="18.900" r=".4" fill="#fff" />
      <circle cx="23.800" cy="18.900" r=".4" fill="#fff" />
      <path d="M15.700 18.600l-1-.6M24.500 18.600l1-.6" stroke="#1E1210" strokeWidth=".6" strokeLinecap="round" />
      <ellipse cx="14.800" cy="22.300" rx="1.6" ry="1" fill="#F28B82" opacity=".55" />
      <ellipse cx="25.200" cy="22.300" rx="1.6" ry="1" fill="#F28B82" opacity=".55" />
      <path d="M17.400 23.200q2.600 1 5.2 0-.8 2.500-2.6 2.500t-2.600-2.500z" fill="#D6455A" />
      {/* headset */}
      <path d="M11.300 18.500C11 11.500 15 8 20 8s9 3.500 8.700 10.500" stroke="#0A1730" strokeWidth="1.4" fill="none" />
      <rect x="9.800" y="16.500" width="3" height="5.800" rx="1.5" fill="#0A1730" />
      <rect x="27.200" y="16.500" width="3" height="5.800" rx="1.5" fill="#0A1730" />
      <path d="M28.700 22c0 2.800-2 4.300-4.600 4.500" stroke="#0A1730" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <circle cx="23.800" cy="26.500" r="1.1" fill="#0A1730" />
    </svg>
  );
}

function BotRow({ children }) {
  return (
    <div className="chat-in flex items-start gap-2">
      <AgentAvatar />
      <div className="min-w-0 flex-1 space-y-2">{children}</div>
    </div>
  );
}

function BotBubble({ children }) {
  return <div className="break-words rounded-2xl rounded-tl-md surface-2 px-3.5 py-2.5">{children}</div>;
}

// A title, then bullets, numbered steps or price rows, then a short note
function AnswerBody({ answer }) {
  const List = answer.ordered ? "ol" : "ul";
  return (
    <>
      {answer.greet && <p className="mb-1.5">{answer.greet}</p>}
      {answer.title && <p className="font-bold">{answer.title}</p>}
      {answer.text && <p>{answer.text}</p>}
      {answer.items && (
        <List className={`mt-1.5 ${answer.columns ? "grid grid-cols-2 gap-x-3 gap-y-1.5" : "space-y-1.5"}`}>
          {answer.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              {answer.ordered ? (
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-ink text-xs font-bold text-white dark:bg-lime dark:text-ink">
                  {num(i + 1, answer.lang)}
                </span>
              ) : (
                <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand dark:bg-lime" />
              )}
              {typeof item === "string" ? (
                <span className="min-w-0">{item}</span>
              ) : (
                <span className="flex min-w-0 flex-1 flex-wrap justify-between gap-x-3">
                  <span>{item.label}</span>
                  <span className="break-all font-bold">{item.value}</span>
                </span>
              )}
            </li>
          ))}
        </List>
      )}
      {answer.note && <p className="mt-2 text-[13px] text-soft">{answer.note}</p>}
    </>
  );
}

export default function ChatBox({ open, onClose }) {
  const { lang, t } = useI18n();
  const c = t.chat;
  const [input, setInput] = useState("");
  const [blocked, setBlocked] = useState(false);
  const [messages, setMessages] = useState([]);
  const [restored, setRestored] = useState(false);
  const [typing, setTyping] = useState(0); // replies still on their way
  const timers = useRef([]);
  const [strikes, setStrikes] = useState(0);
  const banned = strikes > RUDE_WARNINGS;
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const loaded = useRef(false);

  // Bring back the last conversation, then save every change after that
  useEffect(() => {
    // Load once: a second run would add the saved messages all over again
    if (loaded.current) return;
    loaded.current = true;
    Promise.all([loadChat(), loadStrikes()]).then(([saved, rude]) => {
      setStrikes((current) => Math.max(current, rude));
      setMessages((current) => [...saved, ...current]);
      setRestored(true);
    });
  }, []);

  useEffect(() => {
    if (restored) saveChat(messages);
  }, [messages, restored]);

  useEffect(() => {
    if (restored) saveStrikes(strikes);
  }, [strikes, restored]);

  // Show the newest question at the top, so a long answer is read from its start
  useEffect(() => {
    const list = listRef.current;
    if (!open || !list) return;
    const asked = list.querySelectorAll("[data-me]");
    if (asked.length) list.scrollTop = asked[asked.length - 1].offsetTop - 12;
  }, [messages, typing, open]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    if (!open) return;
    // Focus the field with a mouse or trackpad only; on phones it would pop the keyboard
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const ask = (question) => {
    const q = clean(question).trim();
    if (!q || banned) return;
    const found = findAnswer(q, lang);
    setInput("");
    setBlocked(false);
    const reply = translations[answerLang(q, lang)].chat;
    // found.clean is the message with rude words taken out
    const button = (label, prefix) => ({ label, href: waLink(`${prefix} ${found?.clean ?? q}`) });
    let answer = found ?? { text: reply.noAnswer, whatsapp: button(reply.askWhatsApp, reply.waPrefix) };
    if (answer.report) answer = { ...answer, whatsapp: button(reply.reportWhatsApp, reply.reportPrefix) };
    if (answer.wa) answer = { ...answer, whatsapp: button(reply.sendWhatsApp, reply.waPrefix) };
    if (answer.waCall) answer = { ...answer, whatsapp: { label: reply.callWhatsApp, href: waLink() } };
    // Return a salam first, whatever else was asked with it
    if (!answer.talk && hasSalam(q)) answer = { ...answer, greet: reply.talk.salamBack };
    if (answer.rude) {
      setStrikes(strikes + 1);
      if (strikes + 1 > RUDE_WARNINGS) answer = { text: reply.banned };
    }
    setMessages((m) => [...m, { me: true, text: q, at: Date.now() }]);
    setTyping((n) => n + 1);
    timers.current.push(
      setTimeout(() => {
        setMessages((m) => [...m, { ...answer, at: Date.now() }]);
        setTyping((n) => n - 1);
      }, TYPING_MS)
    );
  };

  const clearChat = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setTyping(0);
    setMessages([]);
    setStrikes(0); // deleting the history also lifts a block
  };

  // Only phones need the panel out of the way to see the page they jumped to
  const onNavigate = () => {
    if (window.innerWidth < 768) onClose();
  };

  if (!open) return null;

  const quickChips = !banned && (
    <div className="flex flex-wrap gap-2">
      {c.quick.map((q) => (
        <button key={q} type="button" onClick={() => ask(q)} className={chipClass}>
          {q}
        </button>
      ))}
    </div>
  );

  return (
    <div
      id="site-chat"
      role="dialog"
      aria-label={c.title}
      className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-3 right-3 z-50 flex h-[min(34rem,calc(100dvh-10rem))] flex-col overflow-hidden rounded-2xl border-2 border-ink surface text-app shadow-soft dark:border-lime sm:left-auto sm:right-6 sm:w-[23rem] md:bottom-[5.75rem] md:h-[min(34rem,calc(100dvh-11.5rem))]"
    >
      <div className="flex items-center gap-2.5 bg-ink px-3 py-2.5 text-white">
        <span className="relative shrink-0">
          <AgentAvatar className="h-10 w-10" />
          <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink bg-[#25D366]" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold leading-tight">{c.title}</p>
          <p className="truncate text-xs text-white/60">{c.subtitle}</p>
        </div>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#25D366]"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>
        {(messages.length > 0 || banned) && (
          <button type="button" onClick={clearChat} aria-label={c.clear} title={c.clear} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-white/10">
            <Trash2 className="h-4 w-4" />
          </button>
        )}
        <button type="button" onClick={onClose} aria-label={c.close} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div ref={listRef} aria-live="polite" className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain p-3 text-sm leading-relaxed">
        <BotRow>
          <BotBubble>{c.welcome}</BotBubble>
          {messages.length === 0 && !banned && (
            <div className="overflow-hidden rounded-2xl border-2 border-app">
              {c.quick.map((q, i) => {
                const Icon = QUICK_ICONS[i];
                return (
                  <button
                    key={q}
                    type="button"
                    onClick={() => ask(q)}
                    className="flex w-full items-center gap-3 border-b border-app px-3 py-2.5 text-left font-semibold transition last:border-b-0 hover:bg-brand/10"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand dark:bg-lime/15 dark:text-lime">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">{q}</span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-soft" />
                  </button>
                );
              })}
            </div>
          )}
        </BotRow>

        {messages.map((m, i) => {
          const time = Number.isFinite(m.at) && (
            <p className={`text-[11px] text-soft ${m.me ? "mr-10 text-right" : ""}`}>{timeOf(m.at, lang)}</p>
          );
          return m.me ? (
            <div key={i} data-me className="chat-in space-y-1">
              <div className="flex items-start justify-end gap-2">
                <div className="min-w-0 max-w-[80%] break-words rounded-2xl rounded-tr-md bg-brand px-3.5 py-2.5 text-white">{m.text}</div>
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/15 text-brand dark:bg-white/10 dark:text-white">
                  <User className="h-4 w-4" />
                </span>
              </div>
              {time}
            </div>
          ) : (
            <BotRow key={i}>
              <BotBubble>
                <AnswerBody answer={m} />
              </BotBubble>
              {m.links && (
                <div className="flex flex-wrap gap-2">
                  {m.links.map((link) => (
                    <AnswerLink key={link.href} link={link} onNavigate={onNavigate} />
                  ))}
                </div>
              )}
              {m.whatsapp && safeHref(m.whatsapp.href) && (
                <a
                  href={m.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2 text-[13px] font-bold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {m.whatsapp.label}
                </a>
              )}
              {m.suggest && quickChips}
              {time}
            </BotRow>
          );
        })}

        {typing > 0 && (
          <BotRow>
            <div role="status" className="flex w-fit items-center gap-1.5 rounded-2xl rounded-tl-md surface-2 px-4 py-3.5">
              <span className="sr-only">{c.typing}</span>
              {[0, 1, 2].map((dot) => (
                <span key={dot} aria-hidden="true" className="chat-dot h-2 w-2 rounded-full bg-current" style={{ animationDelay: `${dot * 0.15}s` }} />
              ))}
            </div>
          </BotRow>
        )}
      </div>

      {banned && (
        <p role="alert" className="border-t-2 border-app px-3 py-2 text-[13px] font-semibold text-red-600 dark:text-red-400">
          {c.banned}
        </p>
      )}

      {blocked && (
        <p role="alert" className="border-t-2 border-app px-3 py-2 text-[13px] font-semibold text-soft">
          {c.noCode}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex gap-2 border-t-2 border-app p-2.5"
      >
        <input
          ref={inputRef}
          value={input}
          disabled={banned}
          onChange={(e) => {
            setInput(clean(e.target.value));
            setBlocked(false);
          }}
          onPaste={(e) => {
            if (!looksLikeCode(e.clipboardData.getData("text"))) return;
            e.preventDefault();
            setBlocked(true);
          }}
          placeholder={banned ? c.bannedPlaceholder : c.placeholder}
          aria-label={banned ? c.bannedPlaceholder : c.placeholder}
          maxLength={200}
          enterKeyHint="send"
          className="min-w-0 flex-1 rounded-xl border-2 border-app bg-transparent px-3 py-2 text-base outline-none focus:border-app-strong disabled:cursor-not-allowed disabled:surface-2 disabled:opacity-60"
        />
        <button type="submit" disabled={banned} aria-label={c.send} className="grid w-11 shrink-0 place-items-center rounded-xl bg-lime text-ink disabled:cursor-not-allowed disabled:opacity-40">
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
