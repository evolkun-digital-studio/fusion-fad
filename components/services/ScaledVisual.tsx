"use client";

import { useEffect, useRef, useState } from "react";
import ServiceVisual from "./ServiceVisual";

const BASE = 720; // width the visuals are laid out at

/**
 * A service visual as a thumbnail: drawn at its full design size and scaled down to fit,
 * so the mock-up keeps its proportions in small cards instead of squashing and wrapping.
 */
export default function ScaledVisual({ slug, className = "" }: { slug: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / BASE);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className={`relative aspect-[4/3] overflow-clip ${className}`} aria-hidden>
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: BASE, transform: `scale(${scale})` }}>
        <ServiceVisual slug={slug} className="!aspect-[4/3]" />
      </div>
    </div>
  );
}
