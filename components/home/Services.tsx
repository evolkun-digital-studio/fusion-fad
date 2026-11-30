import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import ScaledVisual from "../services/ScaledVisual";
import { services } from "@/lib/services";

/**
 * Home page services as a compact grid: one row on desktop (four across, or three when there are more),
 * two across on tablet, one on phones.
 * Each card is a small picture of the service, its name and one line, linking to its part of /services.
 */
export default function Services() {
  const span = services.length === 4 ? "col-span-3" : "col-span-4";
  return (
    <section className="section" id="services">
      <header className="sh g12">
        <p className="sh-label">Services</p>
        <Reveal as="h2" className="sh-title display max-w-[22ch]">
          From the first sketch to the hundredth order
        </Reveal>
        <div className="sh-aside">
          <TransitionLink href="/services" className="btn">
            All services <Arrow />
          </TransitionLink>
        </div>
      </header>

      <ul className="g12 gap-y-12">
        {services.map((service) => (
          <li key={service.slug} className={`${span} tablet:col-span-6 phone:col-span-full`}>
            <TransitionLink href={`/services#${service.slug}`} className="group block">
              <ScaledVisual slug={service.slug} />
              <h3 className="mt-5 flex items-center justify-between gap-4 font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">
                {service.title}
                <Arrow className="h-3 w-3 flex-none opacity-0 transition-opacity duration-500 group-hover:opacity-100 tablet:opacity-100" />
              </h3>
              <p className="mt-2 max-w-[34ch] text-sm leading-[1.55] text-ink-2">{service.short}</p>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
