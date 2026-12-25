import { motion } from "framer-motion";
import { EASE, viewport } from "../utils/motion";
import Reveal from "./Reveal";

const Section = ({ id, title, intro, children }) => (
  <section id={id} aria-labelledby={`${id}-heading`}>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.2, ease: EASE }}
      className="h-px origin-left bg-line"
    />
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[14rem_1fr] lg:gap-16">
      <header className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <h2 id={`${id}-heading`} className="text-2xl font-semibold tracking-tight">{title}</h2>
          {intro && <p className="mt-3 max-w-md text-sm leading-relaxed text-subtle">{intro}</p>}
        </Reveal>
      </header>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);

export default Section;
