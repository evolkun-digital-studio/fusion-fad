"use client";

import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import type { Article } from "@/lib/data";

const placements = [
  { col: "2 / span 3", drop: "0rem", ratio: "3 / 4" },
  { col: "6 / span 2", drop: "9rem", ratio: "4 / 5" },
  { col: "9 / span 4", drop: "3rem", ratio: "4 / 5" },
  { col: "1 / span 2", drop: "7rem", ratio: "3 / 4" },
  { col: "4 / span 4", drop: "0rem", ratio: "4 / 5" },
  { col: "10 / span 2", drop: "12rem", ratio: "2 / 3" },
] as const;

/** Journal stories arranged with the exhibition-wall composition from commit 6c056c9. */
export default function JournalGrid({ articles }: { articles: Article[] }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".jw-frame").forEach((frame) => {
          gsap.fromTo(
            frame.querySelector("img"),
            { filter: "blur(18px)", opacity: 0.25, scale: 1.12 },
            {
              filter: "blur(0px)",
              opacity: 1,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top 98%", end: "top 55%", scrub: true },
            }
          );
        });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section journal-wall" ref={ref}>
      <header className="sh g12">
        <p className="sh-label">The journal</p>
        <Reveal as="h2" className="sh-title display">
          New this week
        </Reveal>
        <div className="sh-aside">
          <TransitionLink href="/journal" className="btn">
            All stories <Arrow />
          </TransitionLink>
        </div>
      </header>

      <div className="jw g12">
        {articles.slice(0, placements.length).map((article, index) => {
          const placement = placements[index];
          return (
            <TransitionLink
              href={`/journal/${article.slug}`}
              className="jw-item"
              data-cursor="Read"
              key={article.slug}
              style={{ "--c": placement.col, "--d": placement.drop, "--r": placement.ratio } as CSSProperties}
            >
              <div className="jw-frame">
                <Media src={article.image} alt={article.title} seed={article.slug} />
              </div>
              <div className="jw-caption">
                <p><span>{article.category}</span><span>{article.read} read</span></p>
                <h3 className="display">{article.title}</h3>
              </div>
            </TransitionLink>
          );
        })}
      </div>
    </section>
  );
}
