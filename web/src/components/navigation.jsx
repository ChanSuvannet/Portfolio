import { IconMenu2, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { EASE, rise, stagger } from "../utils/motion";
import { useActiveSection } from "../utils/useActiveSection";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About",      id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Research",   id: "research" },
  { label: "Projects",   id: "projects" },
  { label: "Videos",     id: "videos" },
  { label: "Skills",     id: "skills" },
  { label: "Education",  id: "education" },
  { label: "Activities", id: "activities" },
];

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const MenuIcon = open ? IconX : IconMenu2;
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-page">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="/#home" onClick={close} className="font-semibold tracking-tight">Chan Suvannet</a>

        <div className="flex items-center gap-2 lg:gap-6">
          <nav aria-label="Main" className="hidden gap-7 lg:flex">
            {links.map(({ label, id }) => (
              <a
                key={id}
                href={`/#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`relative py-2 text-sm transition-colors hover:text-ink ${active === id ? "text-ink" : "text-muted"}`}
              >
                {label}
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute inset-x-0 bottom-0.5 h-px bg-ink"
                  />
                )}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a
            href="/#contact"
            onClick={close}
            className="rounded bg-ink px-4 py-2 text-sm font-medium text-page transition hover:opacity-85 active:scale-[0.97]"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded text-muted transition-colors hover:text-ink lg:hidden"
          >
            <MenuIcon className="h-5 w-5" stroke={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-ink" />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden bg-page lg:hidden"
          >
            <motion.div
              variants={stagger(0.045, 0.05)}
              initial="hidden"
              animate="shown"
              className="border-t border-line px-5 py-3 sm:px-8"
            >
              {links.map(({ label, id }) => (
                <motion.a key={id} variants={rise} href={`/#${id}`} onClick={close} className="block py-3 text-ink">{label}</motion.a>
              ))}
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
