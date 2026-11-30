"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "../Reveal";
import Arrow from "../Arrow";

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section newsletter container" id="newsletter">
      <div className="nl-grid">
        <Reveal as="h2" className="display h1">
          Sunday <span className="italic">letters</span>
        </Reveal>
        <div>
          <p className="lead">One email a week. The best of the journal, a short reading list and nothing you'll want to unsubscribe from.</p>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.p key="ok" className="lead" style={{ marginTop: "3rem", color: "var(--paper)" }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                Thank you. See you on Sunday.
              </motion.p>
            ) : (
              <motion.form
                key="form"
                className="nl-form"
                exit={{ opacity: 0, y: -12 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <input type="email" required placeholder="Your email address" aria-label="Email address" />
                <button type="submit" aria-label="Subscribe"><Arrow className="arrow" /></button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
