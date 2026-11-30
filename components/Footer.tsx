"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "./Transition";
import { categories } from "@/lib/data";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".footer-word span", {
        yPercent: 100,
        stagger: 0.04,
        ease: "expo.out",
        duration: 1.4,
        scrollTrigger: { trigger: ".footer-word", start: "top bottom", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <footer className="footer" ref={ref}>
      <div className="g12 footer-cols">
        <div className="fc-about">
          <h5>FusionFad</h5>
          <p>A journal about clothes, the people who make them and the people who wear them well.</p>
        </div>
        <div className="fc-col">
          <h5>Read</h5>
          <ul>
            {categories.slice(0, 4).map((c) => (
              <li key={c}>
                <TransitionLink href="/journal" className="ulink">{c}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="fc-col">
          <h5>House</h5>
          <ul>
            <li><TransitionLink href="/about" className="ulink">About</TransitionLink></li>
            <li><Link href="/#newsletter" className="ulink">Newsletter</Link></li>
            <li><a href="mailto:hello@fusionfad.com" className="ulink">Contact</a></li>
          </ul>
        </div>
        <div className="fc-col">
          <h5>Follow</h5>
          <ul>
            <li><a href="#" className="ulink">Instagram</a></li>
            <li><a href="#" className="ulink">Pinterest</a></li>
            <li><a href="#" className="ulink">YouTube</a></li>
          </ul>
        </div>
      </div>

      <div className="fit">
        <div className="footer-word" aria-hidden>
          {"FusionFad".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      </div>

      <div className="footer-base">
        <span>© 2026 FusionFad</span>
        <span>Made with care in India</span>
      </div>
    </footer>
  );
}
