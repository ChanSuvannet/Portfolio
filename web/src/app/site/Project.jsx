import { AnimatePresence, motion } from "framer-motion";
import { forwardRef, useState } from "react";
import ArchitectureGraphic from "../../components/ArchitectureGraphic";
import BeamReveal from "../../components/BeamReveal";
import MovingArrow from "../../components/MovingArrow";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";
import { projectsData, projectsIn } from "../../data/projects";
import { EASE, rise, viewport } from "../../utils/motion";

const FILTERS = [
  { label: "All Projects", projects: projectsData, first: 3 },
  { label: "AI",           projects: projectsIn("AI") },
  { label: "Applications", projects: projectsIn("Application") },
  { label: "Open Source",  projects: projectsIn("Open Source") },
];

const ProjectLink = ({ href, label, title }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1">
    {label}<span className="sr-only">: {title}</span>
    <MovingArrow />
  </a>
);

const ProjectItem = forwardRef(function ProjectItem({ project }, ref) {
  const { title, image, architecture, link, githubLink } = project;
  return (
    <motion.li
      ref={ref}
      layout="position"
      variants={rise}
      initial="hidden"
      whileInView="shown"
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      viewport={viewport}
      transition={{ layout: { duration: 0.6, ease: EASE } }}
      className={`group ${architecture ? "sm:col-span-2" : ""}`}
    >
      <BeamReveal>
        <div className="overflow-hidden rounded border border-line bg-surface">
          {architecture && <ArchitectureGraphic architecture={architecture} />}
          {image && (
            <a {...(link && { href: link, target: "_blank", rel: "noopener noreferrer" })} tabIndex={-1} aria-hidden="true" className="block">
              <img
                src={image}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
              />
            </a>
          )}
        </div>
      </BeamReveal>

      <div className="mt-5 max-w-3xl">
        <p className="text-sm text-subtle">{project.category} · {project.status}</p>
        <h3 className={`mt-1.5 font-semibold leading-snug tracking-tight ${architecture ? "text-2xl" : "text-lg"}`}>{title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 text-sm text-subtle">{project.technologies.map((t) => t.trim()).join(" · ")}</p>
        {link && (
          <p className="mt-4 flex gap-6 text-sm font-medium">
            <ProjectLink href={link} label="View project" title={title} />
            {githubLink && <ProjectLink href={githubLink} label="GitHub" title={title} />}
          </p>
        )}
      </div>
    </motion.li>
  );
});

const Project = () => {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? filter.projects : filter.projects.slice(0, filter.first);

  return (
    <Section id="projects" title="Projects">
      <Reveal className="mb-8 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={f === filter}
            onClick={() => { setFilter(f); setShowAll(false); }}
            className={`relative py-2 transition-colors ${f === filter ? "text-ink" : "text-subtle hover:text-ink"}`}
          >
            {f.label} <span className="tabular-nums text-subtle">{f.projects.length}</span>
            {f === filter && (
              <motion.span
                layoutId="project-filter"
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute inset-x-0 bottom-0 h-px bg-ink"
              />
            )}
          </button>
        ))}
      </Reveal>

      <ul className="relative grid grid-flow-row-dense gap-x-8 gap-y-14 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => <ProjectItem key={project.id} project={project} />)}
        </AnimatePresence>
      </ul>

      {visible.length < filter.projects.length && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="mt-14 rounded border border-line px-6 py-3 text-sm font-medium transition hover:border-ink active:scale-[0.97]"
        >
          Show all {filter.projects.length} projects
        </button>
      )}
    </Section>
  );
};

export default Project;
