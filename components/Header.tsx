"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { TransitionLink } from "./Transition";
import { useLenis } from "./SmoothScroll";
import { nav } from "@/lib/data";

const ease = [0.76, 0, 0.24, 1] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => setOpen(false), [pathname]);

  // Tuck the header away while reading down the page; bring it back on any upward scroll.
  useEffect(() => {
    if (!lenis) return;
    const onScroll = (l: { direction: number; scroll: number }) => {
      if (l.scroll <= 240 || l.direction === -1) setTucked(false);
      else if (l.direction === 1) setTucked(true);
    };
    return lenis.on("scroll", onScroll);
  }, [lenis]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <header className={`header ${tucked && !open ? "tucked" : ""}`}>
        <TransitionLink href="/" className="logo" aria-label="FusionFad home">
          FusionFad
        </TransitionLink>
        <nav aria-label="Primary">
          {nav.map((n) => (
            <TransitionLink key={n.href} href={n.href} className="ulink">
              {n.label}
            </TransitionLink>
          ))}
          <a href="#newsletter" className="ulink">Subscribe</a>
        </nav>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Close" : "Menu"}
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div>
              {nav.map((n, i) => (
                <div key={n.href} style={{ overflow: "clip" }}>
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
                  >
                    <TransitionLink href={n.href} className={i % 2 ? "italic" : ""}>
                      {n.label}
                    </TransitionLink>
                  </motion.div>
                </div>
              ))}
            </div>
            <motion.div className="meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.4 }}>
              <span>Instagram</span>
              <span>Pinterest</span>
              <span>hello@fusionfad.com</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
