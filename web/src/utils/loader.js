import { photo } from "../data/profile";
import { EASE } from "./motion";

// The loading page itself is in index.html, so it shows before this code arrives.
// It gives us window.loader: { box, still, gathered, leave }.
const LONGEST_WAIT = 3000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A missing photo or font must not hold the page back.
const photoReady = () => {
  const image = new Image();
  Object.assign(image, { sizes: photo.sizes, srcset: photo.srcSet, src: photo.src });
  return image.decode().catch(() => {});
};

const fontsReady = async () => {
  const link = document.getElementById("fonts");
  if (link.media !== "all") await new Promise((resolve) => { link.addEventListener("load", resolve); link.addEventListener("error", resolve); });
  await Promise.all([400, 500, 600].map((weight) => document.fonts.load(`${weight} 1em Inter`))).catch(() => {});
};

// Waits until the letters are drawn and the first screen can appear complete.
export const pageReady = () =>
  Promise.race([Promise.all([window.loader.gathered, photoReady(), fontsReady()]), wait(LONGEST_WAIT)]);

// Lifts the page away along the slanted edge used by the images (see BeamReveal.jsx),
// while the stars fly to their places in the home sky (see HeroSky.jsx).
export const liftLoader = async () => {
  // The page has appeared once React has replaced the summary in index.html.
  while (document.getElementById("summary")) await new Promise(requestAnimationFrame);
  const { box, still, leave } = window.loader;
  if (!still) {
    const edge = (y) => `polygon(0% -40%, 100% -40%, 100% ${y - 30}%, 0% ${y}%)`;
    box.firstElementChild.animate({ clipPath: [edge(130), edge(0)] }, { duration: 1100, easing: `cubic-bezier(${EASE})`, fill: "forwards" });
    // Stars that end up behind the photo or the introduction fade on the way there.
    const photoBox = document.querySelector("#home img")?.getBoundingClientRect();
    const textBox = document.getElementById("home-heading")?.parentElement.getBoundingClientRect();
    const within = (box, x, y) => box && x > box.left && x < box.right && y > box.top && y < box.bottom;
    const places = [...document.querySelectorAll(".sky-star")]
      .map((star) => star.getBoundingClientRect())
      .filter((star) => star.width && star.bottom > 0 && star.top < innerHeight)
      .map((star) => ({ x: star.x + star.width / 2, y: star.y + star.height / 2 }))
      .map(({ x, y }) => ({ x, y, shown: within(photoBox, x, y) ? 0 : within(textBox, x, y) ? 0.15 : 0.7 }));
    await leave(places);
  }
  document.documentElement.classList.remove("loading");
  await box.animate({ opacity: [1, 0] }, { duration: 400, fill: "forwards" }).finished;
  box.remove();
};
