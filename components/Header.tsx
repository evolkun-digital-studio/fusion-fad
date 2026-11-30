"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { TransitionLink } from "./Transition";
import { useLenis } from "./SmoothScroll";
import { useBoard } from "./board/BoardProvider";
import { nav } from "@/lib/data";

const ease = [0.76, 0, 0.24, 1] as const;
const links = nav.filter((n) => n.href !== "/");
const brand = "FusionFad".split("");

export default function Header() {
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const { profile, openUpload, requestSignIn } = useBoard();

  // A new address (page or post closeup) always shows the header again.
  useEffect(() => {
    setOpen(false);
    setTucked(false);
  }, [pathname]);

  // Tuck the header away while reading down the page; bring it back on any upward scroll.
  useEffect(() => {
    if (!lenis) return;
    const onScroll = (l: { direction: number; scroll: number; isStopped: boolean }) => {
      if (l.isStopped) return; // paused under a menu, sheet or post closeup
      if (l.scroll <= 240 || l.direction === -1) setTucked(false);
      else if (l.direction === 1) setTucked(true);
    };
    return lenis.on("scroll", onScroll);
  }, [lenis]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  // In-page anchors (Services, Newsletter) glide with Lenis when the target is on this page.
  const glide = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    const target = document.querySelector(hash);
    if (!target) return; // not on this page: let the browser follow the link
    e.preventDefault();
    setOpen(false);
    lenis?.start();
    lenis?.scrollTo(target as HTMLElement, { duration: 1.6 });
  };

  const item = (n: { href: string; label: string }, className = "ulink") =>
    n.href.includes("#") ? (
      <Link key={n.href} href={n.href} className={className} onClick={(e) => glide(e, n.href.slice(n.href.indexOf("#")))}>
        {n.label}
      </Link>
    ) : (
      <TransitionLink key={n.href} href={n.href} className={className}>
        {n.label}
      </TransitionLink>
    );

  return (
    <>
      <header className={`header ${tucked && !open ? "tucked" : ""}`}>
        <nav aria-label="Primary" className="h-nav">
          {links.map((n) => item(n))}
        </nav>
        <TransitionLink
          href="/"
          className="logo flex items-end whitespace-nowrap font-[family-name:var(--font-display)] text-[clamp(1.4rem,1.65vw,1.85rem)] font-[500] leading-[.82] tracking-[-.02em]"
          aria-label="FusionFad home"
        >
          {brand.map((letter, index) => (
            <span className="inline-block" aria-hidden key={`${letter}-${index}`}>{letter}</span>
          ))}
        </TransitionLink>
        <div className="h-right">
          {profile ? (
            <TransitionLink href={`/@${profile.handle}`} className="ulink h-sub">@{profile.handle}</TransitionLink>
          ) : (
            <button className="ulink h-sub" onClick={() => requestSignIn()}>Sign in</button>
          )}
          <button className="h-upload" onClick={openUpload}>Upload</button>
          <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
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
              {[{ href: "/", label: "Home" }, ...links, profile ? { href: `/@${profile.handle}`, label: "Your page" } : { href: "/#newsletter", label: "Newsletter" }].map((n, i) => (
                <div key={n.href} style={{ overflow: "clip" }}>
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
                  >
                    {item(n, "")}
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
