"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Arrow from "../Arrow";
import { contactHref, media } from "@/lib/data";

/**
 * "Made to last": a pinned moment. A small framed photograph opens out to fill the screen
 * while the two halves of the headline slide apart to the edges.
 */
export default function Band() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // `any` always matches, so the callback runs on every screen (GSAP only calls it when a condition is true).
      mm.add({ any: "all", small: "(max-width: 720px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        const { small, reduce } = ctx.conditions as { small: boolean; reduce: boolean };
        if (reduce) {
          gsap.set(".band-media", { clipPath: "inset(0% 0% 0% 0% round 0px)" });
          return;
        }

        const q = <T extends HTMLElement>(s: string) => root.current!.querySelector<T>(s)!;
        const pad = () => parseFloat(getComputedStyle(root.current!).paddingLeft) || 24;
        // Layout positions (offsets ignore transforms, so these stay right while the headline is scaled).
        const toLeft = () => pad() - q(".bw-l").offsetLeft;
        const toRight = () => {
          const r = q(".bw-r");
          return q(".band-word").clientWidth - pad() - (r.offsetLeft + r.offsetWidth);
        };

        // The photo opens out from a window in the middle; the headline starts small enough to sit
        // inside that window, then grows with it as the two words travel to the edges.
        const inset = small ? { y: 24, x: 14 } : { y: 26, x: 36 };
        const start = `inset(${inset.y}% ${inset.x}% ${inset.y}% ${inset.x}% round ${small ? 18 : 28}px)`;
        const fitScale = () => {
          const l = q(".bw-l");
          const r = q(".bw-r");
          const words = r.offsetLeft + r.offsetWidth - l.offsetLeft;
          const frame = window.innerWidth * (1 - (2 * inset.x) / 100);
          return Math.min(1, (frame * 0.84) / words);
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: small ? "+=90%" : "+=140%",
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(".band-media", { clipPath: start }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, 0)
          .fromTo(".band-media img", { scale: 1.45 }, { scale: 1, duration: 1, ease: "power2.out" }, 0)
          .fromTo(".band-word", { scale: fitScale }, { scale: 1, duration: 1, ease: "power2.inOut" }, 0)
          .fromTo(".bw-l", { x: 0 }, { x: toLeft, duration: 0.8, ease: "power2.inOut" }, 0.1)
          .fromTo(".bw-r", { x: 0 }, { x: toRight, duration: 0.8, ease: "power2.inOut" }, 0.1)
          .fromTo(".band-foot > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" }, 0.8)
          .to({}, { duration: 0.2 }); // short hold on the finished frame before releasing the pin
      });
    },
    { scope: root }
  );

  return (
    <section className="band" ref={root}>
      <div className="band-media" style={{ clipPath: "inset(26% 36% 26% 36% round 28px)" }}>
        <Media src={media.manifesto} alt="Knitwear and lace hanging on a rail in a quiet studio" seed="band" />
        <div className="band-shade" />
      </div>

      <h2 className="band-word" aria-label="Made to last">
        <span className="bw-l" aria-hidden>Made to</span>
        <span className="bw-r" aria-hidden>last</span>
      </h2>

      <div className="band-foot">
        <p>
          Good clothes deserve a business that lasts as long as they do. We build the brand, the store and the sales
          behind them, then stay on for the check-ups.
        </p>
        <a href={contactHref} className="btn light">
          Book a free diagnosis <Arrow />
        </a>
      </div>
    </section>
  );
}
