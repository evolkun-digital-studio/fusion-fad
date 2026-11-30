"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import type { Ratio } from "@/lib/ratios";
import type { Crop } from "@/lib/board-store";

type Props = {
  img: HTMLImageElement;
  ratio: Ratio;
  zoom: number;
  onCrop: (c: Crop) => void;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Drag-to-frame cropper.
 * The crop is stored as a centre point in the photo's own pixels plus a zoom level,
 * so resizing the window or changing zoom never shifts what the person framed.
 */
export default function Cropper({ img, ratio, zoom, onCrop }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [center, setCenter] = useState({ x: img.naturalWidth / 2, y: img.naturalHeight / 2 });
  const [dragging, setDragging] = useState(false);
  const last = useRef<{ x: number; y: number } | null>(null);

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const r = ratio.w ? ratio.w / ratio.h : iw / ih;

  // Frame: as large as fits in the stage at the chosen shape.
  const fw = Math.max(0, Math.min(box.w, box.h * r));
  const fh = fw / r;
  const s = fw ? Math.max(fw / iw, fh / ih) * (ratio.w ? zoom : 1) : 0;
  const halfW = s ? fw / (2 * s) : 0;
  const halfH = s ? fh / (2 * s) : 0;
  const cx = clamp(center.x, halfW, iw - halfW);
  const cy = clamp(center.y, halfH, ih - halfH);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // New photo or new shape: start from the middle again.
  useEffect(() => setCenter({ x: iw / 2, y: ih / 2 }), [img, ratio.id, iw, ih]);

  useEffect(() => {
    if (!s) return;
    onCrop({ sx: cx - halfW, sy: cy - halfH, sw: halfW * 2, sh: halfH * 2 });
  }, [cx, cy, halfW, halfH, s, onCrop]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!ratio.w) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!last.current || !s) return;
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    last.current = { x: e.clientX, y: e.clientY };
    setCenter({ x: clamp(cx - dx / s, halfW, iw - halfW), y: clamp(cy - dy / s, halfH, ih - halfH) });
  };
  const up = () => {
    last.current = null;
    setDragging(false);
  };

  // Keyboard nudging for people who can't drag.
  const key = (e: React.KeyboardEvent) => {
    if (!ratio.w || !s) return;
    const step = (e.shiftKey ? 40 : 10) / s;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    setCenter({ x: clamp(cx + m[0], halfW, iw - halfW), y: clamp(cy + m[1], halfH, ih - halfH) });
  };

  return (
    <div className="crop-stage" ref={stage}>
      {fw > 0 && (
        <div
          className={`crop-frame ${dragging ? "is-dragging" : ""} ${ratio.w ? "can-drag" : ""}`}
          style={{ width: fw, height: fh }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={key}
          tabIndex={ratio.w ? 0 : -1}
          role={ratio.w ? "application" : undefined}
          aria-label={ratio.w ? "Photo framing. Drag, or use the arrow keys, to move the photo inside the frame." : undefined}
        >
          <Image
            src={img.src}
            alt=""
            width={iw}
            height={ih}
            unoptimized
            draggable={false}
            style={{ width: iw * s, height: ih * s, transform: `translate(${fw / 2 - cx * s}px, ${fh / 2 - cy * s}px)` }}
          />
          <div className="crop-grid" aria-hidden />
        </div>
      )}
    </div>
  );
}
