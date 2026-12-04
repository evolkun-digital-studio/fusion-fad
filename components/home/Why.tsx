import Arrow from "../Arrow";
import Reveal from "../Reveal";
import Parallax from "../Parallax";
import { TransitionLink } from "../Transition";
import { contactHref, looks, productShots, seedPins } from "@/lib/data";

// Each point sits under a photograph of what it is about.
const reasons = [
  {
    title: "We know the trade",
    copy: "Drops, seasons, size runs and returns. We plan the store and the ads around how clothing actually sells.",
    image: seedPins[1].src,
    alt: "A rail of printed shirts",
  },
  {
    title: "Ready for your markets",
    copy: "Customers in London, Paris, Copenhagen or New York see their own currency, language, tax and delivery.",
    image: looks[2].image,
    alt: looks[2].alt,
  },
  {
    title: "One team, start to sale",
    copy: "Brand, store, search and ads under one roof, so nothing gets lost between agencies.",
    image: productShots[12],
    alt: "Denim and a striped top laid out, ready to ship",
  },
];

/**
 * Why FusionFad: an editorial spread of three photographs, the middle one set lower,
 * each carrying the point it illustrates. Deliberately unlike the services list above it.
 */
export default function Why() {
  return (
    <section className="section py-12">
      <header className="sh g12 mb-6">
        <p className="sh-label row-start-1">Why FusionFad</p>
        <Reveal as="h2" className="sh-title display col-span-9 col-start-1 row-start-2 mt-4 max-w-none tablet:col-span-8 phone:col-span-full">
          A studio that only works with fashion
        </Reveal>
        <p className="sh-aside row-start-2 phone:row-start-auto">For independent labels, retailers, wholesalers and vintage resellers.</p>
      </header>

      <ul className="g12 items-start gap-y-14">
        {reasons.map((r, i) => (
          <li key={r.title} className={`col-span-4 phone:col-span-full ${i === 1 ? "mt-[clamp(48px,9vw,160px)] phone:mt-0" : ""}`}>
            <Parallax src={r.image} alt={r.alt} seed={`why-${i}`} amount={5} className="aspect-[4/5]" />
            <h3 className="mt-6 font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">{r.title}</h3>
            <p className="mt-2.5 max-w-[34ch] text-sm leading-[1.55] text-ink-2">{r.copy}</p>
            {/* The call to action closes the last column, opposite the lowered middle photograph. */}
            {i === reasons.length - 1 && (
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a href={contactHref} className="btn solid">
                  Book a free diagnosis <Arrow />
                </a>
                <TransitionLink href="/services" className="btn">
                  See services
                </TransitionLink>
              </div>
            )}
          </li>
        ))}
      </ul>

    </section>
  );
}
