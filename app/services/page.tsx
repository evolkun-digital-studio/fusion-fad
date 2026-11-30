import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Arrow from "@/components/Arrow";
import ServiceVisual from "@/components/services/ServiceVisual";
import { ToolList } from "@/components/Logos";
import { contactHref } from "@/lib/data";
import { faqs, markets, process, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Shopify, Wix, WordPress and custom store development, redesigns, SEO, AEO and GEO, performance marketing, brand building and sales for fashion brands in the UK, Europe and the US.",
};


// Rich results for the FAQ, and a plain description of what is offered.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "FusionFad",
    description: "Store development, search and growth for fashion brands.",
    areaServed: ["GB", "EU", "US"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.summary } })),
    },
  },
];

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="page-head g12 items-end gap-y-8">
        <div className="col-span-9 tablet:col-span-full">
          <Reveal as="h1" className="max-w-[14ch] font-display text-h1 leading-[1.02] tracking-[-.03em] font-head" trigger="load" delay={0.2}>
            Build the store. Get found. Grow the sales.
          </Reveal>
          <p className="mt-6 max-w-[46ch] text-lead leading-[1.5] text-ink-2">
            Six services for clothing brands selling in the UK, Europe and the US. Take one, or let us run the lot.
          </p>
        </div>
        <div className="col-span-3 justify-self-end tablet:col-span-full tablet:justify-self-start">
          <a href={contactHref} className="btn solid">
            Book a free diagnosis <Arrow />
          </a>
        </div>
      </section>

      {/* Index: jump links to each service. */}
      <nav aria-label="Services" className="g12 mx-pad border-y border-line px-0 py-4">
        <ul className="col-span-full flex flex-wrap gap-x-8 gap-y-2 text-sm font-ui">
          {services.map((s) => (
            <li key={s.slug}>
              <a href={`#${s.slug}`} className="ulink">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pb-section">
        {services.map((s, i) => (
          <section
            key={s.slug}
            id={s.slug}
            className="g12 mx-pad scroll-mt-[calc(var(--head)+24px)] items-center gap-y-10 border-b border-line px-0 py-[clamp(48px,6vw,96px)]"
          >
            {/* Text and picture swap sides on alternate services; on smaller screens the picture comes first. */}
            <ServiceVisual
              slug={s.slug}
              className={`col-span-7 tablet:col-span-full tablet:col-start-auto tablet:row-start-auto tablet:order-first ${i % 2 ? "col-start-1 row-start-1" : "col-start-6"}`}
            />
            <div className={`col-span-4 tablet:col-span-full tablet:col-start-auto tablet:row-start-auto ${i % 2 ? "col-start-9 row-start-1" : "col-start-1 row-start-1"}`}>
              <h2 className="font-display text-title leading-[1.04] tracking-[-.03em] font-head">{s.title}</h2>
              <p className="mt-5 max-w-[40ch] text-body leading-[1.6] text-ink-2">{s.summary}</p>
              <ToolList items={s.tools} className="mt-6" />
              <ul className="mt-8 grid grid-cols-1 border-t border-ink">
                {s.included.map((item) => (
                  <li key={item} className="border-b border-line py-2.5 text-sm leading-[1.45]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="sh g12">
        <p className="sh-label">How we work</p>
        <Reveal as="h2" className="sh-title display">
          Diagnose first, then treat
        </Reveal>
      </section>
      <ol className="g12 gap-y-10 pb-section">
        {process.map((step) => (
          <li key={step.title} className="col-span-3 border-t border-ink pt-5 tablet:col-span-6 phone:col-span-full">
            <h3 className="font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">{step.title}</h3>
            <p className="mt-3 max-w-[34ch] text-sm leading-[1.55] text-ink-2">{step.copy}</p>
          </li>
        ))}
      </ol>

      <section className="sh g12">
        <p className="sh-label">Markets</p>
        <Reveal as="h2" className="sh-title display">
          Set up for where your customers are
        </Reveal>
        <p className="sh-aside">Currency, language, tax, delivery and consent, done properly for each market.</p>
      </section>
      <div className="g12 gap-y-10 pb-section">
        {markets.map((m) => (
          <div key={m.title} className="col-span-4 tablet:col-span-6 phone:col-span-full">
            <h3 className="border-b border-ink pb-4 font-display text-h3 leading-[1.2] tracking-[-.015em] font-head">{m.title}</h3>
            <ul>
              {m.points.map((p) => (
                <li key={p} className="border-b border-line py-3 text-sm leading-[1.45] text-ink-2">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="g12 gap-y-8 pb-section">
        <p className="sh-label">Questions</p>
        <div className="col-span-9 col-start-4 tablet:col-span-full tablet:col-start-auto">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line first:border-t first:border-ink">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-h3 leading-[1.2] tracking-[-.015em] font-head [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="mt-[.15em] text-h3 leading-none transition-transform duration-500 ease-brand group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-body leading-[1.6] text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="g12 mx-pad gap-y-8 border-t border-line px-0 py-section">
        <h2 className="col-span-8 max-w-[18ch] font-display text-h1 leading-[1.02] tracking-[-.03em] font-head tablet:col-span-full">
          Not sure where to start? Start with a diagnosis.
        </h2>
        <div className="col-span-4 flex flex-col items-start justify-end gap-5 tablet:col-span-full">
          <p className="max-w-[34ch] text-sm leading-[1.55] text-ink-2">
            Send us your store link. We will tell you what is holding sales back, free.
          </p>
          <a href={contactHref} className="btn solid">
            Book a free diagnosis <Arrow />
          </a>
        </div>
      </section>
    </>
  );
}
