import Parallax from "../Parallax";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { articles, media } from "@/lib/data";

export default function CoverStory() {
  const a = articles[0];
  return (
    <section className="section">
      <div className="g12 cover">
        <TransitionLink href={`/journal/${a.slug}`} className="cover-link" data-cursor="Read" aria-label={a.title}>
          <Parallax className="cover-media" src={media.cover} alt={a.title} seed="cover" amount={6} />
        </TransitionLink>

        <div className="cover-text">
          <p className="sh-label">Cover story</p>
          <Reveal as="h2" className="display h1">
            The quiet return of tailoring
          </Reveal>
          <Reveal as="p" className="lead" delay={0.1}>
            {a.dek} Our editors went inside six ateliers to find out why the suit suddenly feels soft.
          </Reveal>
          <dl className="cover-meta">
            <div><dt>Words</dt><dd>{a.author}</dd></div>
            <div><dt>Reading time</dt><dd>{a.read}</dd></div>
            <div><dt>Published</dt><dd>{a.date}</dd></div>
          </dl>
          <TransitionLink href={`/journal/${a.slug}`} className="btn">
            Read the story <Arrow />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
