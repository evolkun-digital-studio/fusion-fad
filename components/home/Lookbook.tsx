"use client";

import { useRef, useState, type CSSProperties } from "react";
import { LayoutGroup, motion } from "motion/react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Reveal from "../Reveal";
import { lookbook } from "@/lib/data";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Winter lookbook, laid out like an exhibition wall.
 * Frames come into focus as they scroll in. The +/- control switches between the
 * scattered wall and a tight contact sheet, with every frame animating to its new place.
 */
export default function Lookbook() {
  const root = useRef<HTMLElement>(null);
  const [sheet, setSheet] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Animate the photo, not the frame: Motion owns the frame's transform for the layout switch.
        gsap.utils.toArray<HTMLElement>(".lb-frame").forEach((frame) => {
          gsap.fromTo(
            frame.querySelector("img"),
            { filter: "blur(18px)", opacity: 0.25, scale: 1.12 },
            {
              filter: "blur(0px)",
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top 98%", end: "top 55%", scrub: true },
            }
          );
        });
      });
    },
    { scope: root }
  );

  const toggle = (next: boolean) => {
    if (next === sheet) return;
    setSheet(next);
    // Section height changes with the layout; let pinned sections below re-measure once it settles.
    window.setTimeout(() => ScrollTrigger.refresh(), 1000);
  };

  return (
    <section className="lookbook" id="lookbook" ref={root}>
      <header className="sh g12">
        <p className="sh-label">Winter lookbook</p>
        <Reveal as="h2" className="sh-title display">
          Twelve looks for the cold months
        </Reveal>
        <p className="sh-aside">Photographed in natural light. Tap the controls to see the full sheet.</p>
      </header>

      <LayoutGroup>
        <div className={`lb g12 ${sheet ? "is-sheet" : ""}`}>
          {lookbook.map((l) => (
            <motion.figure
              layout
              transition={{ duration: 1, ease }}
              className="lb-item"
              key={l.title}
              style={{ "--c": l.col, "--d": l.drop, "--r": l.ratio } as CSSProperties}
            >
              <motion.div layout transition={{ duration: 1, ease }} className="lb-frame">
                <Media src={l.image} alt={`${l.title}: ${l.note}`} seed={l.title} />
              </motion.div>
              <motion.figcaption layout="position" transition={{ duration: 1, ease }}>
                <span>{l.title}</span>
                <span>{l.note}</span>
              </motion.figcaption>
            </motion.figure>
          ))}
        </div>
      </LayoutGroup>

      <div className="lb-zoom" role="group" aria-label="Lookbook view">
        <button onClick={() => toggle(false)} aria-pressed={!sheet} aria-label="Wall view, larger photos">
          <svg viewBox="0 0 12 12" aria-hidden><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.2" /></svg>
        </button>
        <button onClick={() => toggle(true)} aria-pressed={sheet} aria-label="Sheet view, all photos">
          <svg viewBox="0 0 12 12" aria-hidden><path d="M1 6h10" stroke="currentColor" strokeWidth="1.2" /></svg>
        </button>
      </div>
    </section>
  );
}
