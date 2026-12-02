import { describe, expect, it } from "vitest";

import type { SalonFeatureId, SectionKey } from "@/lib/content/types";

import { SALON } from "@/lib/content/salon";
import { SALON_FEATURES, featureIdsIn } from "@/lib/content/salon-features";
import { collectStrings, plainStrings } from "@/lib/content/test-helpers";
import { PLANS } from "@/lib/data/plans";

const SALON_FUNNEL: readonly SectionKey[] = [
  "hero",
  "film",
  "pain",
  "steps",
  "numbers",
  "waitlist",
  "salonFeatures",
  "cash",
  "gallery",
  "showcase",
  "plans",
  "faq",
  "final",
];

/** Barbershop words: the salon page never uses them (spec vertical-pages). */
const BARBERSHOP_WORDS = /barbear|barbeir|\bbarbas?\b|navalha/i;
/** Promises the page never makes (spec salon-landing · "Nada inventado"). */
const FORBIDDEN = /teste grátis|14 dias|sem cartão|zero falta|nunca mais|depoimento/i;
/**
 * Plain-text names of the salon features: while one is `coming` it must be cited through the
 * registry, so it carries its badge. Once it is available, plain copy may name it.
 */
const FEATURE_WORDS: Partial<Record<SalonFeatureId, RegExp>> = {
  pauseTime: /pausa/i,
  anamnesis: /anamnese/i,
  sessionPackages: /pacotes? de sess/i,
  technicalRecord: /ficha técnica/i,
  roomsAndEquipment: /salas e equipamentos/i,
  commissionAndPartner: /salão-parceiro/i,
  multiProfessionalVisit: /várias profissionais na mesma/i,
};

describe("salon content", () => {
  it("should list the 13 sections in the salon funnel order", () => {
    // ARRANGE
    const expected = SALON_FUNNEL;

    // ACT
    const order = SALON.order;

    // ASSERT
    expect(order).toEqual(expected);
  });

  it("should have a block for every section in its order", () => {
    // ARRANGE
    const order = SALON.order;

    // ACT
    const missing = order.filter((key) => SALON[key] === undefined);

    // ASSERT
    expect(missing).toEqual([]);
  });

  it("should never use a barbershop word in any text, alt, SEO field or message", () => {
    // ARRANGE
    const strings = collectStrings(SALON);

    // ACT
    const barbershop = strings.filter((text) => BARBERSHOP_WORDS.test(text));

    // ASSERT
    expect(strings.length).toBeGreaterThan(100);
    expect(barbershop).toEqual([]);
  });

  it("should greet the sales WhatsApp as a beauty salon", () => {
    // ARRANGE
    const { whatsapp } = SALON;

    // ACT
    const greeting = whatsapp.greeting;

    // ASSERT
    expect(greeting).toBe("Olá! Tenho um salão de beleza e quero conhecer o Xchair.");
  });

  it("should name the plan in every plan message", () => {
    // ARRANGE
    const templates = Object.values(SALON.whatsapp.plan);

    // ACT
    const withoutPlan = templates.filter((template) => !template.includes("{plan}"));

    // ASSERT
    expect(withoutPlan).toEqual([]);
  });

  it("should feature the Completo as the salon's plan", () => {
    // ARRANGE
    const { plans } = SALON;

    // ACT
    const featured = [plans.featured, plans.featuredLabel];

    // ASSERT
    expect(featured).toEqual(["completo", "O plano do salão"]);
  });

  it("should list in the Completo card the salon features the section shows", () => {
    // ARRANGE
    const sectionIds = SALON.salonFeatures?.items ?? [];

    // ACT
    const cardIds = featureIdsIn(SALON.plans.cards.completo.features);

    // ASSERT
    expect(sectionIds.length).toBeGreaterThan(0);
    expect(sectionIds.filter((id) => !cardIds.includes(id))).toEqual([]);
  });

  it("should answer the 8 salon questions", () => {
    // ARRANGE
    const expected = ["equipe", "pausa", "servicos", "whatsapp", "preco", "config", "marketplace", "celular"];

    // ACT
    const ids = SALON.faq.items.map((item) => item.id);

    // ASSERT
    expect(ids).toEqual(expected);
  });

  it("should say the team plan is coming when asked about several professionals", () => {
    // ARRANGE
    const answer = SALON.faq.items.find((item) => item.id === "equipe")?.answer;

    // ACT
    const text = collectStrings(answer).join(" ");

    // ASSERT
    expect(text).toMatch(/Completo/);
    expect(text).toMatch(/em breve/i);
    expect(text).toMatch(/Essencial/);
    expect(text).toMatch(/1 profissional/);
  });

  it("should say the film shows the Completo, that it is coming and that the data is an example", () => {
    // ARRANGE
    const film = SALON.film;

    // ACT
    const note = film?.note ?? "";

    // ASSERT
    expect(note).toMatch(/Completo/);
    expect(note).toMatch(/em breve/i);
    expect(note).toMatch(/dados de exemplo/);
  });

  it("should give the film a poster, two sizes of file and a written description", () => {
    // ARRANGE
    const film = SALON.film;

    // ACT
    const files = [film?.video.desktop, film?.video.mobile, film?.poster.src];

    // ASSERT
    expect(files).toEqual(["/film/xchair-salao-1080.mp4", "/film/xchair-salao-720.mp4", "/film/xchair-salao-cover-2.jpg"]);
    expect(film?.poster.alt.length).toBeGreaterThan(40);
    // Twice the widest the film is shown (1200 px), so the cover stays sharp on a retina screen
    expect(film?.poster.width).toBeGreaterThanOrEqual(2400);
    expect(film?.description.length).toBeGreaterThan(120);
  });

  it("should not call the Completo features under construction anymore", () => {
    // ARRANGE
    const texts = [SALON.salonFeatures?.body, SALON.salonFeatures?.note, SALON.plans.body];

    // ACT
    const stale = texts.filter((text) => /Completo[^.]*em construção|está ganhando|ainda não estão no app/.test(text ?? ""));

    // ASSERT
    expect(stale).toEqual([]);
  });

  it("should answer that the agenda understands the chemistry's pause", () => {
    // ARRANGE
    const answer = SALON.faq.items.find((item) => item.id === "pausa")?.answer;

    // ACT
    const text = collectStrings(answer).join(" ");

    // ASSERT
    expect(text).toMatch(/^Entende/);
    expect(text).toMatch(/Completo/);
    expect(text).toMatch(/em breve/i);
  });

  it("should say the site installs on the phone's home screen without a store", () => {
    // ARRANGE
    const answer = SALON.faq.items.find((item) => item.id === "celular")?.answer;

    // ACT
    const text = collectStrings(answer).join(" ");

    // ASSERT
    expect(text).toMatch(/tela inicial/);
    expect(text).toMatch(/lojas/);
  });

  it("should sell the loyalty card only in the Completo, as the app does", () => {
    // ARRANGE — the app's catalog gives `loyalty` to the Completo and above (plan-tiers D5)
    const { essencial, completo } = SALON.plans.cards;

    // ACT
    const inEssencial = collectStrings(essencial.features).filter((text) => /fidelidade/i.test(text));
    const inCompleto = collectStrings(completo.features).filter((text) => /fidelidade/i.test(text));

    // ASSERT
    expect(inEssencial).toEqual([]);
    expect(inCompleto).toHaveLength(1);
  });

  it("should make none of the forbidden promises", () => {
    // ARRANGE
    const strings = collectStrings(SALON);

    // ACT
    const promises = strings.filter((text) => FORBIDDEN.test(text));

    // ASSERT
    expect(promises).toEqual([]);
  });

  it("should mention AI only on a coming-soon plan", () => {
    // ARRANGE
    const ai = (id: (typeof PLANS)[number]["id"]) => collectStrings(SALON.plans.cards[id].features).some((f) => /\bIA\b/.test(f));

    // ACT
    const withAi = PLANS.filter((plan) => ai(plan.id));

    // ASSERT
    expect(withAi.every((plan) => plan.status === "soon")).toBe(true);
  });

  it("should name a feature under construction only through the registry, so it always shows its badge", () => {
    // ARRANGE
    const { faq, ...rest } = SALON;
    const answers = faq.items.map((item) => item.answer);
    const coming = Object.entries(FEATURE_WORDS).filter(([id]) => Object.entries(SALON_FEATURES).some(([key, feature]) => key === id && feature.status === "coming"));

    // ACT
    const loose = [...plainStrings(rest), ...plainStrings(answers)].filter((text) => coming.some(([, words]) => words.test(text)));

    // ASSERT
    expect(loose).toEqual([]);
  });

  it("should only cite features that exist in the registry", () => {
    // ARRANGE
    const cited = featureIdsIn(SALON);

    // ACT
    const unknown = cited.filter((id) => !(id in SALON_FEATURES));

    // ASSERT
    expect(cited.length).toBeGreaterThan(0);
    expect(unknown).toEqual([]);
  });

  it("should sweep the steps with the round brush", () => {
    // ARRANGE
    const { steps } = SALON;

    // ACT
    const tool = steps.sweepTool;

    // ASSERT
    expect(tool).toBe("brush");
  });

  it("should show the four looks of the segment with Porcelana as the default", () => {
    // ARRANGE
    const { items } = SALON.showcase.themes;

    // ACT
    const names = items.map((theme) => theme.name);
    const defaults = items.filter((theme) => theme.isDefault).map((theme) => theme.name);

    // ASSERT
    expect(names).toEqual(["Porcelana", "Rosé", "Sálvia", "Noite de Gala"]);
    expect(defaults).toEqual(["Porcelana"]);
  });

  it("should give every look its own screen", () => {
    // ARRANGE
    const { items } = SALON.showcase.themes;

    // ACT
    const sources = new Set(items.map((theme) => theme.screen.src));

    // ASSERT
    expect(sources.size).toBe(items.length);
  });

  it("should tell the owner the look is switched in the panel, not picked on the page", () => {
    // ARRANGE
    const { note } = SALON.showcase.themes;

    // ACT
    const pointsToPanel = /painel/.test(note);

    // ASSERT
    expect(pointsToPanel).toBe(true);
  });

  it("should put the hero, film, gallery, plans and closing call on the night palette, with the page chrome", () => {
    // ARRANGE — owner, 2026-12-01: the all-ivory page did not hold the eye next to the dark barbershop
    const expected = ["hero", "film", "gallery", "plans", "final"];

    // ACT
    const { tones } = SALON;

    // ASSERT
    expect(Object.keys(tones?.sections ?? {})).toEqual(expected);
    expect(new Set(Object.values(tones?.sections ?? {}))).toEqual(new Set(["porcelain-night"]));
    expect(tones?.chrome).toBe("porcelain-night");
  });

  it("should only darken sections the page shows", () => {
    // ARRANGE
    const sections = Object.keys(SALON.tones?.sections ?? {});

    // ACT
    const strays = sections.filter((key) => !SALON.order.some((shown) => shown === key));

    // ASSERT
    expect(strays).toEqual([]);
  });

  it("should open on a photo of a salon at work, with the client's phone and the WhatsApp reminder", () => {
    // ARRANGE
    const { hero } = SALON;

    // ACT
    const photo = "photo" in hero ? hero.photo : null;
    const message = "message" in hero ? hero.message : null;

    // ASSERT
    expect(photo?.src).toMatch(/^\/hero\/.+\.jpg$/);
    expect(photo?.alt).toMatch(/cabeleireira/i);
    expect("phoneScreen" in hero ? hero.phoneScreen.src : null).toBe("/screens/salon-home.webp");
    expect(message?.parts.map((part) => part.text).join("")).toMatch(/Lembrete/);
  });
});

