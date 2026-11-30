"use client";

import { useRef } from "react";
import { gsap, SplitText, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { TransitionLink, usePageReady } from "../Transition";
import Arrow from "../Arrow";
import Media from "../Media";
import { contactHref, looks } from "@/lib/data";

const WORD = "FusionFad".split("");
const HOLD = 5.5; // seconds each look stays on screen

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ready = usePageReady();
  const goTo = useRef<(i: number) => void>(() => {});

  useGSAP(
    (_, contextSafe) => {
      if (!ready) return;
      const kicker = SplitText.create(".kicker", { type: "lines", mask: "lines" });
      const slides = gsap.utils.toArray<HTMLElement>(".slide");
      const bars = gsap.utils.toArray<HTMLElement>(".hero-bars i");
      const caps = gsap.utils.toArray<HTMLElement>(".hero-cap span");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let index = 0;
      let busy = false;
      let alive = true;
      let timer: gsap.core.Tween | null = null;
      let swap: gsap.core.Timeline | null = null;

      // Fill the active bar; when full, move to the next look.
      const hold = () => {
        if (reduce || !alive) return;
        timer = gsap.fromTo(bars[index], { scaleX: 0 }, { scaleX: 1, duration: HOLD, ease: "none", onComplete: () => show((index + 1) % slides.length) });
      };

      const show = (next: number) => {
        if (!alive || busy || next === index) return;
        busy = true;
        timer?.kill();
        const prev = index;
        index = next;
        const cur = slides[next];
        const old = slides[prev];
        gsap.set(slides, { zIndex: 0 });
        gsap.set(old, { zIndex: 1 });
        gsap.set(cur, { zIndex: 2 });

        swap = gsap
          .timeline({ onComplete: () => { busy = false; gsap.set(old.querySelector(".slide-in"), { yPercent: 0 }); hold(); } })
          .fromTo(cur, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, 0)
          .fromTo(cur.querySelector(".slide-in"), { yPercent: 18 }, { yPercent: 0, duration: 1.6, ease: "expo.inOut" }, 0)
          .fromTo(cur.querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0.3)
          .to(old.querySelector(".slide-in"), { yPercent: -14, duration: 1.6, ease: "expo.inOut" }, 0)
          .to(bars[prev], { scaleX: 0, transformOrigin: "right center", duration: 0.8, ease: "expo.inOut" }, 0)
          .set(bars[prev], { transformOrigin: "left center" })
          .to(caps[prev], { yPercent: -110, duration: 0.7, ease: "expo.in" }, 0)
          .fromTo(caps[next], { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "expo.out" }, 0.7);
      };
      goTo.current = contextSafe ? contextSafe(show) : show;

      // Intro: the first look opens out from a small window in the middle of the screen.
      const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
      tl.to(".hero-media", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8 })
        .to(".slide:first-child img", { scale: 1, duration: 2.2, ease: "expo.out" }, 0.2)
        .fromTo(".wordmark .ch > span", { y: 0, yPercent: 105 }, { yPercent: 0, duration: 1.4, stagger: 0.05, ease: "expo.out" }, 0.55)
        .set(".kicker", { visibility: "visible" }, 0.7)
        .from(kicker.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out" }, 0.8)
        .from(".hero-top > *, .hero-cta > *, .hero-foot > *", { opacity: 0, y: 12, duration: 1, stagger: 0.06, ease: "expo.out" }, 1)
        .add(hold, 1.4);

      // Pause the loop while the hero is off screen.
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        onLeave: () => { timer?.pause(); swap?.pause(); },
        onEnterBack: () => { timer?.resume(); swap?.resume(); },
      });

      // Scroll: images sink, type lifts and fades.
      gsap.to(".hm-inner", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-title, .hero-top, .hero-foot", {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });

      // Pointer drift on devices that have a mouse.
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const xTo = gsap.quickTo(".hm-drift", "x", { duration: 1.4, ease: "power3" });
        const yTo = gsap.quickTo(".hm-drift", "y", { duration: 1.4, ease: "power3" });
        const move = (e: PointerEvent) => {
          xTo((e.clientX / window.innerWidth - 0.5) * -24);
          yTo((e.clientY / window.innerHeight - 0.5) * -16);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });

      return () => {
        alive = false;
        timer?.kill();
        swap?.kill();
        kicker.revert();
      };
    },
    { dependencies: [ready], scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <div className="hero-media">
        <div className="hm-inner">
          <div className="hm-drift">
            {looks.map((l, i) => (
              <div className="slide" key={l.image} style={i ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}>
                <div className="slide-in">
                  <Media src={l.image} alt={l.alt} seed={`hero-${i}`} priority={i === 0} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ul className="hero-top" aria-label="What we do">
        <li className="tag">Brand building</li>
        <li className="tag hide-sm">Sales</li>
        <li className="tag">Shopify, Wix &amp; custom stores</li>
      </ul>

      <div className="hero-title">
        <div className="hero-row">
          <h1 className="kicker" style={{ visibility: "hidden" }}>
            The doctor for clothing brands.
          </h1>
          <div className="hero-cta">
            <a href={contactHref} className="btn white">
              Book a free diagnosis <Arrow />
            </a>
            <TransitionLink href="/board" className="ulink">
              Post on the board
            </TransitionLink>
          </div>
        </div>
        <div className="fit">
          <div className="wordmark" aria-label="FusionFad">
            {WORD.map((c, i) => (
              <span className="ch" key={i} aria-hidden>
                <span>{c}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="hero-foot">
          <span className="scroll-cue"><i /> For resellers, wholesalers &amp; retailers</span>
          <div className="hero-bars" role="group" aria-label="Cover looks">
            {looks.map((l, i) => (
              <button key={l.caption} onClick={() => goTo.current(i)} aria-label={`Show look: ${l.caption}`}>
                <span><i /></span>
              </button>
            ))}
          </div>
          <p className="hero-cap hide-sm" aria-hidden>
            {looks.map((l, i) => (
              <span key={l.caption} style={i ? { transform: "translateY(110%)" } : undefined}>{l.caption}</span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
