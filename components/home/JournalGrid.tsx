"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { articles } from "@/lib/data";

/** Latest stories: one lead story on the left, a tidy reading list on the right. */
export default function JournalGrid() {
  const ref = useRef<HTMLElement>(null);
  const [lead, ...rest] = articles.slice(1, 6);

  useGSAP(
    () => {
      gsap.fromTo(
        ".jg-lead .card-media",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".jg-lead", start: "top 85%", once: true } }
      );
      gsap.from(".jg-row", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 1.2,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".jg-list", start: "top 85%", once: true },
      });
    },
    { scope: ref }
  );

  return (
    <section className="section" ref={ref}>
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

      <div className="g12 jg">
        <TransitionLink href={`/journal/${lead.slug}`} className="card jg-lead" data-cursor="Read">
          <div className="card-media">
            <Media src={lead.image} alt={lead.title} seed={lead.slug} />
          </div>
          <div className="card-meta">
            <span>{lead.category}</span>
            <span>{lead.read} read</span>
          </div>
          <h3 className="display h2 card-title">{lead.title}</h3>
          <p className="card-dek">{lead.dek}</p>
        </TransitionLink>

        <div className="jg-list">
          {rest.map((a) => (
            <TransitionLink key={a.slug} href={`/journal/${a.slug}`} className="jg-row" data-cursor="Read">
              <div className="jg-thumb">
                <Media src={a.image} alt="" seed={a.slug} />
              </div>
              <div className="jg-text">
                <div className="card-meta">
                  <span>{a.category}</span>
                  <span>{a.read}</span>
                </div>
                <h3 className="display h3">{a.title}</h3>
                <p className="card-dek">{a.dek}</p>
              </div>
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
