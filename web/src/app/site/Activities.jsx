import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import Entry from "../../components/Entry";
import Lightbox from "../../components/Lightbox";
import MovingArrow from "../../components/MovingArrow";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";
import { competitionData } from "../../data/competition";
import { volunteerData } from "../../data/volunteer";

const Activities = () => {
  const [viewer, setViewer] = useState(null);

  return (
    <Section id="activities" title="Activities">
      <div id="volunteer" className="scroll-mt-10">
        <Reveal>
          <h3 className="mb-8 text-lg font-semibold tracking-tight">Volunteer Work</h3>
        </Reveal>
        <ul>
          {volunteerData.map(({ title, role, organization, description, certificate }) => {
            const [place, year] = organization.split(" | ");
            return (
              <Entry key={title} title={title} meta={`${role} · ${place}`} date={year}>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{description}</p>
                {certificate && (
                  <button
                    type="button"
                    onClick={() => setViewer({ title: `${title} certificate`, images: [certificate] })}
                    className="group/link mt-4 inline-flex items-center gap-1 text-sm font-medium"
                  >
                    View certificate <MovingArrow />
                  </button>
                )}
              </Entry>
            );
          })}
        </ul>
      </div>

      <div id="competitions" className="mt-16 scroll-mt-10">
        <Reveal>
          <h3 className="text-lg font-semibold tracking-tight">Competitions</h3>
          <p className="mb-8 mt-1 text-sm text-subtle">Events and programs I have participated in</p>
        </Reveal>
        <ul>
          {competitionData.map(({ title, event, badge, images }) => (
            <Entry key={title} title={title} meta={event} date={badge}>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setViewer({ title, images, startIndex: i })}
                    aria-label={`Open photo ${i + 1} of ${images.length}: ${title}`}
                    className="group overflow-hidden rounded bg-surface"
                  >
                    <img src={src} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transform-none" />
                  </button>
                ))}
              </div>
            </Entry>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {viewer && <Lightbox {...viewer} onClose={() => setViewer(null)} />}
      </AnimatePresence>
    </Section>
  );
};

export default Activities;
