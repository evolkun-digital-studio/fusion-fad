"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "./Media";

type Props = { src: string; alt: string; className?: string; amount?: number; seed?: string; priority?: boolean };

/** Image that drifts inside its frame as you scroll. */
export default function Parallax({ src, alt, className, amount = 12, seed, priority }: Props) {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const img = wrap.current?.querySelector("img");
      if (!img) return;
      gsap.fromTo(
        img,
        { yPercent: -amount },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
    },
    { scope: wrap }
  );

  return (
    <div ref={wrap} className={className}>
      <Media src={src} alt={alt} seed={seed} priority={priority} />
    </div>
  );
}
