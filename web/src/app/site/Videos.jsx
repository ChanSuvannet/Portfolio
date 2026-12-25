import { IconBrandYoutube, IconPlayerPlayFilled } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import BeamReveal from "../../components/BeamReveal";
import MovingArrow from "../../components/MovingArrow";
import Reveal from "../../components/Reveal";
import Section from "../../components/Section";
import { YOUTUBE_URL } from "../../data/profile";
import { coverOf, videos } from "../../data/videos";
import { rise, stagger, viewport } from "../../utils/motion";

const picture = "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none";

const Videos = () => {
  const [video, setVideo] = useState(videos[0]);
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);

  const play = (next) => {
    setVideo(next);
    setPlaying(true);
    player.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <Section id="videos" title="Videos" intro="On my YouTube channel, Tech Studio, I explain AI and technology in a simple and fun way.">
      <motion.div ref={player} initial="hidden" whileInView="shown" viewport={viewport} className="scroll-mt-24">
        <BeamReveal>
          <div className="aspect-video overflow-hidden rounded border border-line bg-surface">
            {/* YouTube only loads after the visitor presses play. */}
            {playing ? (
              <iframe
                key={video.id}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
              />
            ) : (
              <button type="button" onClick={() => play(video)} aria-label={`Play video: ${video.title}`} className="group relative block h-full w-full">
                <img src={coverOf(video.id)} alt="" loading="lazy" width="1280" height="720" className={picture} />
                {/* In the corner, so it never covers the words on the cover */}
                <span className="absolute bottom-3 right-3 grid h-14 w-14 place-items-center rounded-full bg-page text-ink shadow-lg transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transform-none sm:bottom-5 sm:right-5 sm:h-20 sm:w-20">
                  <IconPlayerPlayFilled className="h-6 w-6 translate-x-0.5 sm:h-8 sm:w-8" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
        </BeamReveal>
      </motion.div>

      <Reveal className="mt-5 max-w-3xl">
        <p className="text-sm text-subtle">{playing ? "Now playing" : "Featured"} · {video.length}</p>
        <h3 className="mt-1.5 text-2xl font-semibold leading-snug tracking-tight">{video.title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{video.text}</p>
      </Reveal>

      <motion.ul variants={stagger(0.09)} initial="hidden" whileInView="shown" viewport={viewport} className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-3">
        {videos.filter((v) => v !== video).map((v) => (
          <motion.li key={v.id} variants={rise}>
            <button type="button" onClick={() => play(v)} aria-label={`Play video: ${v.title}`} className="group grid w-full grid-cols-[9rem_1fr] items-center gap-4 text-left sm:block">
              <span className="relative block aspect-video overflow-hidden rounded border border-line bg-surface">
                <img src={coverOf(v.id)} alt="" loading="lazy" width="1280" height="720" className={picture} />
                <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded bg-page px-1.5 py-0.5 text-xs font-medium text-ink">
                  <IconPlayerPlayFilled className="h-2.5 w-2.5 transition-transform duration-500 ease-out group-hover:scale-125 motion-reduce:transform-none" aria-hidden="true" />
                  {v.length}
                </span>
              </span>
              <span className="block text-sm font-medium leading-snug sm:mt-3">{v.title}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <Reveal className="mt-10">
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-2 font-medium">
          <IconBrandYoutube className="icon-lift h-6 w-6" stroke={1.5} aria-hidden="true" />
          Visit my channel
          <MovingArrow />
        </a>
      </Reveal>
    </Section>
  );
};

export default Videos;
