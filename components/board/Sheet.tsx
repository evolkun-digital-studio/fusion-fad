"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "../SmoothScroll";

const ease = [0.76, 0, 0.24, 1] as const;

// Sheets can stack (sign-in opens over upload). Only the top one reacts to Esc,
// and scrolling resumes only once the last one has closed.
const stack: symbol[] = [];

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  size?: "md" | "lg";
};

/** Modal panel: pauses smooth scrolling, closes on Esc or backdrop click, keeps focus inside. */
export default function Sheet({ open, onClose, label, children, size = "md" }: Props) {
  const lenis = useLenis();
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);
  // Callers pass a new function each render; keep the latest without re-running the effect.
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const id = Symbol("sheet");
    stack.push(id);
    opener.current = document.activeElement;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== id) return;
      if (e.key === "Escape") close.current();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => {
      const p = panel.current;
      (p?.querySelector<HTMLElement>("[data-autofocus]") ?? p?.querySelector<HTMLElement>("input, button:not(.sheet-close)"))?.focus();
    }, 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      stack.splice(stack.indexOf(id), 1);
      if (!stack.length) lenis?.start();
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onMouseDown={(e) => e.target === e.currentTarget && close.current()}
        >
          <motion.div
            ref={panel}
            className={`sheet sheet-${size}`}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            data-lenis-prevent
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <button className="sheet-close" onClick={() => close.current()} aria-label="Close">
              <svg viewBox="0 0 12 12" aria-hidden><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.2" /></svg>
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
