import { motion } from "framer-motion";
import { rise, viewport } from "../utils/motion";

// One row in a list: a job, a degree or a volunteer role.
const Entry = ({ title, meta, date, logo, children }) => (
  <motion.li
    variants={rise}
    initial="hidden"
    whileInView="shown"
    viewport={viewport}
    className="border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0"
  >
    <div className="flex items-start gap-4">
      {logo && (
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded border border-line bg-white p-1.5">
          <img src={logo} alt="" className="max-h-full max-w-full object-contain" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug">{title}</h3>
          <p className="mt-1 text-sm text-muted">{meta}</p>
        </div>
        <p className="flex-shrink-0 text-sm tabular-nums text-subtle">{date}</p>
      </div>
    </div>
    {children}
  </motion.li>
);

export default Entry;
