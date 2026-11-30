"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TransitionLink } from "./Transition";
import { contactHref } from "@/lib/data";
import { services } from "@/lib/services";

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
          <p>Store development, search and growth for fashion brands in the UK, Europe and the US.</p>
          <a href={contactHref} className="btn light mt-6">Book a free diagnosis</a>
        </div>
        <div className="fc-col">
          <h5>Services</h5>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <TransitionLink href={`/services#${s.slug}`} className="ulink">{s.title}</TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="fc-col">
          <h5>Studio</h5>
          <ul>
            <li><TransitionLink href="/about" className="ulink">About</TransitionLink></li>
            <li><TransitionLink href="/journal" className="ulink">Journal</TransitionLink></li>
            <li><TransitionLink href="/board" className="ulink">Board</TransitionLink></li>
            <li><Link href="/#newsletter" className="ulink">Newsletter</Link></li>
            <li><a href="mailto:hello@fusionfad.com" className="ulink">hello@fusionfad.com</a></li>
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
        <span>Working with brands across the UK, Europe and the US</span>
      </div>
    </footer>
  );
}
