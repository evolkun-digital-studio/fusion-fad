"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "../Reveal";
import Media from "../Media";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { useBoard } from "../board/BoardProvider";
import { cssRatio } from "@/lib/ratios";
import { seedPins } from "@/lib/data";

const stories = [
  {
    id: "discover",
    number: "01",
    verb: "Discover",
    title: "A feed with a point of view.",
    copy: "Fashion only. Explore original pieces from vintage sellers, wholesalers, retailers and independent labels without wading through everything else.",
  },
  {
    id: "keep",
    number: "02",
    verb: "Keep",
    title: "Save the idea, keep the source.",
    copy: "Every saved piece stays connected to the person who posted it, their profile and—when they add one—the shop where it can be found.",
  },
  {
    id: "share",
    number: "03",
    verb: "Share",
    title: "Your work, in its own shape.",
    copy: "Publish portrait, square or landscape images without forcing them into one crop. Your profile becomes a clean, shareable page for your work.",
  },
] as const;

type Story = (typeof stories)[number];
type StoryId = Story["id"];

function ProductPreview({ active }: { active: StoryId }) {
  const reduce = useReducedMotion();
  const focusPin = seedPins[4];
  const sharePin = seedPins[7];

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        className="ff-preview-panel"
        key={active}
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
        transition={{ duration: reduce ? 0.01 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {active === "discover" && (
          <div className="ff-discover">
            <div className="ff-preview-bar">
              <span>Live board</span>
              <span>Fashion only</span>
            </div>
            <div className="ff-mini-grid">
              {seedPins.slice(0, 3).map((pin) => (
                <figure className="ff-mini-pin" key={pin.id} style={{ aspectRatio: cssRatio(pin.ratio) }}>
                  <Media src={pin.src} alt={pin.title} seed={`feature-${pin.id}`} />
                  <figcaption>@{pin.handle}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {active === "keep" && (
          <div className="ff-keep">
            <div className="ff-focus-image" style={{ aspectRatio: cssRatio(focusPin.ratio) }}>
              <Media src={focusPin.src} alt={focusPin.title} seed="feature-save" />
              <span className="ff-saved-mark">Saved</span>
            </div>
            <div className="ff-source-card">
              <p className="ff-preview-kicker">Source attached</p>
              <h3>{focusPin.title}</h3>
              <p>@{focusPin.handle}</p>
              <div className="ff-source-line">
                <span>Original poster</span>
                <span>Shop link</span>
                <span>Profile</span>
              </div>
            </div>
          </div>
        )}

        {active === "share" && (
          <div className="ff-share">
            <div className="ff-publish-card">
              <div className="ff-share-image" style={{ aspectRatio: cssRatio(sharePin.ratio) }}>
                <Media src={sharePin.src} alt={sharePin.title} seed="feature-share" />
              </div>
              <div className="ff-ratios" aria-label="Supported image formats">
                <span>9:16</span><span>4:5</span><span>1:1</span><span>3:2</span>
              </div>
            </div>
            <div className="ff-profile-card">
              <span className="ff-profile-avatar" aria-hidden>F</span>
              <p><strong>Your public page</strong><span>fusionfad.com/@your-name</span></p>
              <span className="ff-live-dot">Live</span>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** A product-led explanation of the board's core discovery, save and publishing loop. */
export default function Services() {
  const [active, setActive] = useState<StoryId>("discover");
  const { openUpload } = useBoard();

  const selectByKey = (index: number, key: string) => {
    let next = index;
    if (key === "ArrowRight" || key === "ArrowDown") next = (index + 1) % stories.length;
    else if (key === "ArrowLeft" || key === "ArrowUp") next = (index - 1 + stories.length) % stories.length;
    else if (key === "Home") next = 0;
    else if (key === "End") next = stories.length - 1;
    else return false;

    const story = stories[next];
    setActive(story.id);
    requestAnimationFrame(() => document.getElementById(`ff-tab-${story.id}`)?.focus());
    return true;
  };

  return (
    <section className="section ff-story" id="services">
      <header className="sh g12">
        <p className="sh-label">Why FusionFad</p>
        <Reveal as="h2" className="sh-title display">
          Inspiration with a source
        </Reveal>
        <p className="sh-aside">
          A fashion-first visual network built to move an image from discovery to the person behind it.
        </p>
      </header>

      <div className="g12 ff-product">
        <div className="ff-tabs" role="tablist" aria-label="How FusionFad works">
          {stories.map((story, index) => {
            const selected = active === story.id;
            return (
              <button
                className={`ff-tab ${selected ? "is-active" : ""}`}
                key={story.id}
                id={`ff-tab-${story.id}`}
                role="tab"
                aria-selected={selected}
                aria-controls="fusionfad-product-preview"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(story.id)}
                onKeyDown={(event) => {
                  if (selectByKey(index, event.key)) event.preventDefault();
                }}
              >
                <span className="ff-tab-number">{story.number}</span>
                <span className="ff-tab-text">
                  <strong>{story.verb}</strong>
                  <span>{story.title}</span>
                  {selected && <motion.em initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{story.copy}</motion.em>}
                </span>
                <span className="ff-tab-arrow" aria-hidden>↗</span>
              </button>
            );
          })}
        </div>

        <div className="ff-preview" id="fusionfad-product-preview" role="tabpanel" aria-labelledby={`ff-tab-${active}`} aria-live="polite">
          <ProductPreview active={active} />
        </div>
      </div>

      <div className="g12 ff-proof">
        <p>Built differently</p>
        <ul>
          <li><strong>Fashion only</strong><span>Less noise, more relevance</span></li>
          <li><strong>Source first</strong><span>Creator and shop stay attached</span></li>
          <li><strong>Any format</strong><span>No one-size-fits-all crop</span></li>
          <li><strong>Free to post</strong><span>A public page in minutes</span></li>
        </ul>
        <div className="ff-actions">
          <TransitionLink href="/board" className="btn solid">Explore the board <Arrow /></TransitionLink>
          <button className="btn" onClick={openUpload}>Post your work</button>
        </div>
      </div>
    </section>
  );
}
