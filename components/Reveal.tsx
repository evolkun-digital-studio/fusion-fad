"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { usePageReady } from "./Transition";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "scroll" waits for the element to enter view; "load" plays as the page enters. */
  trigger?: "scroll" | "load";
};

/** Masked line-by-line text reveal using GSAP SplitText. */
export default function Reveal({ as: Tag = "div", children, className, delay = 0, trigger = "scroll" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const ready = usePageReady();

  useGSAP(
    () => {
      if (!ref.current || !ready) return;
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line-inner",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.3,
            stagger: 0.08,
            delay,
            ease: "expo.out",
            scrollTrigger: trigger === "scroll" ? { trigger: ref.current, start: "top 88%", once: true } : undefined,
          });
        },
      });
      gsap.set(ref.current, { visibility: "visible" });
      return () => split.revert();
    },
    { dependencies: [ready], scope: ref }
  );

  return (
    <Tag ref={ref} className={className} style={{ visibility: "hidden" }}>
      {children}
    </Tag>
  );
}
