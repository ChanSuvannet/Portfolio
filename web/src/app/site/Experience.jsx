import Entry from "../../components/Entry";
import MovingArrow from "../../components/MovingArrow";
import Section from "../../components/Section";
import { experienceData } from "../../data/experience";

const Experience = () => (
  <Section
    id="experience"
    title="Experience"
    intro="Hands-on development across government systems and enterprise software."
  >
    <ul>
      {experienceData.map((job) => (
        <Entry
          key={job.id}
          title={job.position}
          logo={job.logo}
          date={job.duration}
          meta={
            <a href={job.website} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1 transition-colors hover:text-ink">
              {job.company}<MovingArrow />
            </a>
          }
        >
          <ul className="mt-6 max-w-3xl list-disc space-y-2.5 pl-5 leading-relaxed text-muted marker:text-subtle">
            {job.achievements.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Entry>
      ))}
    </ul>
  </Section>
);

export default Experience;
