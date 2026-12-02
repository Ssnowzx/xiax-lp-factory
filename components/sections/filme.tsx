"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { FilmContent, PageId } from "@/lib/content/types";

import { Kicker } from "@/components/ui/kicker";
import { Reveal } from "@/components/motion/reveal";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/ui/cn";

// #filme — job: PROVA (change xiax-lp-v8-salon-film). A dark room that continues the hero, with the
// film standing half on it and half on the light page (design D4). Played only when asked:
// until then the section is the poster (next/image, lazy) and one button, so no byte of video is
// downloaded by who scrolls past. The <video> mounts on the click, starts by itself inside that
// gesture (so the browser lets it have sound) and takes the keyboard focus the button had. The
// written description is in the HTML for who cannot watch it and for search engines.
// v9 (xiax-lp-v9-barbershop-film): the content names the skin, and may bring an upright version that
// replaces cover and video below 768 px, so on a phone the film fills the screen it is held in.

const DESCRIPTION_ID = "filme-descricao";

/** Below this the upright version plays (same break as the Tailwind `md`). */
const PHONE_QUERY = "(max-width: 767px)";

/** What changes between the two covers: the wall the label sits on and the page the film stands on. */
const SKINS = {
  rose: {
    ledge: "porcelain",
    stage: "bg-[#251519] sm:shadow-[0_32px_56px_-28px_rgb(37_21_25/0.55)]",
    frame: "border-[#C9A27E]/70 rounded-[40px]",
    button: "text-[#251519] focus-visible:outline-[#251519]",
    disc: "bg-[#251519] text-[#EDBDC0] ring-[#251519]/10",
  },
  tile: {
    ledge: "tile",
    stage: "bg-[#0C2019] sm:shadow-[0_32px_56px_-28px_rgb(4_12_9/0.7)]",
    frame: "border-[#E0B25E]/60 rounded-[26px]",
    button: "text-[#17130F] focus-visible:outline-[#17130F]",
    disc: "bg-[#9E1B14] text-[#FFF7F0] ring-[#9E1B14]/15",
  },
} as const;

interface FilmeProps {
  content: FilmContent;
  page: PageId;
}

function PlayGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-6 fill-current lg:ml-1 lg:size-9">
      <path d="M7 4.6v14.8a1 1 0 0 0 1.53.85l11.6-7.4a1 1 0 0 0 0-1.7L8.53 3.75A1 1 0 0 0 7 4.6Z" />
    </svg>
  );
}

interface PosterProps {
  content: FilmContent;
  onPlay: () => void;
}

/** The cover pictures: the wide one, and the upright one a phone sees instead when there is one. */
function CoverPictures({ content }: { content: FilmContent }) {
  const { poster, portrait } = content;
  return (
    <>
      <Image
        src={poster.src}
        alt={poster.alt}
        fill
        sizes="(min-width: 1264px) 1200px, 100vw"
        className={cn("object-cover", portrait && "max-md:hidden")}
      />
      {portrait ? (
        <Image src={portrait.poster.src} alt={portrait.poster.alt} fill sizes="100vw" className="object-cover md:hidden" />
      ) : null}
    </>
  );
}

/** The cover: the picture, and one button over all of it. The label sits on the bare wall. */
function Poster({ content, onPlay }: PosterProps) {
  const skin = SKINS[content.skin];
  const label = content.portrait ? "max-md:top-[13%] max-md:translate-y-0" : "";
  return (
    <>
      <CoverPictures content={content} />
      <button
        type="button"
        onClick={onPlay}
        aria-describedby={DESCRIPTION_ID}
        className={cn(
          "group absolute inset-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-8",
          skin.button,
        )}
      >
        <span
          className={cn(
            "absolute left-[5%] top-1/2 flex -translate-y-1/2 flex-col items-start gap-3 text-left sm:left-[7%] sm:gap-4 lg:gap-6",
            label,
          )}
        >
          <span
            className={cn(
              "flex size-[52px] items-center justify-center rounded-full shadow-e3 ring-[6px] transition-transform duration-micro ease-standard group-hover:scale-105 group-active:scale-95 motion-reduce:transition-none sm:size-16 sm:ring-[8px] lg:size-24 lg:ring-[12px]",
              skin.disc,
            )}
          >
            <PlayGlyph />
          </span>
          <span>
            <span className="block text-body font-semibold leading-tight sm:font-display sm:text-[1.5rem] sm:font-medium lg:text-[2.5rem]">Assistir ao filme</span>
            <span className="mt-1 hidden text-body leading-tight sm:block">{content.duration}, com música</span>
          </span>
        </span>
      </button>
    </>
  );
}

interface PlayerProps {
  content: FilmContent;
}

function Player({ content }: PlayerProps) {
  const video = useRef<HTMLVideoElement>(null);
  const { portrait } = content;

  useEffect(() => {
    video.current?.focus({ preventScroll: true });
  }, []);

  return (
    <video
      ref={video}
      className="absolute inset-0 size-full"
      controls
      autoPlay
      playsInline
      poster={portrait && window.matchMedia(PHONE_QUERY).matches ? portrait.poster.src : content.poster.src}
      aria-describedby={DESCRIPTION_ID}
      tabIndex={-1}
    >
      <source src={portrait?.video ?? content.video.mobile} type="video/mp4" media={PHONE_QUERY} />
      <source src={content.video.desktop} type="video/mp4" />
    </video>
  );
}

export function Filme({ content, page }: FilmeProps) {
  const [playing, setPlaying] = useState(false);
  const skin = SKINS[content.skin];

  const play = () => {
    track({ name: "film_play", page });
    setPlaying(true);
  };

  return (
    <section id="filme" className="relative pt-12 [--film-ledge:clamp(5rem,15vw,13rem)] lg:pt-16">
      <Reveal className="mx-auto mb-10 grid max-w-content gap-x-10 gap-y-4 px-gutter lg:mb-14 lg:grid-cols-12 lg:items-end xl:px-0">
        <div className="lg:col-span-7">
          <Kicker className="mb-3">{content.kicker}</Kicker>
          <h2 className="font-display text-display-lg type-display text-ink [text-wrap:balance]">{content.title}</h2>
        </div>
        <p className="max-w-prose text-body-lg text-ink-muted lg:col-span-5">{content.body}</p>
      </Reveal>
      <figure>
        <Reveal className="relative z-[1] mx-auto -mb-[var(--film-ledge)] max-w-content sm:px-gutter xl:px-0">
          <div className="relative">
            <span aria-hidden="true" className={cn("absolute -inset-3 hidden border sm:block", skin.frame)} />
            <div
              className={cn(
                "relative aspect-video overflow-hidden sm:rounded-window",
                content.portrait && "max-md:aspect-[9/16] max-md:max-h-[calc(100svh-var(--header-h))] max-md:w-full",
                skin.stage,
              )}
            >
              {playing ? <Player content={content} /> : <Poster content={content} onPlay={play} />}
            </div>
          </div>
        </Reveal>
        <figcaption data-theme={skin.ledge} className="film-ledge px-gutter pb-0 pt-[calc(var(--film-ledge)+1.25rem)] sm:pb-2 sm:pt-[calc(var(--film-ledge)+2.25rem)]">
          <p className="mx-auto max-w-content text-center text-body text-ink-muted [text-wrap:balance]">{content.note}</p>
          <p id={DESCRIPTION_ID} className="sr-only">
            {content.description}
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
