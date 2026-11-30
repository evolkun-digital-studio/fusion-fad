"use client";

import { useEffect, useRef, useState } from "react";
import PinCard from "./PinCard";
import type { Pin } from "@/lib/data";

/**
 * Pinterest-style masonry.
 * Pins are dealt into columns left to right, each going to the currently shortest column,
 * so the newest pins stay at the top across the full width (CSS columns would read top-down instead).
 */
export default function Masonry({ pins, cols }: { pins: Pin[]; cols?: { base: number; md: number; lg: number; xl: number } }) {
  const c = cols ?? { base: 2, md: 3, lg: 4, xl: 5 };
  const [count, setCount] = useState(c.lg);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pick = () => {
      const w = ref.current?.clientWidth ?? window.innerWidth;
      setCount(w < 560 ? c.base : w < 900 ? c.md : w < 1280 ? c.lg : c.xl);
    };
    pick();
    const ro = new ResizeObserver(pick);
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, [c.base, c.md, c.lg, c.xl]);

  // Estimate each pin's height from its shape and place it in the shortest column.
  const columns: Pin[][] = Array.from({ length: count }, () => []);
  const heights = new Array(count).fill(0);
  for (const p of pins) {
    const [w, h] = p.ratio.split(":").map(Number);
    const i = heights.indexOf(Math.min(...heights));
    columns[i].push(p);
    heights[i] += (h || 1) / (w || 1) + 0.22; // + caption
  }

  return (
    <div className="masonry" ref={ref} style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
      {columns.map((col, i) => (
        <div className="masonry-col" key={i}>
          {col.map((p) => (
            <PinCard key={p.id} pin={p} />
          ))}
        </div>
      ))}
    </div>
  );
}
