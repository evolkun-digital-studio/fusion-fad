"use client";

import Reveal from "../Reveal";
import Arrow from "../Arrow";
import Masonry from "../board/Masonry";
import { useBoard } from "../board/BoardProvider";
import { TransitionLink } from "../Transition";

/** A window onto the community board, fading out at the bottom into the call to post. */
export default function BoardPreview() {
  const { pins, openUpload } = useBoard();

  return (
    <section className="section board-preview">
      <header className="sh g12">
        <p className="sh-label">The board</p>
        <Reveal as="h2" className="sh-title display">
          Your Work.Your Stage
        </Reveal>
        <p className="sh-aside">
          Post your pieces in any format, from 9:16 to 1:1. Sign in with Google and your shop gets its own page at
          fusionfad.com/@your-name.
        </p>
      </header>

      <div className="bp-window container">
        <Masonry pins={pins.slice(0, 15)} cols={{ base: 2, md: 3, lg: 4, xl: 5 }} />
        <div className="bp-fade">
          <div className="bp-actions">
            <button className="btn solid" onClick={openUpload}>Upload a photo</button>
            <TransitionLink href="/board" className="btn">
              Open the board <Arrow />
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
