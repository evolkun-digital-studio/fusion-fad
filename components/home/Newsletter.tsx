"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Reveal from "../Reveal";
import Arrow from "../Arrow";

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <section className="newsletter" id="newsletter">
      <div className="g12 nl">
        <p className="sh-label">Newsletter</p>
        <div className="nl-main">
          <Reveal as="h2" className="display nl-title">
            The Sunday letter
          </Reveal>
          <p className="lead">
            One email a week on selling fashion online: what is working in stores, search and ads, plus the best of the journal.
          </p>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.p key="ok" className="nl-done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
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
                <input type="email" required placeholder="Email address" aria-label="Email address" />
                <button type="submit" className="btn light">
                  Subscribe <Arrow />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
