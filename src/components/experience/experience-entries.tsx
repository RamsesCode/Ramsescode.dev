"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene, type ScrollSceneBuilder } from "@/hooks/use-scroll-scene";
import { gsap } from "@/lib/animation/gsap";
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

  if (!("IntersectionObserver" in window)) return;
  const cleanups: Array<() => void> = [];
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
    const original = value.textContent;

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

    // Observe the actual figure so mobile layout shifts cannot stale its trigger.
    const observer = new IntersectionObserver(
      ([record]) => {
        if (record.isIntersecting) {
          hideLanguages();
          showLanguages(from);
          value.textContent = `${prefix}${from}${suffix}`;
          count.progress(0).play();
        } else if (record.boundingClientRect.top > 0) {
          count.pause(0);
          hideLanguages();
          value.textContent = `${prefix}${from}${suffix}`;
        } else {
          count.progress(1).pause();
        }
      },
      { rootMargin: "0px 0px -48px" },
    );
    observer.observe(value);
    cleanups.push(() => {
      observer.disconnect();
      value.textContent = original;
      gsap.killTweensOf(languages);
      languages.forEach((item) => {
        delete item.dataset.revealed;
        item.style.removeProperty("opacity");
        item.style.removeProperty("transform");
      });
    });
  });
  return () => cleanups.forEach((cleanup) => cleanup());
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
