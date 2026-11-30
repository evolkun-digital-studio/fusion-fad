"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { statement } from "@/lib/data";

/**
 * Oversized statement with small photographs set into the type.
 * As the section scrolls through, each capsule opens up and the lines drift into alignment.
 */
export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const st = { trigger: root.current, start: "top 85%", end: "center 45%", scrub: 1, invalidateOnRefresh: true };
      const pillWidth = (_: number, el: HTMLElement) => getComputedStyle(el).getPropertyValue("--pill-w").trim() || "1.6em";
      gsap.fromTo(".st-pill", { width: 0 }, { width: pillWidth, ease: "none", stagger: 0.15, scrollTrigger: st });
      gsap.fromTo(".st-pill img", { scale: 1.6 }, { scale: 1, ease: "none", scrollTrigger: st });
      gsap.utils.toArray<HTMLElement>(".st-line").forEach((line, i) => {
        gsap.fromTo(
          line,
          { xPercent: i % 2 ? 6 : -6 },
          { xPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } }
        );
      });
      gsap.from(".st-foot > p", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        scrollTrigger: { trigger: ".st-foot", start: "top 92%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section className="statement container" ref={root}>
      <p className="eyebrow">What we do</p>

      <h2 className="st-text" aria-label="Diagnose the brand, treat the store, grow the sales.">
        {statement.map((l, i) => (
          <span className={`st-line st-line-${i}`} key={l.before} aria-hidden>
            <span>{l.before}</span>
            <span className="st-pill">
              <Media src={l.image} alt="" seed={`st-${i}`} />
            </span>
            <span className={l.italic ? "italic" : ""}>{l.after}</span>
          </span>
        ))}
      </h2>

      <div className="st-foot">
        <p className="lead">
          A studio for clothing brands. We build the store, get it found on Google and in AI answers, and bring in
          customers who buy.
        </p>
        <TransitionLink href="/services" className="btn">
          Our services <Arrow />
        </TransitionLink>
      </div>
    </section>
  );
}
