import { motion } from "framer-motion";
import { rise, viewport } from "../utils/motion";

// Fades and lifts its content in, once, when it scrolls into view.
const Reveal = ({ children, ...props }) => (
  <motion.div variants={rise} initial="hidden" whileInView="shown" viewport={viewport} {...props}>
    {children}
  </motion.div>
);

export default Reveal;
