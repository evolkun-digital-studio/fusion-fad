"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { media } from "@/lib/data";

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

        const pad = () => parseFloat(getComputedStyle(root.current!).paddingLeft) || 24;
        // How far each word must travel to reach its edge of the screen.
        const toLeft = () => {
          const r = root.current!.querySelector<HTMLElement>(".bw-l")!.getBoundingClientRect();
          return pad() - (r.left - (gsap.getProperty(".bw-l", "x") as number));
        };
        const toRight = () => {
          const r = root.current!.querySelector<HTMLElement>(".bw-r")!.getBoundingClientRect();
          return window.innerWidth - pad() - (r.right - (gsap.getProperty(".bw-r", "x") as number));
        };

        const start = small ? "inset(24% 14% 24% 14% round 18px)" : "inset(26% 36% 26% 36% round 28px)";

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
          .fromTo(".bw-l", { x: 0 }, { x: toLeft, duration: 0.8, ease: "power2.inOut" }, 0.1)
          .fromTo(".bw-r", { x: 0 }, { x: toRight, duration: 0.8, ease: "power2.inOut" }, 0.1)
          .fromTo(".band-shade", { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.3)
          .fromTo(".band-word", { color: "#111110" }, { color: "#ffffff", duration: 0.4 }, 0.3)
          .fromTo(".band-foot > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.06, ease: "power2.out" }, 0.8)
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
          In a village outside Varanasi, a single sari can take six weeks on the loom.
          We went to meet the weavers who refuse to hurry.
        </p>
        <TransitionLink href="/journal/handloom-is-the-new-luxury" className="btn light">
          Inside the looms <Arrow />
        </TransitionLink>
      </div>
    </section>
  );
}
