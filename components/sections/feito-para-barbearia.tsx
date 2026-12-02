import type { BarberFeatureGroup, BarberFeaturesContent } from "@/lib/content/types";

import { Section } from "@/components/ui/section";
import { Kicker } from "@/components/ui/kicker";
import { ScreenCrop } from "@/components/ui/device-frame";
import { ComingSoon } from "@/components/landing/feature-mention";
import { Reveal } from "@/components/motion/reveal";

// #feito-para-barbearia (change xiax-lp-v9-barbershop-film): the shop's price board. Each line has
// the name, a dotted leader and, where the price would be, what the shop gets; the plan that brings
// the lines, with its state, heads each group. Beside the board, cuts of the running app for the lines a photo explains
// better: the commission, the chair rental and the split ticket.

const SCREEN_SIZES = "(min-width: 1024px) 400px, 86vw";

/** Where each cut stands from lg: stepped, so they read as slips pinned on the wall. */
const SLIP_OFFSET = ["lg:mr-14", "lg:ml-14", "lg:mr-6"] as const;

function BoardGroup({ group }: { group: BarberFeatureGroup }) {
  return (
    <div className="px-5 py-7 sm:px-9 sm:py-9">
      <h3 className="flex items-center gap-3 font-display text-title type-display text-accent">
        {group.plan}
        {group.comingSoon ? <ComingSoon /> : null}
      </h3>
      <Reveal group>
        <ul className="mt-2">
          {group.items.map((item) => (
            <li key={item.name} className="reveal-item border-b border-line py-4 last:border-b-0 last:pb-0">
              <div className="flex items-baseline gap-3">
                <h4 className="font-display text-[1.25rem] type-display leading-tight text-ink sm:text-[1.625rem]">{item.name}</h4>
                <span aria-hidden="true" className="mb-1 min-w-3 flex-1 self-end border-b-2 border-dotted border-line-strong/70" />
                <span className="shrink-0 text-body font-semibold text-accent">{item.value}</span>
              </div>
              <p className="mt-1.5 max-w-[54ch] text-body text-ink-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

export function FeitoParaBarbearia({ content }: { content: BarberFeaturesContent }) {
  return (
    <Section id="feito-para-barbearia">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Kicker className="mb-3">{content.kicker}</Kicker>
            <h2 className="max-w-prose font-display text-display-lg type-display text-ink">{content.title}</h2>
            <p className="mt-4 max-w-prose text-body-lg text-ink-muted">{content.body}</p>
          </Reveal>
          <Reveal group className="mt-10 hidden flex-col gap-5 lg:flex">
            {content.screens.map((screen, i) => (
              <div key={screen.src} className={`reveal-item ${SLIP_OFFSET[i % SLIP_OFFSET.length]}`}>
                <ScreenCrop screen={screen} sizes={SCREEN_SIZES} />
              </div>
            ))}
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-window border-2 border-accent/70 bg-surface shadow-e4 [outline-offset:-9px] [outline:1px_solid_rgb(var(--accent)/0.28)]">
            <div className="divide-y divide-accent/40">
              {content.groups.map((group) => (
                <BoardGroup key={group.plan} group={group} />
              ))}
            </div>
          </div>
          <Reveal group className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
            {content.screens.slice(1).map((screen) => (
              <div key={screen.src} className="reveal-item">
                <ScreenCrop screen={screen} sizes={SCREEN_SIZES} />
              </div>
            ))}
          </Reveal>
          <p className="mt-6 max-w-prose text-body text-ink-muted">{content.note}</p>
        </div>
      </div>
    </Section>
  );
}
