"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene, type ScrollSceneBuilder } from "@/hooks/use-scroll-scene";
import { gsap } from "@/lib/animation/gsap";

// Elements marked with data-reveal rise and fade in one after another, once.
const buildReveal: ScrollSceneBuilder<HTMLDivElement> = ({ root }) => {
  const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
  if (items.length === 0) return;

  gsap.fromTo(
    items,
    { opacity: 0, y: 28 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: root, start: "top 85%", once: true },
    },
  );
};

/** display: contents keeps the wrapper out of the layout, so existing grids are unaffected. */
export function ScrollReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollScene(root, buildReveal);

  return (
    <div ref={root} className="reveal-group">
      {children}
    </div>
  );
}
