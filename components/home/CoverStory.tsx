import Parallax from "../Parallax";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import { articles, media } from "@/lib/data";

/**
 * Cover story: photograph and text side by side, sized so the whole spread fits in one screen.
 * The photo is capped at the viewport height and crops rather than towering over the text.
 */
export default function CoverStory() {
  const a = articles[0];
  return (
    <section className="section">
      <div className="g12 items-center gap-y-8">
        <TransitionLink
          href={`/journal/${a.slug}`}
          className="col-span-5 block tablet:col-span-6 phone:col-span-full"
          data-cursor="Read"
          aria-label={a.title}
        >
          <Parallax
            className="aspect-[4/5] max-h-[calc(100svh-var(--head)-64px)] w-full"
            src={media.cover}
            alt={a.title}
            seed="cover"
            amount={6}
          />
        </TransitionLink>

        <div className="col-span-5 col-start-7 flex flex-col items-start gap-6 tablet:col-span-6 tablet:col-start-7 phone:col-span-full phone:col-start-auto">
          <p className="sh-label">Cover story</p>
          <Reveal as="h2" className="max-w-[14ch] font-display text-h1 leading-[1.02] tracking-[-.03em] font-head tablet:text-h2">
            The quiet return of tailoring
          </Reveal>
          <Reveal as="p" className="max-w-[40ch] text-lead leading-[1.5] text-ink-2" delay={0.1}>
            {a.dek} Our editors went inside six ateliers to find out why the suit suddenly feels soft.
          </Reveal>
          <dl className="grid w-full grid-cols-3 gap-gutter border-y border-line py-4 text-sm">
            <div>
              <dt className="mb-0.5 text-muted">Words</dt>
              <dd>{a.author}</dd>
            </div>
            <div>
              <dt className="mb-0.5 text-muted">Reading time</dt>
              <dd>{a.read}</dd>
            </div>
            <div>
              <dt className="mb-0.5 text-muted">Published</dt>
              <dd>{a.date}</dd>
            </div>
          </dl>
          <TransitionLink href={`/journal/${a.slug}`} className="btn">
            Read the story <Arrow />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
