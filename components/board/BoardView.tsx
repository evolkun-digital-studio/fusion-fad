"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import Masonry from "./Masonry";
import { useBoard } from "./BoardProvider";
import Reveal from "../Reveal";
import { sellerTypes, type SellerType } from "@/lib/data";

const plural: Record<SellerType, string> = {
  "Vintage reseller": "Vintage",
  Wholesaler: "Wholesale",
  Retailer: "Retail",
  "Independent label": "Labels",
};

export default function BoardView() {
  const { pins, openUpload, profile } = useBoard();
  const [filter, setFilter] = useState<SellerType | "All">("All");
  const list = filter === "All" ? pins : pins.filter((p) => p.type === filter);

  return (
    <>
      <section className="g12 page-head board-head">
        <p className="sh-label">The board</p>
        <div className="bh-main">
          <Reveal as="h1" className="display h1" trigger="load" delay={0.2}>
            Show the work
          </Reveal>
          <p className="lead">
            A free, open board for clothing sellers. Post your pieces, drops and shop windows in any format, from 9:16 to 1:1.
          </p>
        </div>
        <div className="bh-aside">
          <button className="btn solid" onClick={openUpload}>Upload a photo</button>
          {!profile && <span>Sign in with Google to claim your @name</span>}
        </div>
      </section>

      <div className="board-bar container">
        <LayoutGroup>
          <div className="filters has-glide" role="group" aria-label="Filter by seller">
            {(["All", ...sellerTypes] as const).map((t) => (
              <button key={t} className={`chip ${filter === t ? "active" : ""}`} onClick={() => setFilter(t)} aria-pressed={filter === t}>
                {filter === t && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }} />}
                <span>{t === "All" ? "All" : plural[t]}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <span className="board-count">{list.length} posts</span>
      </div>

      <section className="container board-body">
        {list.length ? (
          <Masonry pins={list} />
        ) : (
          <p className="empty">Nothing here yet. Be the first to post.</p>
        )}
      </section>
    </>
  );
}
