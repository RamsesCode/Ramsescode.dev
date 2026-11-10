"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene, type ScrollSceneBuilder } from "@/hooks/use-scroll-scene";
import { gsap } from "@/lib/animation/gsap";

const buildProjectGrid: ScrollSceneBuilder<HTMLDivElement> = ({ root, isDesktop }) => {
  const cards = root.querySelectorAll<HTMLElement>(".project-card");
  if (cards.length === 0) return;

  // Cards rise in together, then each one's artwork comes into color as it reaches the viewport.
  gsap.fromTo(
    cards,
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.14,
      scrollTrigger: { trigger: root, start: "top 85%", once: true },
    },
  );

  cards.forEach((card) => {
    gsap.fromTo(
      card,
      { filter: "grayscale(100%)" },
      {
        filter: "grayscale(0%)",
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 35%",
          scrub: true,
        },
      },
    );

    // Parallax only on desktop, where the artwork has room to drift.
    const visual = card.querySelector<HTMLElement>(".project-visual");
    if (!visual || !isDesktop) return;
    gsap.fromTo(
      visual,
      { y: 24 },
      {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
};

export function ProjectGrid({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useScrollScene(root, buildProjectGrid);

  return (
    <div ref={root} className="project-grid">
      {children}
    </div>
  );
}
