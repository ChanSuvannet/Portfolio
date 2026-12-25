import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { EASE } from "../utils/motion";

// The sky behind the home section: stars, a moon and shooting stars in dark mode, a few birds in light mode.
// Movement is plain CSS (see "Hero sky" in App.css) and holds still for people who prefer less motion.

// The same "random" numbers on every visit, so the sky never jumps.
const random = (i, n) => Math.abs(Math.sin(i * 12.9898 + n) * 43758.5453) % 1;

const STARS = Array.from({ length: 84 }, (_, i) => {
  const kind = random(i, 3);
  return {
    left: `${(random(i, 1) * 100).toFixed(1)}%`,
    top: `${(random(i, 2) ** 1.3 * 92).toFixed(1)}%`, // thinner towards the bottom
    size: kind > 0.75 ? 2.5 : 1.5,
    sparkle: kind > 0.94,
    timing: { animationDuration: `${(2.5 + random(i, 4) * 4).toFixed(2)}s`, animationDelay: `-${(random(i, 5) * 6).toFixed(2)}s` },
  };
});

const SHOOTING_STARS = [
  { left: "14%", top: "7%", animationDelay: "4s" },
  { left: "52%", top: "4%", animationDelay: "13s" },
];

const BIRDS = [
  { left: 0, top: 0, width: 22, flap: 0 },
  { left: -30, top: 14, width: 18, flap: 0.15 },
  { left: -26, top: -12, width: 17, flap: 0.3 },
  { left: -58, top: 24, width: 15, flap: 0.1 },
  { left: -62, top: 4, width: 14, flap: 0.25 },
];

const Star = ({ star: { left, top, size, sparkle, timing }, className }) =>
  sparkle ? (
    <svg viewBox="0 0 24 24" className={`sky-star absolute h-3.5 w-3.5 fill-ink ${className}`} style={{ left, top, ...timing }}>
      <path d="M12 0c.7 6.8 4.6 10.9 12 12-7.4 1.1-11.3 5.2-12 12-.7-6.8-4.6-10.9-12-12 7.4-1.1 11.3-5.2 12-12z" />
    </svg>
  ) : (
    <span
      className={`sky-star absolute rounded-full bg-ink ${size > 2 ? "shadow-[0_0_6px_1px_rgb(255_255_255/0.45)]" : ""} ${className}`}
      style={{ left, top, width: size, height: size, ...timing }}
    />
  );

Star.propTypes = { star: PropTypes.object.isRequired, className: PropTypes.string.isRequired };

const HeroSky = () => (
  <div aria-hidden="true" className="sky pointer-events-none absolute inset-0 -z-10 overflow-hidden print:hidden">
    <div className="absolute inset-0 hidden dark:block">
      <div className="sky-night absolute inset-0">
        {/* Phones get about half of the stars. */}
        {STARS.map((star, i) => <Star key={i} star={star} className={i % 2 ? "hidden md:block" : ""} />)}
      </div>
      {SHOOTING_STARS.map((style) => (
        <span key={style.left} className="sky-shooting absolute h-px w-[120px] origin-left bg-gradient-to-r from-ink to-transparent" style={style} />
      ))}
      <motion.span
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        className="sky-moon absolute right-[7%] top-6 text-[44px] md:left-[45%] md:right-auto md:top-12 md:text-[64px]"
      />
    </div>

    <div className="sky-birds absolute left-0 top-[9%] text-ink dark:hidden">
      {BIRDS.map(({ flap, ...place }) => (
        <svg key={flap} viewBox="0 0 24 10" className="absolute overflow-visible" style={place}>
          <path
            d="M0 2 Q6 -1 12 6 Q18 -1 24 2"
            className="sky-wing fill-none stroke-current"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ animationDelay: `${flap}s` }}
          />
        </svg>
      ))}
    </div>
  </div>
);

export default HeroSky;
