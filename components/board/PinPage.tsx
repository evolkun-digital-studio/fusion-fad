"use client";

import PinCloseup from "./PinCloseup";
import { useBoard } from "./BoardProvider";
import { TransitionLink } from "../Transition";

/** A post opened from a shared link or a refresh: the same closeup, as its own page. */
export default function PinPage({ id }: { id: string }) {
  const { ready, pins } = useBoard();
  const pin = pins.find((p) => p.id === id);

  if (pin) return <div className="pt-head"><PinCloseup pin={pin} /></div>;

  // Uploaded posts arrive with the board feed; wait for it before calling the post missing.
  if (!ready) return <section className="page-head container" aria-busy="true" />;

  return (
    <section className="page-head container">
      <h1 className="font-display text-h1 leading-[1.02] tracking-[-.03em] font-head">This post is gone</h1>
      <p className="mt-5 max-w-[40ch] text-lead leading-[1.5] text-ink-2">It may have been deleted by the seller.</p>
      <TransitionLink href="/board" className="btn mt-8">Browse the board</TransitionLink>
    </section>
  );
}
