import { motion } from "framer-motion";
import MovingArrow from "../../components/MovingArrow";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";
import { contactLinks, externalProps } from "../../data/profile";
import { rise, stagger, viewport } from "../../utils/motion";

const Contact = () => (
  <Section id="contact" title="Contact">
    <Reveal className="max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
      Currently open to new opportunities. Feel free to reach out to discuss
      a role, project, or collaboration.
    </Reveal>
    <motion.ul
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      className="mt-10 grid gap-3 sm:grid-cols-2"
    >
      {contactLinks.map(({ label, value, href, icon: Icon }) => (
        <motion.li key={label} variants={rise} className="sm:last:odd:col-span-2">
          <a
            href={href}
            {...externalProps(href)}
            className="group/link flex items-center gap-5 rounded bg-surface p-5 transition-colors duration-300 hover:bg-ink hover:text-page"
          >
            <Icon className="icon-lift h-7 w-7 flex-shrink-0" stroke={1.25} aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-subtle transition-colors duration-300 group-hover/link:text-page/70">{label}</span>
              <span className="block break-words font-medium">{value}</span>
            </span>
            <MovingArrow className="h-5 w-5" />
          </a>
        </motion.li>
      ))}
    </motion.ul>
  </Section>
);

export default Contact;
