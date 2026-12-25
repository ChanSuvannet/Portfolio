import { IconArrowLeft, IconArrowRight, IconX } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE } from "../utils/motion";

const buttonClass =
  "flex h-11 w-11 items-center justify-center rounded text-white/80 transition-colors hover:text-white focus-visible:outline-white";

// Photos slide in from the side you are moving towards.
const slide = {
  enter: (direction) => ({ opacity: 0, x: direction * 60, scale: direction ? 1 : 0.95 }),
  centre: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
  leave: (direction) => ({ opacity: 0, x: direction * -60, transition: { duration: 0.18 } }),
};

const Lightbox = ({ images, title, startIndex = 0, onClose }) => {
  const ref = useRef(null);
  const [[index, direction], setPosition] = useState([startIndex, 0]);
  const many = images.length > 1;
  const step = (by) => setPosition(([i]) => [(i + by + images.length) % images.length, by]);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  const onKeyDown = (e) => {
    if (!many) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  const closeOnBackdrop = (e) => { if (e.target === e.currentTarget) onClose(); };

  return (
    <motion.dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={onKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="m-0 h-full max-h-none w-full max-w-none flex-col overflow-hidden bg-black/90 p-4 text-white backdrop:bg-transparent open:flex sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-white/80">{title}</p>
        <button type="button" onClick={onClose} aria-label="Close" className={buttonClass}>
          <IconX className="h-5 w-5" stroke={1.5} />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center py-4" onClick={closeOnBackdrop}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.img
            key={index}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="centre"
            exit="leave"
            src={images[index]}
            alt={many ? `${title}, photo ${index + 1} of ${images.length}` : title}
            className="max-h-full max-w-full object-contain"
          />
        </AnimatePresence>
      </div>
      {many && (
        <div className="flex items-center justify-center gap-4">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={buttonClass}>
            <IconArrowLeft className="h-5 w-5" stroke={1.5} />
          </button>
          <span className="text-sm tabular-nums text-white/80">{index + 1} / {images.length}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={buttonClass}>
            <IconArrowRight className="h-5 w-5" stroke={1.5} />
          </button>
        </div>
      )}
    </motion.dialog>
  );
};

export default Lightbox;
