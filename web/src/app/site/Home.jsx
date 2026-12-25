import { IconArrowDown, IconBrandTelegram } from "@tabler/icons-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import BeamReveal from "../../components/BeamReveal";
import HeroSky from "../../components/HeroSky";
import { TELEGRAM_URL, contactLinks, externalProps, photo } from "../../data/profile";
import { EASE, rise, stagger } from "../../utils/motion";

const letter = {
  hidden: { y: "115%" },
  shown: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

// Each letter rises from behind the baseline. The letters are drawn with CSS,
// so search engines and screen readers read one plain name.
const Name = () => (
  <motion.h1
    id="home-heading"
    variants={stagger(0.03)}
    className="mt-3 text-5xl font-semibold leading-none tracking-tighter sm:text-6xl lg:text-7xl"
  >
    <span className="sr-only">Chan Suvannet</span>
    {["Chan", "Suvannet"].map((word, w) => (
      <span key={word} aria-hidden="true">
        {w > 0 && " "}
        <span className="-mb-[0.1em] inline-block overflow-hidden whitespace-nowrap pb-[0.1em] pr-[0.06em]">
          {[...word].map((char, i) => (
            <motion.span key={i} variants={letter} data-letter={char} className="inline-block before:content-[attr(data-letter)]" />
          ))}
        </span>
      </span>
    ))}
  </motion.h1>
);

// The portrait drifts slightly slower than the page as you scroll.
const Portrait = () => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <div ref={ref}>
      <BeamReveal delay={0.15}>
        <div className="overflow-hidden rounded bg-surface">
          <motion.div
            initial={reduced ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.15 }}
          >
            <motion.img
              style={reduced ? undefined : { y }}
              {...photo}
              width="1086"
              height="1448"
              alt="Portrait of Chan Suvannet"
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </BeamReveal>
    </div>
  );
};

const Home = () => (
  <section id="home" aria-labelledby="home-heading" className="relative isolate overflow-hidden">
    <HeroSky />
    <motion.div
      initial="hidden"
      animate="shown"
      className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[1.25fr_1fr] lg:gap-20"
    >
      <motion.div variants={stagger(0.11, 0.1)}>
        <motion.p variants={rise} className="text-muted">AI &amp; Software Engineer</motion.p>
        <Name />
        <motion.p variants={rise} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Building AI-powered tools, scalable web systems, and reliable backend
          services. Based in Phnom Penh, Cambodia.
        </motion.p>

        <motion.div variants={rise} className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href="/#projects"
            className="group inline-flex items-center gap-2 rounded bg-ink px-6 py-3 text-sm font-medium text-page transition hover:opacity-85 active:scale-[0.97]"
          >
            View projects
            <IconArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" stroke={1.75} aria-hidden="true" />
          </a>
          <a href={TELEGRAM_URL} {...externalProps(TELEGRAM_URL)} className="group/link inline-flex items-center gap-2 py-3 text-sm font-medium">
            <IconBrandTelegram className="icon-lift h-5 w-5" stroke={1.5} aria-hidden="true" />
            Contact me
          </a>
        </motion.div>

        <motion.ul variants={rise} className="mt-12 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {contactLinks.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} {...externalProps(href)} className="group/link inline-flex items-center gap-2 py-2 text-subtle transition-colors hover:text-ink">
                <Icon className="icon-lift h-[18px] w-[18px]" stroke={1.5} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <Portrait />
    </motion.div>
  </section>
);

export default Home;
