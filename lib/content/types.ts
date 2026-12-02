/**
 * The content of one landing page (change xiax-lp-v5-salon · design D2). Every section of
 * `components/sections/` takes its block from here by prop, so the barbershop page (`/`) and the
 * salon page (`/salao`) share the same sections and differ only in content and theme. Blocks hold
 * plain, serializable data: the client islands (WhatsApp, plans, FAQ) receive them as props.
 */
import type { FaqQuestionId } from "@/lib/analytics/events";
import type { GallerySlot } from "@/lib/data/gallery";
import type { PlanId } from "@/lib/data/plans";
import type { Screen } from "@/lib/data/screens";
import type { WhatsAppExample } from "@/lib/data/whatsapp-messages";

export type PageId = "barbershop" | "salon";

/** Salon features a text can mention (registry: lib/content/salon-features.ts, design D4). */
export type SalonFeatureId =
  | "pauseTime"
  | "multiProfessionalVisit"
  | "roomsAndEquipment"
  | "technicalRecord"
  | "sessionPackages"
  | "anamnesis"
  | "commissionAndPartner"
  | "salonCatalog"
  | "professionalChoice"
  | "pricePerProfessional";

/**
 * A salon feature named in the copy, drawn with its state (an "Em breve" badge while it is being
 * built). `text` is how the sentence names it; the registry's title when omitted.
 */
export interface FeaturePart {
  feature: SalonFeatureId;
  text?: string;
}

/**
 * One run of a line of copy: plain text, the theme's highlight (`mark`: the brass underline in the
 * dark theme, terracotta italic in Porcelana), bold text, or a salon feature with its state.
 */
export type RichPart = string | { mark: string } | { strong: string } | FeaturePart;

/** A line of copy: a plain string, or runs rendered in order. */
export type RichText = string | readonly RichPart[];

export interface SeoContent {
  /** Route of the page, used for the canonical address. */
  path: "/" | "/salao";
  title: string;
  description: string;
  /** Primary keyword: first in `keywords` and in the hero kicker. */
  keyword: string;
  keywords: readonly string[];
  /** schema.org audience type in the JSON-LD (e.g. "Donos de barbearia"). */
  audience: string;
}

/**
 * Pre-typed WhatsApp messages. Plan messages are templates where `{plan}` becomes the plan's
 * name, so they stay serializable for the plan cards' client island.
 */
export interface WhatsAppContent {
  greeting: string;
  plan: {
    /** Available plan, before the checkout exists. */
    available: string;
    /** Plan sold on request ("sob consulta"). */
    consult: string;
    /** Plan still being built. */
    notify: string;
  };
}

export interface ChecklistItem {
  text: string;
  /** The WhatsApp-reminder glyph instead of the plain check. */
  icon?: "reminder";
}

/** A big number; `value` is the server-rendered final text, `countTo` what the count-up reaches. */
export interface StatContent {
  value: string;
  countTo: number;
  prefix?: string;
}

/** A photo served from /public, with its intrinsic size so its box is reserved (CLS 0). */
export interface PagePhoto {
  src: string;
  width: number;
  height: number;
  /** pt-BR description of what the photo really shows. */
  alt: string;
}

interface HeroCopy {
  kicker: string;
  title: RichText;
  body: string;
  checklist: readonly ChecklistItem[];
  /** Quiet link to the film, under the button. */
  filmLink?: string;
}

/**
 * The barbershop hero (change xiax-lp-v9-barbershop-film): the film's set, with the shop's page on a
 * phone standing on the barber chair. The desktop cut fills the section behind the copy; the phone
 * cut follows the copy. `message` is the reminder the client gets, over the picture.
 */
export interface SceneHeroContent extends HeroCopy {
  scene: { desktop: PagePhoto; mobile: PagePhoto };
  message: WhatsAppExample;
}

/**
 * The salon hero (change xiax-lp-v7-salon-night): a salon at work in an arched photo, the client's
 * phone in front of it and the WhatsApp reminder the client gets, floating at its edge.
 */
export interface PhotoHeroContent extends HeroCopy {
  /** Client's screen, in the phone in front of the photo. */
  phoneScreen: Screen;
  photo: PagePhoto;
  message: WhatsAppExample;
}

export type HeroContent = SceneHeroContent | PhotoHeroContent;

/** The product film (change xiax-lp-v8-salon-film): plays only when asked. */
export interface FilmContent {
  /** Colours of the cover, its button and the ledge under it (components/sections/filme.tsx). */
  skin: "rose" | "tile";
  kicker: string;
  title: string;
  body: string;
  /** Files served from /public: a phone never downloads the large one. */
  video: { desktop: string; mobile: string };
  poster: PagePhoto;
  /** Upright version: below 768 px it replaces both the cover and the video. */
  portrait?: { video: string; poster: PagePhoto };
  /** Length as the button shows it ("1 min 21 s"). */
  duration: string;
  /** What the film shows, for who cannot watch it. */
  description: string;
  /** The honest line under the film: which plan it shows and that the data is an example. */
  note: string;
}

export interface PainContent {
  stat: StatContent;
  kicker: string;
  title: string;
  body: RichText;
}

/** Ring over a region of a step's square cut, in % of the cut. */
export interface StepRing {
  left: string;
  top: string;
  width: string;
  height: string;
}

/** How a step card shows its screen (components/ui/step-visuals.tsx). */
export interface StepVisualSpec {
  /** Stable name for the motion and the QA (`data-step-screen`). */
  kind: "booking" | "agenda" | "reminder";
  screen: Screen;
  /** Fade for cuts that stop mid-content. */
  fade: "none" | "both" | "bottom";
  ring?: StepRing;
  /** WhatsApp message that lands over the screen. */
  message?: WhatsAppExample;
}

export interface StepContent {
  /** Bold start of the sentence. */
  lead: string;
  /** Rest of the sentence, joined to `lead` as written (leading space or dash included). */
  rest: string;
  visual: StepVisualSpec;
}

export interface StepsContent {
  title: string;
  kicker: string;
  steps: readonly StepContent[];
  footnote: string;
  /** The 3D tool that sweeps the steps' line (design D7). */
  sweepTool: "razor" | "brush";
}

export interface NumberStat extends StatContent {
  label: string;
  /** The one number in the accent colour. */
  anchor: boolean;
}

export interface NumbersContent {
  title: string;
  kicker: string;
  stats: readonly NumberStat[];
  /** The source line: `before` + the linked study + `after`. */
  source: { before: string; label: string; href: string; after: string };
}

export interface WaitlistContent {
  kicker: string;
  title: string;
  body: string;
  steps: readonly string[];
  screen: Screen;
  message: WhatsAppExample;
}

/** "Feito para salão" (salon page only): the salon features, each with its pain and state. */
export interface SalonFeaturesContent {
  kicker: string;
  title: string;
  body: string;
  items: readonly SalonFeatureId[];
  /** The honest line under the cards: which plan brings them and what works today. */
  note: string;
}

/** One line of the barbershop board. */
export interface BarberFeature {
  name: string;
  /** What stands where the price would be ("Pix + cartão"). */
  value: string;
  text: string;
}

/** The lines of the board one plan brings. */
export interface BarberFeatureGroup {
  plan: string;
  /** Shows the "Em breve" badge next to the plan. */
  comingSoon: boolean;
  items: readonly BarberFeature[];
}

/** "Feito para barbearia" (barbershop page only): a price board grouped by the plan that brings each line. */
export interface BarberFeaturesContent {
  kicker: string;
  title: string;
  body: string;
  groups: readonly BarberFeatureGroup[];
  /** Cuts of the app shown beside the board. */
  screens: readonly Screen[];
  /** The honest line under the board. */
  note: string;
}

export interface CashContent {
  kicker: string;
  title: string;
  body: string;
  features: readonly string[];
  screen: Screen;
  /** `window` (default): the owner's panel in a computer window. `card`: a cut of the app on its own. */
  frame?: "window" | "card";
}

export interface GalleryContent {
  title: string;
  body: string;
  slots: readonly GallerySlot[];
  /** On a phone the satellites go two by two under the feature, instead of one long column. */
  phonePairs?: boolean;
}

/** One look of the booking page, as the app wears it. */
export interface ShowcaseTheme {
  name: string;
  description: string;
  screen: Screen;
  /** The look the page opens in before the owner picks one. */
  isDefault?: boolean;
}

export interface ShowcaseContent {
  kicker: string;
  title: string;
  body: string;
  features: readonly string[];
  /**
   * The looks the owner switches between in the panel (Configurações). Shown so the owner knows
   * the page can change; the page never asks them to pick one here.
   */
  themes: {
    title: string;
    note: string;
    /** Badge on the look marked `isDefault`. */
    defaultLabel: string;
    items: readonly ShowcaseTheme[];
  };
}

export interface PlanCardContent {
  /** Brass object over the card, when the page needs another than the plan's (lib/data/plans.ts). */
  icon?: string;
  tagline: string;
  features: readonly RichText[];
}

export interface PlansContent {
  title: string;
  body: string;
  /** The card with the ring (design D10). */
  featured: PlanId;
  /** Extra flag text on the featured card when it is not the available one ("O plano do salão"). */
  featuredLabel?: string;
  cards: Record<PlanId, PlanCardContent>;
}

export interface FaqItem {
  id: FaqQuestionId;
  question: string;
  answer: RichText;
}

export interface FaqContent {
  title: string;
  items: readonly FaqItem[];
}

export interface NextStepContent {
  title: string;
  body: string;
  /** The message the visitor sends, shown as their own chat bubble. */
  sent?: string;
}

export interface FinalContent {
  kicker: string;
  title: RichText;
  body: string;
  nextSteps: readonly NextStepContent[];
}

/** The page's blocks, by section. `salonFeatures` and `barberFeatures` belong to one page each. */
export interface SectionBlocks {
  hero: HeroContent;
  film?: FilmContent;
  pain: PainContent;
  steps: StepsContent;
  numbers: NumbersContent;
  waitlist: WaitlistContent;
  salonFeatures?: SalonFeaturesContent;
  barberFeatures?: BarberFeaturesContent;
  cash: CashContent;
  gallery: GalleryContent;
  showcase: ShowcaseContent;
  plans: PlansContent;
  faq: FaqContent;
  final: FinalContent;
}

export type SectionKey = keyof SectionBlocks;

/** Palettes a section can wear over the page's theme (styles/tokens.css). */
export type ToneName = "porcelain-night" | "tile" | "bottle";

/**
 * Sections painted with another palette than the page's (changes xiax-lp-v7-salon-night and
 * xiax-lp-v9-barbershop-film). `chrome` paints the header, the footer and the phone's CTA bar.
 */
export interface PageTones {
  sections: Partial<Record<SectionKey, ToneName>>;
  chrome?: ToneName;
}

export interface PageContent extends SectionBlocks {
  page: PageId;
  /** Funnel order of the sections on this page. */
  order: readonly SectionKey[];
  /** Painted sections; a page without them keeps one theme throughout. */
  tones?: PageTones;
  seo: SeoContent;
  whatsapp: WhatsAppContent;
}
