import Entry from "../../components/Entry";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";

const SCHOOLS = [
  {
    degree: "B.Eng Information and Communication Engineering",
    school: "Institute of Technology of Cambodia, Phnom Penh",
    period: "September 2021 – July 2026",
  },
  {
    degree: "High School Diploma",
    school: "Hunsen Kampong Rou High School, Svay Rieng",
    period: "2015 – 2021",
  },
  {
    degree: "Primary School",
    school: "Prey Chchamna Primary School, Svay Rieng",
    period: "2009 – 2015",
  },
];

const PLATFORMS = ["Udemy", "Coursera", "Codecademy", "freeCodeCamp", "Saylor", "Cisco"];

const Education = () => (
  <Section id="education" title="Education">
    <ul>
      {SCHOOLS.map(({ degree, school, period }) => (
        <Entry key={degree} title={degree} meta={school} date={period} />
      ))}
    </ul>
    <Reveal className="mt-8 border-t border-line pt-8">
      <h3 className="font-semibold">Continuous Learning</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">
        I actively pursue self-learning through online courses, hands-on projects,
        and open-source contributions to stay current with evolving industry practices
        and emerging technologies.
      </p>
      <p className="mt-4 text-sm text-subtle">{PLATFORMS.join(" · ")}</p>
    </Reveal>
  </Section>
);

export default Education;
