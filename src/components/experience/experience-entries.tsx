"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene, type ScrollSceneBuilder } from "@/hooks/use-scroll-scene";
import { gsap, ScrollTrigger } from "@/lib/animation/gsap";
import styles from "./experience.module.css";

const buildEntries: ScrollSceneBuilder<HTMLOListElement> = ({ root }) => {
  root.querySelectorAll<HTMLElement>("[data-experience-entry]").forEach((entry) => {
    const surface = entry.querySelector<HTMLElement>("[data-experience-surface]");
    if (!surface) return;

    // Keep the trigger stationary while its contents enter. Without JavaScript,
    // or with reduced motion enabled, the server-rendered entries stay visible.
    gsap.fromTo(
      surface,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: { trigger: entry, start: "top 92%", once: true },
      },
    );
  });

  root.querySelectorAll<HTMLElement>("[data-impact-value]").forEach((value) => {
    // Matches a plain number ("143%") or a range ending in a number ("1 → 7").
    const match = /^(.*?)(\d+)(%?)$/.exec(value.textContent?.trim() ?? "");
    if (!match) return;

    const [, prefix, digits, suffix] = match;
    const from = Number(value.dataset.countFrom ?? 0);
    const duration = Number(value.dataset.countDuration ?? 1.6);
    const entry = value.closest<HTMLElement>("[data-experience-entry]");
    const languages = Array.from(
      entry?.querySelectorAll<HTMLElement>("[data-language-item]") ?? [],
    );

    // Each language appears when the count reaches its position in the list.
    const showLanguages = (count: number) => {
      languages.forEach((item, index) => {
        if (index >= count || item.dataset.revealed) return;
        item.dataset.revealed = "true";
        gsap.to(item, { opacity: 1, x: 0, duration: 0.45, ease: "power2.out" });
      });
    };
    const hideLanguages = () => {
      languages.forEach((item) => {
        delete item.dataset.revealed;
        gsap.killTweensOf(item);
        gsap.set(item, { opacity: 0, x: -12 });
      });
    };
    hideLanguages();

    const counter = { value: from };
    const count = gsap.fromTo(
      counter,
      { value: from },
      {
        value: Number(digits),
        duration,
        ease: "power2.out",
        snap: { value: 1 },
        paused: true,
        immediateRender: false,
        onUpdate: () => {
          const current = Math.round(counter.value);
          value.textContent = `${prefix}${current}${suffix}`;
          showLanguages(current);
        },
      },
    );

    // Counts again each time the figure is scrolled into view from above, and resets
    // when the visitor scrolls back past it.
    ScrollTrigger.create({
      trigger: value,
      start: "top 90%",
      onEnter: () => {
        hideLanguages();
        showLanguages(from);
        // progress(0).play() keeps onUpdate firing; restart() would suppress it.
        count.progress(0).play();
      },
      onLeaveBack: () => {
        count.pause(0);
        hideLanguages();
        value.textContent = `${prefix}${from}${suffix}`;
      },
    });
  });
};

export function ExperienceEntries({ children }: { children: ReactNode }) {
  const root = useRef<HTMLOListElement>(null);
  useScrollScene(root, buildEntries);

  return (
    <ol ref={root} className={styles.entries} role="list">
      {children}
    </ol>
  );
}
