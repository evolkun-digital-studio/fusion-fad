"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const WORD = "FusionFad".split("");

export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      document.documentElement.style.overflow = "hidden";
      const finish = () => {
        document.documentElement.style.overflow = "";
        setGone(true);
      };
      gsap
        .timeline({ delay: 0.2, onComplete: finish })
        .fromTo(".word span", { y: 0, yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.045, ease: "expo.out" })
        .from(".note", { opacity: 0, duration: 0.8 }, "<0.3")
        .to(".word span", { yPercent: -105, duration: 0.8, stagger: 0.03, ease: "expo.in" }, "+=0.35")
        .to(".note", { opacity: 0, duration: 0.4 }, "<")
        .add(onDone, "-=0.1")
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, "-=0.2");
    },
    { scope: root }
  );

  if (gone) return null;
  return (
    <div className="preloader" ref={root} style={{ clipPath: "inset(0 0 0% 0)" }} aria-hidden>
      <div className="word">
        {WORD.map((c, i) => (
          <span key={i} className={i < 6 ? "" : "italic"}>{c}</span>
        ))}
      </div>
      <p className="note">The fashion journal</p>
    </div>
  );
}
