import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "../utils/motion";

// Uncovers an image along a slanted edge, at the angle of the light beam in the portrait.
// The parent decides when, by moving from "hidden" to "shown".
const edge = (y) => `polygon(0% ${y}%, 100% ${y - 30}%, 100% 130%, 0% 130%)`;

const variants = {
  hidden: { clipPath: edge(130) },
  shown: (delay = 0) => ({ clipPath: edge(0), transition: { duration: 1.3, ease: EASE, delay } }),
};

const BeamReveal = ({ delay, className, children }) => {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div custom={delay} variants={variants} className={className}>
      {children}
    </motion.div>
  );
};

export default BeamReveal;
