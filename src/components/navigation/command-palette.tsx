"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { navigation, site, socialProfiles } from "@/data/site";
import styles from "./navigation.module.css";

type Command = {
  id: string;
  /** Dimmed verb, e.g. "goto". */
  verb: string;
  /** Bright target, e.g. "about()". */
  target: string;
  href: string;
  external?: boolean;
};

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// The platform never changes while the page is open.
const subscribeToNothing = () => () => {};
const getIsApplePlatform = () => /Mac|iPhone|iPad/.test(navigator.userAgent);
// The server assumes macOS; the client corrects the hint during hydration.
const getServerIsApplePlatform = () => true;

function buildCommands(): Command[] {
  const sections: Command[] = navigation.map(({ href, label }) => ({
    id: href.slice(1),
    verb: "goto",
    target: label,
    href,
  }));
  const external: Command[] = [
    {
      id: "resume-pdf",
      verb: "open",
      target: "resume.pdf",
      href: site.resume.path,
      external: true,
    },
    ...socialProfiles.flatMap((profile) =>
      profile.url
        ? [
            {
              id: profile.id,
              verb: "open",
              target: profile.label.toLowerCase(),
              href: profile.url,
              external: true,
            },
          ]
        : [],
    ),
  ];
  return [...sections, ...external];
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const isApplePlatform = useSyncExternalStore(
    subscribeToNothing,
    getIsApplePlatform,
    getServerIsApplePlatform,
  );

  const commands = useMemo(() => buildCommands(), []);
  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return commands;
    return commands.filter((command) =>
      `${command.verb} ${command.target}`.toLowerCase().includes(text),
    );
  }, [commands, query]);

  // Opening always starts from an empty filter. State resets stay in event handlers.
  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(true);
  }, [onOpenChange]);

  // Global ⌘K / Ctrl+K toggle.
  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) onOpenChange(false);
        else openPalette();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [open, onOpenChange, openPalette]);

  // Drive the native dialog, which provides Escape, inertness, and focus return.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open) {
      if (!element.open) element.showModal();
      input.current?.focus();
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    if (element.open) element.close();
  }, [open]);

  const activate = useCallback(
    (command: Command) => {
      onOpenChange(false);
      if (command.external) {
        window.open(command.href, "_blank", "noopener,noreferrer");
        return;
      }
      // Wait a frame so the dialog closes and page scrolling unlocks before jumping.
      window.requestAnimationFrame(() => {
        const target = document.querySelector(command.href);
        if (!(target instanceof HTMLElement)) return;
        const reducedMotion = window.matchMedia(MOTION_QUERY).matches;
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        window.history.replaceState(null, "", command.href);
      });
    },
    [onOpenChange],
  );

  function handleInputKey(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (matches.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % matches.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + matches.length) % matches.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = matches[activeIndex];
      if (command) activate(command);
    }
  }

  const activeCommand = matches[activeIndex];

  return (
    <>
      <button
        type="button"
        className={styles.paletteTrigger}
        onClick={openPalette}
        aria-haspopup="dialog"
        aria-label="Open the navigation menu"
      >
        <Terminal size={15} aria-hidden="true" />
        <kbd className={styles.shortcut} aria-hidden="true">
          {isApplePlatform ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>
      <dialog
        ref={dialog}
        className={styles.palette}
        aria-label="Navigation menu"
        onClose={() => onOpenChange(false)}
        onClick={(event) => {
          // Clicks on the backdrop land on the dialog element itself.
          if (event.target === dialog.current) onOpenChange(false);
        }}
      >
        <div className={styles.paletteWindow}>
          <div className={styles.paletteTitleBar} aria-hidden="true">
            <span className={styles.titleDots}>
              <span />
              <span />
              <span />
            </span>
            <span>ramses@portfolio — navigate</span>
          </div>
          <div className={styles.promptRow}>
            <span className={styles.promptMark} aria-hidden="true">
              &gt;
            </span>
            <input
              ref={input}
              className={styles.promptInput}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleInputKey}
              placeholder="type a command…"
              role="combobox"
              aria-label="Filter commands"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={
                activeCommand ? `${listId}-${activeCommand.id}` : undefined
              }
              autoComplete="off"
              spellCheck={false}
            />
          </div>
          {matches.length > 0 ? (
            <ul className={styles.commandList} role="listbox" id={listId}>
              {matches.map((command, index) => (
                <li key={command.id}>
                  <button
                    type="button"
                    role="option"
                    id={`${listId}-${command.id}`}
                    aria-selected={index === activeIndex}
                    className={styles.command}
                    data-active={index === activeIndex}
                    tabIndex={-1}
                    onClick={() => activate(command)}
                    onPointerEnter={() => setActiveIndex(index)}
                  >
                    <span
                      className={styles.commandText}
                      style={
                        {
                          "--chars": command.verb.length + command.target.length + 1,
                          "--order": index,
                        } as CSSProperties
                      }
                    >
                      <span className={styles.commandVerb}>{command.verb}</span>{" "}
                      {command.target}
                    </span>
                    {command.external && (
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className={styles.commandHint}
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.emptyResult} role="status">
              command not found: {query}
            </p>
          )}
          <div className={styles.paletteFooter} aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> run
            </span>
            <span>
              <kbd>esc</kbd> close
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
