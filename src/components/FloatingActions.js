"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import ChatBox from "./ChatBox";

export default function FloatingActions() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [show, setShow] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fade the chat button out while the footer is on screen
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  const hidden = atFooter && !open;

  return (
    <>
      <ChatBox open={open} onClose={close} />
      <div className="pointer-events-none fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-end gap-3 sm:right-6 md:bottom-5">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className={`hidden h-11 w-11 place-items-center rounded-xl border-2 border-ink bg-lime md:grid text-ink transition duration-300 ${
            show ? "pointer-events-auto translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div className="relative flex">
          {/* The button is still until the chat is open, then a ring pulses out from it */}
          {open && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-brand motion-reduce:hidden" />}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.chat.close : t.chat.open}
            aria-expanded={open}
            aria-controls="site-chat"
            aria-hidden={hidden}
            tabIndex={hidden ? -1 : undefined}
            className={`relative grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-brand text-white shadow-soft transition duration-300 hover:scale-105 dark:border-lime md:h-14 md:w-14 ${
              hidden ? "invisible opacity-0" : "pointer-events-auto opacity-100"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />}
          </button>
        </div>
      </div>
    </>
  );
}
