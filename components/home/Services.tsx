"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "../Reveal";
import Arrow from "../Arrow";
import { audiences, process, services } from "@/lib/data";

// Every symptom, tagged with the department that treats it.
const symptoms = services.flatMap((s) => s.symptoms.map((text) => ({ text, service: s.id })));

const consult = (topic: string) =>
  `mailto:hello@fusionfad.com?subject=${encodeURIComponent(`Free diagnosis: ${topic}`)}`;

type Dept = (typeof services)[number];

function Treatment({ dept, symptom }: { dept: Dept; symptom: string }) {
  return (
    <>
      <div>
        <p className="sc-kicker">Treatment</p>
        <h3 className="display sc-name">{dept.name}</h3>
        <ul className="sc-treat">
          {dept.treatment.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {"platforms" in dept && dept.platforms && (
          <div className="sv-platforms" aria-label="Platforms we build on">
            {dept.platforms.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        )}
      </div>
      <a className="btn solid sc-cta" href={consult(symptom)}>
        Book a free diagnosis <Arrow />
      </a>
    </>
  );
}

/**
 * The practice, as a symptom checker: pick what sounds like your shop,
 * and the matching treatment appears beside it. One short fade, nothing else moves.
 */
export default function Services() {
  const [picked, setPicked] = useState(symptoms[0].text);
  const current = symptoms.find((s) => s.text === picked)!;
  const dept = services.find((s) => s.id === current.service)!;

  return (
    <section className="section services" id="services">
      <header className="sh g12">
        <p className="sh-label">The practice</p>
        <Reveal as="h2" className="sh-title display">
          Tell us where it hurts
        </Reveal>
        <div className="sh-aside">
          <p>Pick the line that sounds like your shop. We see:</p>
          <ul className="sv-who">
            {audiences.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </header>

      <div className="g12 sc">
        <div className="sc-list" role="radiogroup" aria-label="Symptoms">
          {symptoms.map((s) => (
            <div key={s.text}>
              <button
                role="radio"
                aria-checked={picked === s.text}
                className={`sc-item ${picked === s.text ? "is-on" : ""}`}
                onClick={() => setPicked(s.text)}
              >
                <span className="sc-dot" aria-hidden />
                {s.text}
              </button>
              {/* On phones the treatment opens right under the tapped line, so the answer is always in view. */}
              {picked === s.text && (
                <div className="sc-inline">
                  <Treatment dept={dept} symptom={picked} />
                </div>
              )}
            </div>
          ))}
        </div>

        <aside className="sc-card" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={dept.id}
              className="sc-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Treatment dept={dept} symptom={picked} />
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>

      <div className="g12 pr">
        <p className="sh-label">How it works</p>
        <ol className="pr-steps">
          {process.map((p) => (
            <li className="pr-step" key={p.name}>
              <h4>{p.name}</h4>
              <p>{p.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
