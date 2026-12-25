import { IconMoon, IconSun } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const KEY = "theme";

const readSaved = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};

const save = (theme) => {
  try { localStorage.setItem(KEY, theme); } catch { /* storage blocked: applies to this visit only */ }
};

const applyTheme = (dark) => {
  document.documentElement.classList.toggle("dark", dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? "#1b1a1a" : "#ffffff";
};

// The first theme is set by the script in index.html, before the page paints.
const ThemeToggle = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  // Follow the device setting until the visitor picks a theme.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (readSaved()) return;
      applyTheme(e.matches);
      setDark(e.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = (e) => {
    const next = !dark;
    save(next ? "dark" : "light");
    const update = () => {
      applyTheme(next);
      flushSync(() => setDark(next));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !document.startViewTransition) return update();

    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(update).ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => { /* a second quick click skips the first animation; the theme still changes */ });
  };

  const Icon = dark ? IconSun : IconMoon;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex h-10 w-10 items-center justify-center rounded text-muted transition-colors hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "sun" : "moon"}
          initial={{ rotate: -60, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 60, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className="h-5 w-5" stroke={1.5} aria-hidden="true" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export default ThemeToggle;
