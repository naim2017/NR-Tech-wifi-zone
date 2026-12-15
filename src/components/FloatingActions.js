"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fade the WhatsApp button out while the footer is on screen
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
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
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        aria-hidden={atFooter}
        tabIndex={atFooter ? -1 : undefined}
        className={`grid h-12 w-12 place-items-center rounded-full bg-[#25D366] md:h-14 md:w-14 text-white shadow-soft transition duration-300 hover:scale-105 ${
          atFooter ? "invisible opacity-0" : "pointer-events-auto opacity-100"
        }`}
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
