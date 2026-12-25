import { IconArrowUpRight } from "@tabler/icons-react";

const move = "absolute inset-0 h-full w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]";

// On hover the arrow flies out of the top right corner while a second one follows it in.
// Put it inside a link or button that has the class "group/link".
const MovingArrow = ({ className = "h-4 w-4" }) => (
  <span aria-hidden="true" className={`relative inline-block flex-shrink-0 overflow-hidden ${className}`}>
    <IconArrowUpRight stroke={1.5} className={`${move} motion-safe:group-hover/link:-translate-y-full motion-safe:group-hover/link:translate-x-full`} />
    <IconArrowUpRight stroke={1.5} className={`${move} -translate-x-full translate-y-full motion-safe:group-hover/link:translate-x-0 motion-safe:group-hover/link:translate-y-0`} />
  </span>
);

export default MovingArrow;
