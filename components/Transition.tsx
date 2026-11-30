"use client";

/**
 * Barba-style page transitions for the Next.js App Router.
 *
 * Barba.js swaps raw HTML containers, which fights React's renderer and the
 * Next router. This reproduces the same leave → swap → enter lifecycle with
 * GSAP, while keeping Next's prefetching, streaming and client navigation.
 */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "./SmoothScroll";
import Preloader from "./Preloader";

type Ctx = { ready: boolean; navigate: (href: string) => void };
const TransitionContext = createContext<Ctx>({ ready: true, navigate: () => {} });

export const usePageReady = () => useContext(TransitionContext).ready;
export const useNavigate = () => useContext(TransitionContext).navigate;

const labelFor = (href: string) => {
  if (href === "/") return "Home";
  if (href.startsWith("/journal/")) return "Reading";
  if (href.startsWith("/journal")) return "Journal";
  if (href.startsWith("/about")) return "About";
  if (href.startsWith("/board")) return "The board";
  if (href.startsWith("/services")) return "Services";
  if (href.startsWith("/@")) return href.slice(1);
  return "FusionFad";
};

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [ready, setReady] = useState(false);
  const [label, setLabel] = useState("FusionFad");
  const panel = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const pending = useRef<string | null>(null);
  const busy = useRef(false);

  const navigate = useCallback(
    (href: string) => {
      const [path, hash] = href.split("#");
      // Same page with a #section: glide to it instead of running the curtain.
      if (path === pathname && hash) {
        const target = document.getElementById(hash);
        if (target) lenis?.scrollTo(target, { duration: 1.6, offset: -88 });
        window.history.replaceState(window.history.state, "", href);
        return;
      }
      if (busy.current || href === pathname) return;
      busy.current = true;
      pending.current = href;
      setLabel(labelFor(href));
      lenis?.stop();

      gsap
        .timeline()
        .set(panel.current, { y: 0, yPercent: 100 })
        .to(panel.current, { yPercent: 0, duration: 0.9, ease: "expo.inOut" })
        .fromTo(word.current, { y: 0, yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.out" }, "-=0.35")
        .add(() => {
          setReady(false);
          router.push(href, { scroll: false });
        });
    },
    [lenis, pathname, router]
  );

  // Enter: runs once the new route has rendered underneath the curtain.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;

    // Land on the #section when the link named one, otherwise at the top.
    // Measured from the real scroll position: Lenis may still hold the previous page's value.
    const land = () => {
      const target = window.location.hash ? document.getElementById(window.location.hash.slice(1)) : null;
      const y = target ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - 88) : 0;
      window.scrollTo(0, y);
      lenis?.scrollTo(y, { immediate: true, force: true });
    };
    land();

    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      land(); // again, once pinned sections have settled their spacing
      setReady(true);
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false;
            lenis?.start();
          },
        })
        .to(word.current, { yPercent: -110, duration: 0.5, ease: "expo.in" })
        .to(panel.current, { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.15")
        .set(panel.current, { y: 0, yPercent: 100 });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, lenis]);

  return (
    <TransitionContext.Provider value={{ ready, navigate }}>
      <Preloader onDone={() => setReady(true)} />
      {children}
      <div className="curtain" aria-hidden>
        <div className="curtain-panel" ref={panel} />
        <div className="curtain-word">
          <span ref={word} className="italic">{label}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

type TLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function TransitionLink({ href, onClick, children, ...rest }: TLinkProps) {
  const navigate = useNavigate();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
