"use client";

import { useRef, useState } from "react";
import { navigation } from "@/data/site";
import { useAutoHideHeader } from "@/hooks/use-auto-hide-header";
import { CommandPalette } from "./command-palette";
import styles from "./navigation.module.css";

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  useAutoHideHeader(header, paletteOpen);

  return (
    <header className={styles.header} ref={header}>
      <div className={styles.pill}>
        <a
          href="#top"
          className={styles.wordmark}
          aria-label="RamsesCode.dev — back to top"
        >
          <span className={styles.prefix} aria-hidden="true">
            &gt;&gt;
          </span>
          <span>RamsesCode.dev</span>
        </a>
        <nav className={styles.desktopNavigation} aria-label="Main navigation">
          {navigation.map(({ href, label }) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      </div>
    </header>
  );
}
