import Parallax from "../Parallax";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { articles, media } from "@/lib/data";

export default function CoverStory() {
  const a = articles[0];
  return (
    <section className="section container">
      <div className="cover">
        <TransitionLink href={`/journal/${a.slug}`} className="cover-link" data-cursor="Read" aria-label={a.title}>
          <Parallax className="cover-media" src={media.cover} alt={a.title} seed="cover" amount={14} />
        </TransitionLink>
        <div className="cover-text">
          <p className="eyebrow">Cover story</p>
          <Reveal as="h2" className="display h2">
            The quiet return of <span className="italic">tailoring</span>
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            {a.dek} Our editors went inside six ateliers to find out why the suit suddenly feels soft.
          </Reveal>
          <div style={{ marginTop: "2.5rem" }}>
            <TransitionLink href={`/journal/${a.slug}`} className="btn">
              Read the story <Arrow />
            </TransitionLink>
          </div>
          <div className="cover-meta">
            <span>By {a.author}</span>
            <span>{a.read} read</span>
            <span>{a.date}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
