import Image, { getImageProps } from "next/image";

import type { HeroContent, PageId, PhotoHeroContent, SceneHeroContent } from "@/lib/content/types";

import { RichText } from "@/components/landing/rich-text";
import { Reveal } from "@/components/motion/reveal";
import { Kicker } from "@/components/ui/kicker";
import { ChkList, Chk } from "@/components/ui/chk";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { IconReminder } from "@/components/ui/icons";
import { PhoneFrame } from "@/components/ui/device-frame";
import { WhatsAppBubble } from "@/components/ui/whatsapp-bubble";
import { SCREENS_NOTE, WHATSAPP_CTA_NOTE } from "@/lib/content/shared";
import { cn } from "@/lib/ui/cn";

// #hero — job: PROMESSA. RSC: H1 (LCP), sub, checklist and CTA ship in the server HTML. The primary
// keyword lives in the kicker (Message Map V2). One copy column for both pages; the media is the
// page's own: the salon's arched photo beside the copy, the barbershop's scene behind it.
//
// Phone (owner, 2026-10-28: "o hero está muito mal posicionado"): the header sits in the flow, so
// the top pad is a short gap. The copy column dissolves into the grid (`contents`) and `order` puts
// promise and CTA first, the media right after (peeking on the first screen), then the checklist.
// DOM order — and so reading and focus order — stays the desktop one; the reorder is visual only.

interface HeroProps<C extends HeroContent> {
  content: C;
  page: PageId;
  greeting: string;
}

const GRID = "mx-auto grid max-w-content items-start md:grid-cols-12 md:gap-8";
const COPY_COLUMN = "contents md:col-span-6 md:block lg:col-span-5";

/** Kicker, H1, sub, checklist and CTA: the same on both pages. */
function HeroCopyBlock({ content, page, greeting }: HeroProps<HeroContent>) {
  return (
    <>
      <Kicker className="mb-4">{content.kicker}</Kicker>

      {/* WS3 · headline: the marked run is the hero's signature (the theme's highlight). */}
      <h1 className="text-balance font-display text-display-xl type-display text-ink">
        <RichText value={content.title} />
      </h1>

      {/* Subtítulo limpo, sem marcações rough (strike/crossed-off removidos a pedido
          do cliente — as riscas sobre a copy ficaram confusas). */}
      <p className="mt-6 max-w-prose text-body-lg text-ink-muted">{content.body}</p>

      <Reveal group className="order-2 md:order-none">
        <ChkList className="mt-8 md:mt-6">
          {content.checklist.map((item) => (
            <Chk
              key={item.text}
              className="reveal-item"
              icon={item.icon === "reminder" ? <IconReminder className="size-[1.2em]" /> : undefined}
            >
              {item.text}
            </Chk>
          ))}
        </ChkList>
      </Reveal>

      <div className="mt-6 md:mt-8">
        <WhatsAppCta page={page} placement="hero" message={greeting} className="w-full sm:w-auto" />
        <p className="mt-3 text-pretty text-body text-ink-subtle">{WHATSAPP_CTA_NOTE}</p>
        {content.filmLink ? (
          <a
            href="#filme"
            className="mt-4 inline-flex min-h-11 items-center gap-2.5 text-body font-semibold text-ink transition-colors duration-micro ease-standard hover:text-accent motion-reduce:transition-none"
          >
            <span aria-hidden="true" className="text-accent">▶</span>
            <span className="underline decoration-accent decoration-2 underline-offset-[6px]">{content.filmLink}</span>
          </a>
        ) : null}
      </div>
    </>
  );
}

export function Hero({ content, page, greeting }: HeroProps<HeroContent>) {
  if ("scene" in content) return <SceneHero content={content} page={page} greeting={greeting} />;
  return (
    <section
      id="hero"
      className="relative overflow-x-clip px-gutter pb-block pt-8 md:pt-[calc(var(--header-h)+clamp(2rem,6vh,4rem))]"
    >
      <div className={cn("relative z-[1]", GRID)}>
        <div className={COPY_COLUMN}>
          <HeroCopyBlock content={content} page={page} greeting={greeting} />
        </div>

        {/* Mídia col 6–12 — sangra até a borda direita do viewport (`-mr-gutter` come o
            padding lateral). Caixa reservada por aspect-ratio → CLS 0. */}
        <Reveal className="order-1 mt-8 md:order-none md:col-span-6 md:-mr-gutter md:mt-0 lg:col-span-7">
          <HeroPhotoMedia content={content} />
          <p className="mt-4 text-right fine-print font-mono text-label uppercase leading-normal tracking-label text-ink-subtle">
            {SCREENS_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * The barbershop hero (change xiax-lp-v9-barbershop-film): the film's set. From md the picture fills
 * the section behind the copy; below it, its own cut follows the button, edge to edge, melting into
 * the wall colour at the top. One `<picture>`, so a phone never downloads the desktop cut.
 */
function SceneHero({ content, page, greeting }: HeroProps<SceneHeroContent>) {
  return (
    <section
      id="hero"
      className="relative isolate overflow-clip px-gutter pb-block pt-8 md:min-h-[min(calc(100svh-var(--header-h)),54rem)] md:pb-16 md:pt-[clamp(2.5rem,9vh,6.5rem)]"
    >
      <div className={GRID}>
        <div className="contents md:col-span-6 md:block">
          <HeroCopyBlock content={content} page={page} greeting={greeting} />
        </div>
        <HeroSceneMedia content={content} />
      </div>
    </section>
  );
}

function HeroSceneMedia({ content }: { content: SceneHeroContent }) {
  const { desktop, mobile } = content.scene;
  const { props: wide } = getImageProps({ ...desktop, sizes: "100vw", quality: 82, priority: true });
  const { props: narrow } = getImageProps({ ...mobile, sizes: "100vw", quality: 82, priority: true });
  return (
    <Reveal className="order-1 -mx-gutter mt-6 md:absolute md:inset-0 md:-z-[1] md:order-none md:m-0">
      <div className="scene-hero relative aspect-[8/9] w-full overflow-hidden md:aspect-auto md:h-full">
        <div data-hero-media className="absolute inset-0 md:-bottom-[4%]">
          <picture>
            <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes={wide.sizes} width={wide.width} height={wide.height} />
            {/* eslint-disable-next-line @next/next/no-img-element -- art direction: getImageProps inside <picture> */}
            <img {...narrow} alt={content.scene.mobile.alt} className="absolute inset-0 size-full object-cover object-bottom md:object-[72%_100%]" />
          </picture>
        </div>
        <span aria-hidden="true" className="scene-hero__shade absolute inset-0" />
        <WhatsAppBubble
          message={content.message}
          size="sm"
          className="absolute inset-x-5 bottom-5 sm:left-auto sm:w-80 md:bottom-10 md:right-[4vw] lg:w-[21rem]"
        />
      </div>
      {/* Where the 3D scissors opens the page: over the chair. Measured by ScissorsStage; never painted. */}
      <span data-scissors-anchor aria-hidden="true" className="pointer-events-none absolute right-[46%] top-[9%] size-px" />
    </Reveal>
  );
}

/**
 * The salon hero (change xiax-lp-v7-salon-night): a stylist at work in the arch of a salon mirror,
 * the client's phone in front of it and the WhatsApp reminder she gets at its edge — the client
 * books and is reminded while nobody in the salon puts the brush down. The outline around the arch
 * repeats the arch frame of the app's Porcelana photos.
 */
function HeroPhotoMedia({ content }: { content: PhotoHeroContent }) {
  return (
    <div data-hero-media className="relative aspect-square w-full [contain:layout] md:aspect-[20/19]">
      <div data-depth-card className="absolute inset-0">
        <div data-depth-stage className="size-full">
          <div data-depth="1" className="absolute right-[3%] top-[3%] w-[64%] md:right-[4%] md:w-[62%]">
            <span aria-hidden="true" className="frame-arch-portrait absolute -inset-3 border border-accent/40" />
            <Image
              src={content.photo.src}
              width={content.photo.width}
              height={content.photo.height}
              alt={content.photo.alt}
              sizes="(min-width: 1024px) 520px, (min-width: 768px) 34vw, 64vw"
              priority
              quality={85}
              className="frame-arch-portrait relative block h-auto w-full shadow-e5"
            />
          </div>
          <div data-depth="3" className="absolute bottom-0 left-[6%] w-[33%] md:left-[4%] md:w-[30%]">
            <PhoneFrame
              screen={content.phoneScreen}
              sizes="(min-width: 1024px) 230px, (min-width: 768px) 15vw, 33vw"
              priority
            />
          </div>
          {/* On a phone the bubble would cover the stylist's hands; the same reminder opens step 3. */}
          <div data-depth="2" className="absolute left-0 top-[14%] hidden w-[56%] md:block lg:w-[46%]">
            <WhatsAppBubble message={content.message} size="sm" />
          </div>
        </div>
      </div>
      {/* Where the 3D tool opens the page: over the arch's crown. Measured by ScissorsStage. */}
      <span data-scissors-anchor aria-hidden="true" className="pointer-events-none absolute right-[30%] top-[-12px] size-px" />
    </div>
  );
}

