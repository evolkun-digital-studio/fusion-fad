import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { TransitionLink } from "../Transition";
import ServiceVisual from "../services/ServiceVisual";
import { services } from "@/lib/services";

/**
 * Home page services as a concise index of the fuller rows on /services.
 * A quiet header, then one row per service: title, one line, visual.
 */
export default function Services() {
  return (
    <section className="section py-12" id="services">
      <header className="sh g12 mb-6">
        {/* <p className="sh-label">Services</p> */}
        <Reveal
          as="h2"
          className="sh-title display col-span-9 col-start-1 max-w-none text-h2 leading-[1.08] tracking-[-.025em] tablet:col-span-8 phone:col-span-full"
        >
          From the first sketch to the hundredth order
        </Reveal>
        <div className="sh-aside">
          <TransitionLink href="/services" className="btn">
            All services <Arrow />
          </TransitionLink>
        </div>
      </header>

      <ul className="mx-pad border-t border-ink">
        {services.map((service, i) => (
          <li key={service.slug} className="border-b border-line">
            <TransitionLink
              href={`/services#${service.slug}`}
              className="group g12 items-center gap-y-6 px-0 py-[clamp(28px,3.5vw,56px)]"
            >
              <div className={`col-span-5 row-start-1 flex flex-col tablet:col-span-full tablet:col-start-auto tablet:row-start-auto ${i % 2 === 0 ? "col-start-8" : "col-start-1 items-end text-right tablet:items-start tablet:text-left"}`}>
                <h3 className="font-display text-h3 font-head leading-[1.2] tracking-[-.015em]">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-body leading-[1.55] text-ink-2">
                  {service.short}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-ui">
                  <span className="ulink">Learn more</span>
                  <Arrow className="h-3 w-3 flex-none" />
                </span>
              </div>
              <ServiceVisual
                slug={service.slug}
                className={`col-span-6 row-start-1 tablet:order-first tablet:col-span-full tablet:col-start-auto tablet:row-start-auto ${i % 2 === 0 ? "col-start-1" : "col-start-7"}`}
              />
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
