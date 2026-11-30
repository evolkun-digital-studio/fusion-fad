"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import ArticleCard from "../ArticleCard";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { articles } from "@/lib/data";

const slots = ["g-a", "g-b", "g-c", "g-d", "g-e"];

export default function JournalGrid() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".card").forEach((card) => {
        const media = card.querySelector(".card-media");
        gsap.fromTo(
          media,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: card, start: "top 90%", once: true } }
        );
        gsap.from(card.querySelectorAll(".card-meta, .card-title, .card-dek"), {
          y: 24, opacity: 0, stagger: 0.08, duration: 1.2, delay: 0.4,
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section className="section container" ref={ref} style={{ paddingTop: 0 }}>
      <div className="section-head">
        <Reveal as="h2" className="display h2">
          From the <span className="italic">journal</span>
        </Reveal>
        <TransitionLink href="/journal" className="btn">
          All stories <Arrow />
        </TransitionLink>
      </div>
      <div className="grid">
        {articles.slice(1, 6).map((a, i) => (
          <ArticleCard key={a.slug} a={a} className={slots[i]} size={i === 0 ? "h2" : "h3"} />
        ))}
      </div>
    </section>
  );
}
