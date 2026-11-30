"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const TEXT =
  "Most clothing businesses don’t have a stock problem. They have a brand nobody remembers, a store that works against them, or prices that leave money on the rail. We find out which, and we fix it.";

/** Words fill in from faint to ink as the paragraph scrolls through the viewport. */
export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to(".w", {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 50%", scrub: true },
      });
    },
    { scope: ref }
  );

  return (
    <section className="section g12 manifesto" ref={ref}>
      <p className="sh-label">Our diagnosis</p>
      <p className="manifesto-text">
        {TEXT.split(" ").map((w, i) => (
          <span key={i} className="w">
            {w}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
