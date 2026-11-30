"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "../SmoothScroll";
import PinCloseup from "./PinCloseup";
import type { Pin } from "@/lib/data";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * The closeup opened from a grid. It covers the page (the board stays mounted and keeps
 * its scroll position underneath) and scrolls on its own, like Pinterest's pin view.
 */
export default function PinOverlay({ pin, onClose }: { pin: Pin | null; onClose: () => void }) {
  const lenis = useLenis();
  const scroller = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const open = !!pin;

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      // Sheets (sign-in) sit above the closeup and handle their own Esc.
      if (e.key === "Escape" && !document.querySelector(".sheet-backdrop")) close.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, lenis]);

  // Opening another post from "More to explore" starts at the top.
  useEffect(() => {
    if (!pin) return;
    scroller.current?.scrollTo({ top: 0 });
    scroller.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [pin?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AnimatePresence>
      {pin && (
        <motion.div
          ref={scroller}
          className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-paper pt-head"
          role="dialog"
          aria-modal="true"
          aria-label={pin.title}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <motion.div
            key={pin.id}
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease }}
          >
            <PinCloseup pin={pin} onBack={() => close.current()} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
