import { IconRotate2, IconRotateClockwise2 } from "@tabler/icons-react";
import { useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";
import { colours } from "../town/colours";

// What each reason says for the chosen building.
const saying = { school: "School", road: "Main road", river: "Flood risk" };
const effect = (name, { school, road, flood }) => {
  const weight = { school, road, river: flood }[name];
  if (Math.abs(weight) <= 0.03) return name === "river" ? "no effect here" : "too far to matter";
  return weight > 0 ? "raises the value" : "lowers the value";
};
// One small box per colour, in the colours of the current theme.
const Swatches = ({ name }) => ["light", "dark"].map((theme) => (
  <span key={theme} className={theme === "light" ? "flex dark:hidden" : "hidden dark:flex"}>
    {[colours[theme][name]].flat().map((c) => (
      <span key={c} className="h-3 w-4 border border-ink/60 [&:not(:first-child)]:border-l-0" style={{ backgroundColor: c }} />
    ))}
  </span>
));

Swatches.propTypes = { name: PropTypes.string.isRequired };

const LEVELS = ["lowest", "low", "middle", "high", "highest"];

const Label = ({ label, chosen, setElement }) => {
  const reason = saying[label.at];
  return (
    <div ref={setElement} className="absolute left-0 top-0">
      <div className="absolute bottom-0 flex town-label -translate-x-1/2 flex-col items-center">
        <span data-box className="whitespace-nowrap rounded border border-ink bg-page px-2 py-1 text-center text-xs font-medium leading-snug text-ink sm:px-2.5 sm:text-sm">
          {label.at === "selected" && chosen ? `Estimate: ${LEVELS[chosen.level]}` : label.text ?? reason}
          {reason && label.reason && chosen && <span className="block text-[11px] font-normal text-muted sm:text-xs">{effect(label.at, chosen.reasons)}</span>}
        </span>
        <span data-leader={label.rise} className="w-0 border-l border-dashed border-ink" style={{ height: label.rise }} />
        <span className="-mb-1 h-2 w-2 rounded-full bg-ink" />
      </div>
    </div>
  );
};

Label.propTypes = { label: PropTypes.object.isRequired, chosen: PropTypes.object, setElement: PropTypes.func.isRequired };

// The 3D town. The 3D code is large, so it only loads when the visitor comes near.
const ResearchTown = ({ step, onExplain, label }) => {
  const box = useRef(null), canvas = useRef(null), town = useRef(null), elements = useRef({}), explain = useRef(onExplain);
  const still = Boolean(useReducedMotion());
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [chosen, setChosen] = useState(null);
  explain.current = onExplain;

  useEffect(() => {
    let gone = false, near = false, inView = false;
    const start = async () => {
      try {
        const { createTown } = await import("../town/scene");
        if (gone) return;
        const made = await createTown(canvas.current, { still, onSelect: (home) => { setChosen(home); explain.current(); } });
        if (gone) { made.dispose(); return; }
        town.current = made;
        setChosen(town.current.selected());
        setReady(true);
        town.current.run(inView);
      } catch {
        if (!gone) setFailed(true); // no 3D on this device: the steps below still tell the story
      }
    };
    const loading = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !near) { near = true; loading.disconnect(); start(); } }, { rootMargin: "700px" });
    const watching = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; town.current?.run(inView); }, { threshold: 0.08 });
    loading.observe(box.current);
    watching.observe(box.current);
    return () => { gone = true; loading.disconnect(); watching.disconnect(); town.current?.dispose(); town.current = null; };
  }, [still]);

  useEffect(() => {
    if (!ready) return;
    town.current.setStep(step.title);
    town.current.setLabels(step.labels.map(({ at }) => ({ name: at, element: elements.current[at] })).filter(({ element }) => element));
  }, [ready, step, chosen]);

  const button = "grid h-9 w-9 place-items-center rounded border border-line bg-page text-ink transition-colors hover:border-ink";
  if (failed) return null;
  return (
    <div className="overflow-hidden rounded border border-line bg-surface">
      <div ref={box} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[16/9]">
        <canvas ref={canvas} role="img" aria-label={label} className="town-canvas absolute inset-0 h-full w-full touch-pan-y select-none" />
        {ready && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {step.labels.map((l) => (
              <Label key={step.title + l.at} label={l} chosen={chosen} setElement={(element) => { elements.current[l.at] = element; }} />
            ))}
          </div>
        )}
        <div className="absolute bottom-3 right-3 flex gap-2 sm:bottom-4 sm:right-4">
          <button type="button" aria-label="Turn the town left" onClick={() => town.current?.turnBy(-0.6)} className={`group/left ${button}`}>
            <IconRotate2 size={18} stroke={1.75} className="transition-transform duration-500 group-hover/left:-rotate-45" />
          </button>
          <button type="button" aria-label="Turn the town right" onClick={() => town.current?.turnBy(0.6)} className={`group/right ${button}`}>
            <IconRotateClockwise2 size={18} stroke={1.75} className="transition-transform duration-500 group-hover/right:rotate-45" />
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted sm:text-sm">
        <ul className="flex min-h-[2.75rem] flex-wrap content-center items-center gap-x-5 gap-y-1.5 sm:min-h-0">
          {step.legend.map(({ text, colours: name, line }) => (
            <li key={text} className="flex items-center gap-2">
              {line && <span className={`w-6 border-t-2 border-ink ${line === "dashed" ? "border-dashed" : ""}`} />}
              {name && <Swatches name={name} />}
              {text}
            </li>
          ))}
        </ul>
        <p>Drag to turn. Tap a building to explain it.</p>
      </div>
    </div>
  );
};

ResearchTown.propTypes = { step: PropTypes.object.isRequired, onExplain: PropTypes.func.isRequired, label: PropTypes.string.isRequired };

export default ResearchTown;
