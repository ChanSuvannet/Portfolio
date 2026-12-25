// Shared timing, so every movement on the site feels like the same hand.
export const EASE = [0.22, 1, 0.36, 1];

export const viewport = { once: true, margin: "0px 0px -10% 0px" };

export const rise = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const stagger = (each = 0.07, delay = 0) => ({
  hidden: {},
  shown: { transition: { staggerChildren: each, delayChildren: delay } },
});
