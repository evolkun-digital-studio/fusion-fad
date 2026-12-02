import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import Arrow from "@/components/Arrow";
import { TransitionLink } from "@/components/Transition";
import { contactHref, media } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: "FusionFad is a studio for clothing brands: store development, search and growth for the UK, Europe and the US.",
};

const principles = [
  { t: "Diagnose before we prescribe", d: "We look at your numbers before we suggest anything, and only recommend work that moves them." },
  { t: "Fashion, nothing else", d: "Clothing brands are all we do, so we already know your seasons, margins and returns." },
  { t: "Plain reporting", d: "Every report says what the work cost and what it earned, without jargon." },
];

export default function AboutPage() {
  return (
    <>
      <section className="container page-head">
        <Reveal as="h1" className="max-w-[16ch] font-display text-h1 leading-[1.02] tracking-[-.03em] font-head" trigger="load" delay={0.2}>
          The doctor for clothing brands
        </Reveal>
      </section>

      <Parallax className="article-media" src={media.about} alt="Garments on a rail in the FusionFad studio" seed="about" amount={15} priority />

      <section className="g12 section gap-y-8">
        <Reveal as="h2" className="col-span-5 font-display text-h2 leading-[1.08] tracking-[-.025em] font-head tablet:col-span-full">
          Why a studio for fashion only
        </Reveal>
        <div className="col-span-5 col-start-7 flex flex-col gap-6 text-lead leading-[1.5] text-ink-2 tablet:col-span-full tablet:col-start-auto">
          <p>
            Most fashion brands do not need more advice. They need someone to fix the store, get it found and fill it
            with the right customers, then stay around to keep it working.
          </p>
          <p>
            That is what FusionFad does. We design and build stores on Shopify, Wix, WordPress or custom code, make them
            visible in search and AI answers, and run the campaigns that bring in sales, for brands selling in the UK,
            Europe and the US.
          </p>
          <p>
            We also publish the Journal and run the Board, a free place for clothing sellers to show their work.
          </p>
        </div>
      </section>

      <section className="g12 gap-y-10 pb-section">
        {principles.map((v) => (
          <div key={v.t} className="col-span-4 border-t border-ink pt-5 tablet:col-span-full">
            <h3 className="font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">{v.t}</h3>
            <p className="mt-3 max-w-[34ch] text-sm leading-[1.55] text-ink-2">{v.d}</p>
          </div>
        ))}
      </section>

      <section className="g12 mx-pad gap-y-6 border-t border-line px-0 py-section">
        <h2 className="col-span-7 max-w-[16ch] font-display text-title leading-[1.04] tracking-[-.03em] font-head tablet:col-span-full">
          Start with a free diagnosis
        </h2>
        <div className="col-span-5 mt-8 flex flex-wrap items-end justify-end gap-2.5 tablet:col-span-full tablet:justify-start">
          <a href={contactHref} className="btn solid">
            Book a free diagnosis <Arrow />
          </a>
          <TransitionLink href="/services" className="btn">
            See services
          </TransitionLink>
        </div>
      </section>
    </>
  );
}
