import { motion } from "framer-motion";
import { useState } from "react";
import ResearchTown from "../../components/ResearchTown";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";
import { research, steps } from "../../data/research";
import { EASE, rise, stagger, viewport } from "../../utils/motion";

const Research = () => {
  const [step, setStep] = useState(steps[0]);

  return (
    <Section id="research" title="Research">
      <Reveal>
        <p className="text-sm text-subtle">{research.status}</p>
        <h3 className="mt-2 max-w-3xl text-2xl font-semibold leading-snug tracking-tight">{research.title}</h3>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">{research.summary}</p>
      </Reveal>

      <Reveal className="mt-10">
        <ResearchTown step={step} onExplain={() => setStep(steps[1])} label={research.town} />
      </Reveal>

      <motion.ol
        variants={stagger(0.09)}
        initial="hidden"
        whileInView="shown"
        viewport={viewport}
        aria-label="Research steps, shown on the 3D town"
        className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4"
      >
        {steps.map((s) => (
          <motion.li key={s.title} variants={rise}>
            <button
              type="button"
              aria-pressed={s === step}
              onClick={() => setStep(s)}
              className="relative flex h-full w-full flex-col border-t border-line pt-4 text-left"
            >
              {s === step && (
                <motion.span
                  layoutId="research-step"
                  transition={{ duration: 0.6, ease: EASE }}
                  className="absolute inset-x-0 -top-px h-0.5 bg-ink"
                />
              )}
              <span className={`block font-semibold transition-colors ${s === step ? "text-ink" : "text-subtle"}`}>{s.title}</span>
              <span className="mt-1 block text-sm font-medium">{s.question}</span>
              <span className="mt-1.5 block text-sm leading-relaxed text-muted">{s.text}</span>
            </button>
          </motion.li>
        ))}
      </motion.ol>

      <Reveal className="mt-10">
        <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{research.next}</p>
        <p className="mt-3 text-sm text-subtle">{research.technologies.join(" · ")}</p>
        <p className="mt-3 text-sm text-subtle">The town is a made-up example. It does not show a real place, real data or results.</p>
      </Reveal>
    </Section>
  );
};

export default Research;
