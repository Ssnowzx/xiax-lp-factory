import type { SalonFeaturesContent, SalonFeatureId } from "@/lib/content/types";

import { Section } from "@/components/ui/section";
import { Kicker } from "@/components/ui/kicker";
import { ComingSoon } from "@/components/landing/feature-mention";
import { Reveal } from "@/components/motion/reveal";
import { SALON_FEATURES } from "@/lib/content/salon-features";

// #feito-para-salao (salon page only · change xiax-lp-v5-salon · D4): one entry per salon feature,
// with the pain it solves and its state from the registry. A feature still being built shows the
// "Em breve" badge and never an app screen; the note under the list says which plan brings them
// and what the Essencial does today. `data-feature-status` is what qa/v5-coming-soon.mjs checks.
// v7 (xiax-lp-v7-salon-night): laid out as a salon's service menu — the name, a dotted leader and,
// where the price would be, the state — instead of ten identical cards. On a phone the state goes
// under the name and the leader is dropped, so a long name is not squeezed beside it.

/** Shown on a feature that already works in the app. */
const AVAILABLE_LABEL = "Já funciona no app";

function FeatureStatus({ id }: { id: SalonFeatureId }) {
  if (SALON_FEATURES[id].status === "coming") return <ComingSoon />;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-body font-semibold text-accent">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
      {AVAILABLE_LABEL}
    </span>
  );
}

function FeatureEntry({ id }: { id: SalonFeatureId }) {
  const feature = SALON_FEATURES[id];
  return (
    <li className="reveal-item border-b border-line py-5" data-feature={id} data-feature-status={feature.status}>
      <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-end sm:gap-3">
        <h3 className="font-display text-title type-display text-ink">{feature.title}</h3>
        <span aria-hidden="true" className="mb-[0.5em] hidden min-w-6 flex-1 border-b-2 border-dotted border-line-strong/60 sm:block" />
        <span className="shrink-0 pb-[0.15em]">
          <FeatureStatus id={id} />
        </span>
      </div>
      <p className="mt-2 max-w-[52ch] text-body text-ink-muted">{feature.pain}</p>
    </li>
  );
}

export function FeitoParaSalao({ content }: { content: SalonFeaturesContent }) {
  return (
    <Section id="feito-para-salao">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Kicker className="mb-3">{content.kicker}</Kicker>
            <h2 className="max-w-prose font-display text-display-lg type-display text-ink">{content.title}</h2>
            <p className="mt-4 max-w-prose text-body-lg text-ink-muted">{content.body}</p>
          </div>
        </Reveal>
        <div className="lg:col-span-8">
          <Reveal group>
            <ul className="border-t border-line">
              {content.items.map((id) => (
                <FeatureEntry key={id} id={id} />
              ))}
            </ul>
          </Reveal>
          <p className="mt-6 max-w-prose text-body text-ink-muted">{content.note}</p>
        </div>
      </div>
    </Section>
  );
}
