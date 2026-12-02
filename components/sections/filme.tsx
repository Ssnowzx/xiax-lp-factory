"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { FilmContent, PageId } from "@/lib/content/types";

import { Section } from "@/components/ui/section";
import { Kicker } from "@/components/ui/kicker";
import { Reveal } from "@/components/motion/reveal";
import { track } from "@/lib/analytics/track";

// #filme — job: PROVA (change xiax-lp-v8-salon-film). The product film, played only when asked:
// until then the section is the poster (next/image, lazy) and one button, so no byte of video is
// downloaded by who scrolls past. The <video> mounts on the click, starts by itself inside that
// gesture (so the browser lets it have sound) and takes the keyboard focus the button had. The
// written description is in the HTML for who cannot watch it and for search engines.

const DESCRIPTION_ID = "filme-descricao";

interface FilmeProps {
  content: FilmContent;
  page: PageId;
}

function PlayGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-6 fill-current sm:ml-1 sm:size-8">
      <path d="M7 4.6v14.8a1 1 0 0 0 1.53.85l11.6-7.4a1 1 0 0 0 0-1.7L8.53 3.75A1 1 0 0 0 7 4.6Z" />
    </svg>
  );
}

interface PosterProps {
  content: FilmContent;
  onPlay: () => void;
}

function Poster({ content, onPlay }: PosterProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-describedby={DESCRIPTION_ID}
      className="group absolute inset-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent"
    >
      <Image src={content.poster.src} alt={content.poster.alt} fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
      <span className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-full bg-[#251519] py-1.5 pl-1.5 pr-4 text-[#FBF1EC] shadow-e3 transition-transform duration-micro ease-standard group-hover:scale-[1.03] motion-reduce:transition-none sm:bottom-8 sm:left-8 sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-5">
        <span className="flex size-11 items-center justify-center rounded-full bg-[#EDBDC0] text-[#251519] sm:size-14">
          <PlayGlyph />
        </span>
        <span className="text-left">
          <span className="block text-body font-semibold leading-tight sm:text-body-lg">Assistir ao filme</span>
          <span className="hidden text-body leading-tight text-[#EDBDC0] sm:block">{content.duration}, com música</span>
        </span>
      </span>
    </button>
  );
}

export function Filme({ content, page }: FilmeProps) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) video.current?.focus({ preventScroll: true });
  }, [playing]);

  const play = () => {
    track({ name: "film_play", page });
    setPlaying(true);
  };

  return (
    <Section id="filme">
      <Reveal className="mx-auto mb-block max-w-prose text-center">
        <Kicker className="mb-3">{content.kicker}</Kicker>
        <h2 className="font-display text-display-lg type-display text-ink">{content.title}</h2>
        <p className="mt-4 text-body-lg text-ink-muted">{content.body}</p>
      </Reveal>
      <Reveal>
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-window bg-[#251519] shadow-e3">
            {playing ? (
              <video
                ref={video}
                className="absolute inset-0 size-full"
                controls
                autoPlay
                playsInline
                poster={content.poster.src}
                aria-describedby={DESCRIPTION_ID}
                tabIndex={-1}
              >
                <source src={content.video.mobile} type="video/mp4" media="(max-width: 767px)" />
                <source src={content.video.desktop} type="video/mp4" />
              </video>
            ) : (
              <Poster content={content} onPlay={play} />
            )}
          </div>
          <figcaption className="mt-4 text-center text-body text-ink-muted">
            {content.note}
            <span id={DESCRIPTION_ID} className="sr-only">
              {content.description}
            </span>
          </figcaption>
        </figure>
      </Reveal>
    </Section>
  );
}
