import { useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";
import { useEffect, useId, useRef } from "react";
import FlowDot from "./FlowDot";

const centred = { textAnchor: "middle", dominantBaseline: "central" };

// An outline that lights up when the dot arrives.
const Glow = ({ at, cycle, ...box }) => {
  const peak = at / cycle;
  return (
    <rect {...box} rx="6" className="fill-none stroke-ink" strokeWidth="2.5" opacity="0">
      <animate
        attributeName="opacity"
        values="0;0;1;0;0"
        keyTimes={`0;${peak - 0.004};${peak + 0.008};${peak + 0.06};1`}
        dur={`${cycle}s`}
        repeatCount="indefinite"
      />
    </rect>
  );
};

Glow.propTypes = { at: PropTypes.number.isRequired, cycle: PropTypes.number.isRequired };

const Drawing = ({ architecture, layout, className }) => {
  const reduced = useReducedMotion();
  const svg = useRef(null);

  // The moving dots rest while nobody can see them, so the rest of the page stays quick.
  useEffect(() => {
    const drawing = svg.current;
    drawing.pauseAnimations();
    const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? drawing.unpauseAnimations() : drawing.pauseAnimations()));
    watcher.observe(drawing);
    return () => watcher.disconnect();
  }, []);

  const arrow = `arrow${useId().replace(/:/g, "")}`;
  const { label, parts, panels, cycle, steps } = architecture;
  const { width, height, tile, font, headings, at, paths, chips, notes } = layout;

  const tileBox = ([x, y]) => ({ x: x - tile / 2, y: y - tile / 2, width: tile, height: tile });
  const boxOf = (id) => layout.panels[id] ?? tileBox(at[id]);

  return (
    <svg ref={svg} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} fontSize={font} className={`w-full font-medium ${className}`}>
      <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M1 1 L7 4 L1 7" className="fill-none stroke-subtle" strokeWidth="1.25" />
      </marker>

      <g className="fill-none stroke-subtle" strokeWidth="1.25">
        {steps.filter((step) => !step.again).map(({ id, dashed }) => (
          <path key={id} d={paths[id]} strokeDasharray={dashed ? "5 5" : undefined} markerEnd={`url(#${arrow})`} />
        ))}
      </g>
      {!reduced && steps.map(({ id, start, seconds }) => (
        <FlowDot key={start + id} path={paths[id]} start={start} seconds={seconds} cycle={cycle} />
      ))}

      {headings.map(({ text, x, y, anchor }) => (
        <text key={text} x={x} y={y} textAnchor={anchor} dominantBaseline="central" className="fill-subtle">{text}</text>
      ))}

      {Object.entries(parts).map(([id, { icon: Icon, text, strong }]) => {
        const [x, y] = at[id];
        const iconSize = tile / 2;
        return (
          <g key={id}>
            <rect {...tileBox(at[id])} rx="6" className={strong ? "fill-ink" : "fill-page stroke-subtle"} strokeWidth="1.25" />
            <Icon x={x - iconSize / 2} y={y - iconSize / 2} size={iconSize} stroke={1.5} className={strong ? "text-page" : "text-ink"} />
            {text.map((line, i) => (
              <text key={line} x={x} y={y + tile / 2 + font * (1.15 + i * 1.2)} {...centred} className="fill-ink">{line}</text>
            ))}
          </g>
        );
      })}

      {Object.entries(panels).map(([id, { title, items }]) => {
        const box = layout.panels[id];
        const lineY = (n) => box.y + (box.height * (n + 0.72)) / (items.length + 1.4);
        return (
          <g key={id}>
            <rect {...box} rx="6" className="fill-page stroke-subtle" strokeWidth="1.25" />
            <text x={box.x + font} y={lineY(0)} dominantBaseline="central" className="fill-ink font-semibold">{title}</text>
            {items.map((item, i) => (
              <text key={item} x={box.x + font} y={lineY(i + 1)} dominantBaseline="central" fontSize={font * 0.92} className="fill-muted font-normal">{item}</text>
            ))}
          </g>
        );
      })}

      {chips.map(({ text, x, y, width: chipWidth, bare }) => (
        <g key={text}>
          {!bare && <rect x={x - chipWidth / 2} y={y - font * 0.95} width={chipWidth} height={font * 1.9} rx="4" className="fill-surface stroke-subtle" strokeWidth="1.25" />}
          <text x={x} y={y} {...centred} fontSize={font * 0.92} className="fill-muted">{text}</text>
        </g>
      ))}
      {notes.map(({ text, x, y }) => (
        <text key={text} x={x} y={y} {...centred} fontSize={font * 0.92} className="fill-subtle font-normal">{text}</text>
      ))}

      {!reduced && steps.map(({ id, start, seconds }) => (
        <Glow key={start + id} {...boxOf(id.split("-")[1])} at={start + seconds} cycle={cycle} />
      ))}
    </svg>
  );
};

const shape = PropTypes.object;
Drawing.propTypes = { architecture: shape.isRequired, layout: shape.isRequired, className: PropTypes.string };

// The full architecture of a system, with one dot making the journey through it.
const ArchitectureGraphic = ({ architecture }) => (
  <>
    <Drawing architecture={architecture} layout={architecture.wide} className="hidden md:block" />
    <Drawing architecture={architecture} layout={architecture.tall} className="mx-auto max-w-md md:hidden" />
  </>
);

ArchitectureGraphic.propTypes = { architecture: shape.isRequired };

export default ArchitectureGraphic;
