"use client";

import { useEffect, useState } from "react";
import Sheet from "./Sheet";
import Media from "../Media";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { Avatar } from "./PinCard";
import { useBoard } from "./BoardProvider";
import { cssRatio } from "@/lib/ratios";
import type { Pin } from "@/lib/data";

const date = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function PinModal({ pin, onClose }: { pin: Pin | null; onClose: () => void }) {
  const { saved, toggleSave, sellerFor, profile, deletePin } = useBoard();
  const seller = pin ? sellerFor(pin.handle) : null;
  const isSaved = pin ? saved.includes(pin.id) : false;
  const mine = !!pin?.local && profile?.handle === pin.handle;
  const [confirm, setConfirm] = useState(false);
  useEffect(() => setConfirm(false), [pin]);

  return (
    <Sheet open={!!pin} onClose={onClose} label={pin?.title ?? "Photo"} size="lg">
      {pin && (
        <div className="pin-detail">
          <div className="pd-media" style={{ aspectRatio: cssRatio(pin.ratio) }}>
            <Media src={pin.src} alt={pin.title} seed={pin.id} />
          </div>
          <div className="pd-info">
            <TransitionLink href={`/@${pin.handle}`} className="pd-by" onClick={onClose}>
              <Avatar name={seller?.name ?? pin.handle} size={40} />
              <span>
                <strong>{seller?.name ?? `@${pin.handle}`}</strong>
                <em>@{pin.handle}</em>
              </span>
            </TransitionLink>

            <h2 className="display pd-title">{pin.title}</h2>

            <dl className="pd-meta">
              <div><dt>Category</dt><dd>{pin.type}</dd></div>
              <div><dt>Format</dt><dd>{pin.ratio}</dd></div>
              <div><dt>Posted</dt><dd>{date(pin.createdAt)}</dd></div>
            </dl>

            <div className="pd-actions">
              <button className={`btn ${isSaved ? "solid" : ""}`} onClick={() => toggleSave(pin.id)} aria-pressed={isSaved} data-autofocus>
                {isSaved ? "Saved" : "Save"}
              </button>
              {pin.link && /^https?:\/\//i.test(pin.link) && (
                <a className="btn" href={pin.link} target="_blank" rel="noopener noreferrer nofollow">
                  Visit shop <Arrow />
                </a>
              )}
            </div>

            {mine &&
              (confirm ? (
                <p className="pd-delete">
                  Delete this post? It can’t be undone.{" "}
                  <button className="ulink" onClick={() => deletePin(pin.id)}>Delete</button>{" "}
                  <button className="ulink" onClick={() => setConfirm(false)}>Keep it</button>
                </p>
              ) : (
                <button className="ulink pd-delete" onClick={() => setConfirm(true)}>
                  Delete this post
                </button>
              ))}
          </div>
        </div>
      )}
    </Sheet>
  );
}
