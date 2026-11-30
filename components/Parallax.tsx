"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "./Media";

type Props = { src: string; alt: string; className?: string; amount?: number; seed?: string; priority?: boolean };

/**
 * Image that drifts inside its frame as you scroll.
 * The photo is oversized by a fixed bleed (see .px in CSS) and only moves within that bleed,
 * so the frame never shows an empty edge at any point of the scroll.
 */
export default function Parallax({ src, alt, className = "", amount = 6, seed, priority }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const shift = Math.min(amount, 8); // percent of the image height; the bleed covers up to 8

  useGSAP(
    () => {
      const img = wrap.current?.querySelector("img");
      if (!img) return;
      gsap.fromTo(
        img,
        { yPercent: -shift },
        { yPercent: shift, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className={`px ${className}`}>
      <Media src={src} alt={alt} seed={seed} priority={priority} />
    </div>
  );
}
