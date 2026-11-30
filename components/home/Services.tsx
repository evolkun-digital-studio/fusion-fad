"use client";

import Media from "../Media";
import Arrow from "../Arrow";
import Reveal from "../Reveal";
import { TransitionLink } from "../Transition";
import { useBoard } from "../board/BoardProvider";
import { seedPins } from "@/lib/data";

const reasons = [
  {
    number: "01",
    title: "Fashion only",
    copy: "A focused feed from vintage sellers, retailers and independent labels.",
  },
  {
    number: "02",
    title: "Source intact",
    copy: "Every post leads back to the seller, their profile and their shop.",
  },
  {
    number: "03",
    title: "Any format",
    copy: "Share images and video without forcing the work into one crop.",
  },
] as const;

export default function Services() {
  const { openUpload } = useBoard();

  return (
    <section className="section" id="services">
      <header className="sh g12">
        <p className="sh-label">Why FusionFad</p>
        <Reveal as="h2" className="sh-title display">
          Fashion discovery, with the source attached.
        </Reveal>
        <p className="sh-aside">A visual board made for clothing sellers and the people looking for them.</p>
      </header>

      <div className="g12 items-stretch">
        <div className="col-span-8 grid h-[clamp(480px,48vw,720px)] grid-cols-[2fr_1fr] grid-rows-2 gap-2 tablet:col-span-7 phone:col-span-full phone:h-[min(125vw,620px)]">
          <figure className="relative row-span-2 overflow-clip bg-tint">
            <Media src={seedPins[0].src} alt={seedPins[0].title} seed="why-main" className="h-full w-full object-cover" />
            <figcaption className="absolute bottom-0 left-0 bg-paper px-3 py-2 text-xs font-ui">
              @{seedPins[0].handle}
            </figcaption>
          </figure>
          <figure className="relative overflow-clip bg-tint">
            <Media src={seedPins[5].src} alt={seedPins[5].title} seed="why-detail-one" className="h-full w-full object-cover" />
          </figure>
          <figure className="relative overflow-clip bg-tint">
            <Media src={seedPins[12].src} alt={seedPins[12].title} seed="why-detail-two" className="h-full w-full object-cover" />
          </figure>
        </div>

        <div className="col-span-4 flex flex-col tablet:col-span-5 phone:col-span-full phone:mt-8">
          <ol className="border-t border-ink">
            {reasons.map((reason) => (
              <li
                key={reason.number}
                className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-3 gap-y-2.5 border-b border-line py-[clamp(20px,2.2vw,32px)]"
              >
                <span className="pt-[.35em] text-xs leading-[1.2] font-ui text-muted tabular-nums">{reason.number}</span>
                <h3 className="col-start-2 font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">{reason.title}</h3>
                <p className="col-start-2 max-w-[36ch] text-sm leading-[1.55] text-ink-2">{reason.copy}</p>
              </li>
            ))}
          </ol>

          <div className="mt-auto flex flex-wrap gap-2.5 pt-8">
            <TransitionLink href="/board" className="btn solid">
              Explore the board <Arrow />
            </TransitionLink>
            <button className="btn" onClick={openUpload}>Post your work</button>
          </div>
        </div>
      </div>
    </section>
  );
}
