import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import { media } from "@/lib/data";

export const metadata: Metadata = { title: "About" };

const values = [
  { t: "Fewer, better", d: "We write about clothes worth keeping and skip the ones that aren't." },
  { t: "Makers first", d: "Every story credits the people who cut, weave and stitch." },
  { t: "Taste, not trends", d: "Trends are noted. Taste is what we actually care about." },
];

export default function AboutPage() {
  return (
    <>
      <section className="container page-head">
        <p className="eyebrow">About FusionFad</p>
        <Reveal as="h1" className="display h1" trigger="load" delay={0.2}>
          A slow magazine for a <span className="italic">fast</span> world
        </Reveal>
      </section>
      <Parallax className="article-media" src={media.about} alt="FusionFad studio" seed="about" amount={15} priority />
      <section className="container section">
        <div className="about-split">
          <Reveal as="h2" className="display h2">
            Where fashion meets <span className="italic">fusion</span>
          </Reveal>
          <div>
            <Reveal as="p" className="lead" delay={0.1}>
              FusionFad began as a notebook of things we wanted to wear for years, not weeks. It grew into a journal that sits between the runway and the loom, between Indian craft and global design.
            </Reveal>
            <Reveal as="p" className="lead" delay={0.2}>
              <span style={{ display: "block", marginTop: "1.5rem" }}>
                We publish a handful of considered stories each week, photographed slowly and written to be read to the end.
              </span>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="values">
          {values.map((v) => (
            <div key={v.t}>
              <h4>{v.t}</h4>
              <p>{v.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
