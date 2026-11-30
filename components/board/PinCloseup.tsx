"use client";

import { useEffect, useMemo, useState } from "react";
import Media from "../Media";
import Arrow from "../Arrow";
import Masonry from "./Masonry";
import { Avatar } from "./PinCard";
import { useBoard } from "./BoardProvider";
import { TransitionLink } from "../Transition";
import { cssRatio } from "@/lib/ratios";
import type { Pin } from "@/lib/data";

const date = (t: number) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Same seller first, then the same kind of seller, then everything else. */
function related(pin: Pin, pins: Pin[]) {
  const rest = pins.filter((p) => p.id !== pin.id);
  const rank = (p: Pin) => (p.handle === pin.handle ? 0 : p.type === pin.type ? 1 : 2);
  return [...rest].sort((a, b) => rank(a) - rank(b) || b.createdAt - a.createdAt).slice(0, 30);
}

type Props = {
  pin: Pin;
  /** Back control: closes the overlay, or links to the board on a standalone page. */
  onBack?: () => void;
};

/** Pinterest-style closeup: the post at full size, its details beside it, more posts underneath. */
export default function PinCloseup({ pin, onBack }: Props) {
  const { pins, saved, toggleSave, sellerFor, profile, deletePin } = useBoard();
  const seller = sellerFor(pin.handle);
  const isSaved = saved.includes(pin.id);
  const mine = !!pin.local && profile?.handle === pin.handle;
  const shop = pin.link && /^https?:\/\//i.test(pin.link) ? pin.link : null;
  const more = useMemo(() => related(pin, pins), [pin, pins]);
  const [w, h] = pin.ratio.split(":").map(Number);
  const [copied, setCopied] = useState(false);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    setConfirm(false);
    setCopied(false);
  }, [pin.id]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/pin/${pin.id}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard blocked: the address bar already holds the link. */
    }
  };

  const back = "inline-flex items-center gap-2 text-sm font-ui";
  const backIcon = <Arrow className="h-3 w-3 -rotate-135" />;

  return (
    <article className="pb-section">
      <div className="px-pad pt-6 pb-6 phone:pt-4">
        {onBack ? (
          <button className={`ulink ${back}`} onClick={onBack} data-autofocus>
            {backIcon} Back
          </button>
        ) : (
          <TransitionLink href="/board" className={`ulink ${back}`}>
            {backIcon} The board
          </TransitionLink>
        )}
      </div>

      {/* The post at its own shape, as large as the screen allows, with its details beside it. */}
      <div className="flex items-start justify-center gap-[clamp(32px,5vw,96px)] px-pad tablet:gap-8 phone:flex-col phone:gap-8">
        <div
          className="min-w-0 flex-1 phone:w-full phone:flex-none"
          style={{ maxWidth: `calc((100svh - var(--head) - 120px) * ${(w || 1) / (h || 1)})` }}
        >
          <div className="relative w-full overflow-clip bg-tint" style={{ aspectRatio: cssRatio(pin.ratio) }}>
            <Media
              key={pin.id}
              src={pin.src}
              alt={pin.title}
              seed={pin.id}
              mediaType={pin.mediaType}
              videoControls
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <aside className="flex w-[clamp(300px,30vw,440px)] flex-none flex-col gap-8 phone:w-full min-[721px]:sticky min-[721px]:top-[calc(var(--head)+24px)]">
          <div className="flex flex-wrap items-center gap-2.5">
            <button className={`btn ${isSaved ? "" : "solid"}`} onClick={() => toggleSave(pin.id)} aria-pressed={isSaved}>
              {isSaved ? "Saved" : "Save"}
            </button>
            {shop && (
              <a className="btn" href={shop} target="_blank" rel="noopener noreferrer nofollow">
                Visit shop <Arrow />
              </a>
            )}
            <button className="ulink ml-auto text-sm font-ui text-ink-2" onClick={copy} aria-live="polite">
              {copied ? "Link copied" : "Copy link"}
            </button>
          </div>

          <h1 className="font-display text-h2 leading-[1.08] tracking-[-.025em] font-head">{pin.title}</h1>

          <TransitionLink href={`/@${pin.handle}`} className="group flex items-center gap-3 border-y border-line py-4">
            <Avatar name={seller?.name ?? pin.handle} size={44} />
            <span className="min-w-0">
              <span className="block truncate text-body font-ui">{seller?.name ?? `@${pin.handle}`}</span>
              <span className="block text-sm text-muted">@{pin.handle}</span>
            </span>
            <span className="ml-auto inline-flex items-center gap-2 text-sm font-ui">
              Profile <Arrow className="h-3 w-3" />
            </span>
          </TransitionLink>

          <dl className="grid grid-cols-3 gap-gutter text-sm">
            <div>
              <dt className="mb-1 text-muted">Category</dt>
              <dd>{pin.type}</dd>
            </div>
            <div>
              <dt className="mb-1 text-muted">Format</dt>
              <dd className="tabular-nums">{pin.ratio}</dd>
            </div>
            <div>
              <dt className="mb-1 text-muted">Posted</dt>
              <dd className="tabular-nums">{date(pin.createdAt)}</dd>
            </div>
          </dl>

          {mine &&
            (confirm ? (
              <p className="text-sm text-ink-2">
                Delete this post? It can’t be undone.{" "}
                <button className="ulink text-ink" onClick={() => deletePin(pin.id)}>Delete</button>{" "}
                <button className="ulink text-ink" onClick={() => setConfirm(false)}>Keep it</button>
              </p>
            ) : (
              <button className="ulink self-start text-sm text-ink-2" onClick={() => setConfirm(true)}>
                Delete this post
              </button>
            ))}
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mt-section">
          <h2 className="mb-head-gap px-pad font-display text-title leading-[1.04] tracking-[-.03em] font-head">More to explore</h2>
          <div className="px-pad">
            <Masonry pins={more} />
          </div>
        </section>
      )}
    </article>
  );
}
