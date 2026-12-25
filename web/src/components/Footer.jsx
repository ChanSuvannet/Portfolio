import { IconArrowUp } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { experienceData } from "../data/experience";
import { contactLinks, externalProps } from "../data/profile";
import { rise, stagger, viewport } from "../utils/motion";
import MovingArrow from "./MovingArrow";

const currentJob = experienceData.find((job) => job.current);

const links = [
  { label: "About",        id: "about" },
  { label: "Experience",   id: "experience" },
  { label: "Research",     id: "research" },
  { label: "Projects",     id: "projects" },
  { label: "Videos",       id: "videos" },
  { label: "Skills",       id: "skills" },
  { label: "Education",    id: "education" },
  { label: "Volunteer",    id: "volunteer" },
  { label: "Competitions", id: "competitions" },
];

const Heading = ({ children }) => (
  <h2 className="mb-5 text-xs font-semibold uppercase tracking-widest text-subtle">{children}</h2>
);

const Footer = () => (
  <footer className="border-t border-line bg-surface">
    <motion.div
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      className="mx-auto max-w-6xl px-5 pb-8 pt-14 sm:px-8 sm:pt-16"
    >
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr]">
        <motion.div variants={rise} className="sm:col-span-2 lg:col-span-1">
          <a href="/#home" className="group/link inline-flex items-center gap-3">
            <span className="icon-lift flex h-9 w-9 items-center justify-center rounded bg-ink text-sm font-semibold text-page">CS</span>
            <span className="font-semibold tracking-tight">Chan.dev</span>
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            AI &amp; software engineer based in Cambodia. Building scalable
            systems and writing clean, maintainable code.
          </p>
          {currentJob && (
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              <span className="block text-subtle">Currently working at</span>
              <a
                href={currentJob.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-1 block font-medium"
              >
                {currentJob.company}&nbsp;<MovingArrow className="h-4 w-4 align-[-3px]" />
              </a>
            </p>
          )}
        </motion.div>

        <motion.nav variants={rise} aria-label="Footer">
          <Heading>Navigation</Heading>
          <ul className="grid grid-cols-2 gap-x-6 text-sm">
            {links.map(({ label, id }) => (
              <li key={id}>
                <a href={`/#${id}`} className="inline-block py-1.5 text-muted transition duration-300 hover:text-ink motion-safe:hover:translate-x-1">{label}</a>
              </li>
            ))}
          </ul>
        </motion.nav>

        <motion.div variants={rise}>
          <Heading>Contact</Heading>
          <ul className="text-sm">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...externalProps(href)}
                  aria-label={`${label}: ${value}`}
                  className="group/link inline-flex items-center gap-3 py-1.5 text-muted transition-colors hover:text-ink"
                >
                  <Icon className="icon-lift h-[18px] w-[18px] flex-shrink-0" stroke={1.5} aria-hidden="true" />
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        variants={rise}
        className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-subtle"
      >
        <p>© {new Date().getFullYear()} Chan Suvannet · <span lang="km">ចាន់ សុវ៉ាន់ណេត</span></p>
        <ul className="flex items-center gap-1">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} {...externalProps(href)} aria-label={label} className="group/link block p-2.5 transition-colors hover:text-ink">
                <Icon className="icon-lift h-5 w-5" stroke={1.5} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a href="/#home" className="group/link inline-flex items-center gap-2 py-1 transition-colors hover:text-ink">
          <IconArrowUp className="icon-lift h-4 w-4" stroke={1.5} aria-hidden="true" />
          Back to top
        </a>
      </motion.div>
    </motion.div>
  </footer>
);

export default Footer;
