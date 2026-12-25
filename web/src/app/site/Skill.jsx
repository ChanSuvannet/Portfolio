import { motion } from "framer-motion";
import Section from "../../components/Section";
import { rise, stagger, viewport } from "../../utils/motion";

const SKILLS = [
  { title: "AI",                     items: ["LLM integration", "RAG", "Vector search", "Gemini API", "Llama 3.3", "Groq API", "Prompt design", "Structured JSON output"] },
  { title: "Programming Languages",  items: ["TypeScript", "Python", "Java", "Go", "PHP", "Dart", "C#"] },
  { title: "Frameworks & Libraries", items: ["NestJS", "FastAPI", "Laravel", "Spring Boot", "Gin", "Angular", "Vue.js", "React", "Next.js", "Nuxt.js", "Flutter"] },
  { title: "Databases",              items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Tools & Platforms",      items: ["Git", "Docker", "Jenkins", "GitHub Actions", "Cloudflare", "DigitalOcean", "Postman", "Figma"] },
];

const Skill = () => (
  <Section id="skills" title="Skills">
    <dl>
      {SKILLS.map(({ title, items }) => (
        <motion.div
          key={title}
          variants={stagger(0.04)}
          initial="hidden"
          whileInView="shown"
          viewport={viewport}
          className="grid gap-2 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-8"
        >
          <motion.dt variants={rise} className="font-semibold">{title}</motion.dt>
          <dd className="leading-relaxed text-muted">
            {items.map((item, i) => (
              <motion.span key={item} variants={rise} className="inline-block whitespace-pre">
                {item}{i < items.length - 1 && " · "}
              </motion.span>
            ))}
          </dd>
        </motion.div>
      ))}
    </dl>
  </Section>
);

export default Skill;
