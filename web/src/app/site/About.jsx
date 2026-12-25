import { motion } from "framer-motion";
import Reveal from "../../components/Reveal";
import ScrollText from "../../components/ScrollText";
import Section from "../../components/Section";
import { rise, stagger, viewport } from "../../utils/motion";

const BIO =
  "Software engineer working across full-stack development, microservices and applied AI. " +
  "I build scalable web applications, design clean REST APIs, and use language models " +
  "to turn live data into clear, useful alerts. " +
  "I am also passionate about research, with a focus on explainable AI for land and cities in Cambodia.";

const STATS = [
  { value: "20K+", label: "Users Served" },
  { value: "10+", label: "Projects Completed" },
  { value: "3+", label: "Years Experience" },
  { value: "6", label: "Certifications" },
];

const FOCUS_ITEMS = [
  "Researching explainable AI for land valuation and urban planning",
  "Connecting language models to live data and real products",
  "Designing RESTful APIs and scalable backend services",
  "Building secure authentication and role-based access control",
  "Managing containerized deployments with Docker and CI/CD",
  "Writing maintainable, well-architected TypeScript code",
];

const About = () => (
  <Section id="about" title="About">
    <ScrollText text={BIO} className="max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed" />

    <motion.dl
      variants={stagger(0.09)}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4"
    >
      {STATS.map(({ value, label }) => (
        <motion.div key={label} variants={rise} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-sm text-subtle">{label}</dt>
          <dd className="text-3xl font-semibold tracking-tight">{value}</dd>
        </motion.div>
      ))}
    </motion.dl>

    <Reveal className="mt-12 grid gap-10 sm:grid-cols-2">
      <div>
        <h3 className="font-semibold">What I focus on</h3>
        <ul className="mt-4 space-y-3 text-muted">
          {FOCUS_ITEMS.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold">Languages</h3>
        <ul className="mt-4 space-y-3 text-muted">
          <li>Khmer (Native)</li>
          <li>English (Working Proficiency)</li>
          <li>French (Basic)</li>
        </ul>
      </div>
    </Reveal>
  </Section>
);

export default About;
