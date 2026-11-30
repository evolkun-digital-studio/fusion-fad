"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Media from "../Media";
import Reveal from "../Reveal";
import { edit } from "@/lib/data";

/** Pinned horizontal gallery on desktop, native swipe on touch screens. */
export default function TheEdit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 721px)", () => {
        const track = root.current!.querySelector<HTMLElement>(".edit-track")!;
        const distance = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".edit-item img").forEach((img) => {
          gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="section" ref={root} style={{ display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "100svh" }}>
      <div className="container section-head">
        <Reveal as="h2" className="display h2">
          The <span className="italic">edit</span>
        </Reveal>
        <p className="lead">Six pieces our editors would buy again. Quiet, well made and built for years of wear.</p>
      </div>
      <div className="edit">
        <div className="edit-track">
          {edit.map((p) => (
            <article className="edit-item" key={p.title}>
              <div className="card-media">
                <Media src={p.image} alt={p.title} seed={p.title} />
              </div>
              <h4>{p.title}</h4>
              <p>{p.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
