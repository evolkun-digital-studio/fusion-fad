"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Desktop-only pointer details:
 *  - a small label bubble that appears over anything marked `data-cursor="Label"`
 *  - pill buttons that lean gently toward the pointer
 * The native cursor is left alone, so nothing about navigation changes.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!;
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
      const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      let shown = false;
      let magnet: HTMLElement | null = null;

      const release = () => {
        if (!magnet) return;
        gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
        magnet = null;
      };

      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        const t = e.target as Element | null;

        const target = t?.closest<HTMLElement>("[data-cursor]");
        if (target && !shown) {
          setLabel(target.dataset.cursor ?? "");
          gsap.to(el, { scale: 1, duration: 0.6, ease: "expo.out", overwrite: "auto" });
          shown = true;
        } else if (!target && shown) {
          gsap.to(el, { scale: 0, duration: 0.4, ease: "expo.out", overwrite: "auto" });
          shown = false;
        } else if (target && target.dataset.cursor !== undefined) {
          setLabel(target.dataset.cursor);
        }

        const btn = t?.closest<HTMLElement>(".btn, .magnetic");
        if (btn !== magnet) release();
        if (btn) {
          magnet = btn;
          const r = btn.getBoundingClientRect();
          gsap.to(btn, {
            x: (e.clientX - (r.left + r.width / 2)) * 0.3,
            y: (e.clientY - (r.top + r.height / 2)) * 0.4,
            duration: 0.6,
            ease: "power3",
          });
        }
      };

      const hide = () => {
        gsap.to(el, { scale: 0, duration: 0.3 });
        shown = false;
        release();
      };

      // When the page scrolls under a still pointer, re-check what is under it,
      // so the label doesn't linger after its card has scrolled away.
      let px = -1;
      let py = -1;
      const track = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
      const recheck = () => {
        if (!shown || px < 0) return;
        const under = document.elementFromPoint(px, py)?.closest<HTMLElement>("[data-cursor]");
        if (!under) {
          gsap.to(el, { scale: 0, duration: 0.3, ease: "expo.out", overwrite: "auto" });
          shown = false;
        }
      };

      window.addEventListener("pointermove", track);
      window.addEventListener("scroll", recheck, { passive: true });
      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", hide);
      window.addEventListener("pointerdown", hide);
      return () => {
        window.removeEventListener("pointermove", track);
        window.removeEventListener("scroll", recheck);
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", hide);
        window.removeEventListener("pointerdown", hide);
      };
    });
  });

  return (
    <div className="cursor" ref={ref} aria-hidden>
      <span>{label}</span>
    </div>
  );
}
