"use client";

import Media from "../Media";
import { TransitionLink } from "../Transition";
import { useBoard } from "./BoardProvider";
import { cssRatio } from "@/lib/ratios";
import type { Pin } from "@/lib/data";

export function Avatar({ name, size = 22 }: { name: string; size?: number }) {
  // A steady tone per name, from a small neutral palette.
  const tones = ["#e7e2d9", "#dfe6e1", "#e4e1ea", "#eadfd9", "#dde3ea", "#e9e6d6"];
  const tone = tones[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];
  return (
    <span className="avatar" style={{ width: size, height: size, background: tone, fontSize: size * 0.45 }} aria-hidden>
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export default function PinCard({ pin }: { pin: Pin }) {
  const { openPin, saved, toggleSave, sellerFor } = useBoard();
  const seller = sellerFor(pin.handle);
  const isSaved = saved.includes(pin.id);

  return (
    <figure className="pin group">
      <div className="pin-media" style={{ aspectRatio: cssRatio(pin.ratio) }}>
        <button className="pin-open" onClick={() => openPin(pin)} data-cursor="View" aria-label={`Open ${pin.title}`}>
          <Media src={pin.src} alt={pin.title} seed={pin.id} mediaType={pin.mediaType} className="transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
        </button>
        <span className="pin-ratio" aria-hidden>{pin.ratio}</span>
        <button className={`pin-save ${isSaved ? "is-saved" : ""}`} onClick={() => toggleSave(pin.id)} aria-pressed={isSaved}>
          {isSaved ? "Saved" : "Save"}
        </button>
      </div>
      <figcaption>
        <p className="pin-title">{pin.title}</p>
        <TransitionLink href={`/@${pin.handle}`} className="pin-by">
          <Avatar name={seller?.name ?? pin.handle} />
          <span>@{pin.handle}</span>
        </TransitionLink>
      </figcaption>
    </figure>
  );
}
