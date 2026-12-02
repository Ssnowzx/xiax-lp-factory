import { describe, expect, it } from "vitest";

import type { SectionKey } from "@/lib/content/types";

import { BARBERSHOP } from "@/lib/content/barbershop";
import { collectStrings } from "@/lib/content/test-helpers";
import { PLANS } from "@/lib/data/plans";

const FUNNEL: readonly SectionKey[] = [
  "hero",
  "film",
  "pain",
  "steps",
  "numbers",
  "waitlist",
  "barberFeatures",
  "cash",
  "gallery",
  "showcase",
  "plans",
  "faq",
  "final",
];

describe("barbershop content", () => {
  it("should list the sections in the barbershop funnel order", () => {
    // ARRANGE
    const expected = FUNNEL;

    // ACT
    const order = BARBERSHOP.order;

    // ASSERT
    expect(order).toEqual(expected);
  });

  it("should have a block for every section in its order", () => {
    // ARRANGE
    const order = BARBERSHOP.order;

    // ACT
    const missing = order.filter((key) => BARBERSHOP[key] === undefined);

    // ASSERT
    expect(missing).toEqual([]);
  });

  it("should leave out the salon features block", () => {
    // ARRANGE
    const content = BARBERSHOP;

    // ACT
    const block = content.salonFeatures;

    // ASSERT
    expect(block).toBeUndefined();
  });

  it("should carry the SEO title, description and primary keyword", () => {
    // ARRANGE
    const { seo } = BARBERSHOP;

    // ACT
    const keywordInDescription = seo.description.toLowerCase().includes(seo.keyword);

    // ASSERT
    expect(seo.path).toBe("/");
    expect(seo.title).toContain("Barbearia");
    expect(seo.keyword).toBe("sistema de agendamento para barbearia");
    expect(seo.keywords[0]).toBe(seo.keyword);
    expect(keywordInDescription).toBe(true);
  });

  it("should greet the sales WhatsApp as a barbershop", () => {
    // ARRANGE
    const { whatsapp } = BARBERSHOP;

    // ACT
    const greeting = whatsapp.greeting;

    // ASSERT
    expect(greeting).toBe("Olá! Tenho uma barbearia e quero conhecer o Xchair.");
  });

  it("should name the plan in every plan message", () => {
    // ARRANGE
    const templates = Object.values(BARBERSHOP.whatsapp.plan);

    // ACT
    const withoutPlan = templates.filter((template) => !template.includes("{plan}"));

    // ASSERT
    expect(templates).toHaveLength(3);
    expect(withoutPlan).toEqual([]);
  });

  it("should keep the old plan names, trial and card-free promises off the plan cards", () => {
    // ARRANGE
    const text = collectStrings(BARBERSHOP.plans).join(" ");

    // ACT
    const leftovers = ["Premium", "VIP", "98,90", "349,90", "14 dias", "sem cartão", "teste grátis"].filter((s) => text.includes(s));

    // ASSERT
    expect(leftovers).toEqual([]);
  });

  it("should mention AI only on a coming-soon plan", () => {
    // ARRANGE
    const mentionsAi = (id: keyof typeof BARBERSHOP.plans.cards) =>
      collectStrings(BARBERSHOP.plans.cards[id].features).some((f) => /\bIA\b/.test(f));

    // ACT
    const withAi = PLANS.filter((plan) => mentionsAi(plan.id));

    // ASSERT
    expect(withAi.length).toBeGreaterThan(0);
    expect(withAi.every((plan) => plan.status === "soon")).toBe(true);
  });

  it("should never mention a salon in any text, alt or message", () => {
    // ARRANGE
    const strings = collectStrings(BARBERSHOP);

    // ACT
    const salon = strings.filter((text) => /sal[aã]o/i.test(text));

    // ASSERT
    expect(strings.length).toBeGreaterThan(100);
    expect(salon).toEqual([]);
  });

  it("should show the four looks of the segment with Navalha as the default", () => {
    // ARRANGE
    const { items } = BARBERSHOP.showcase.themes;

    // ACT
    const names = items.map((theme) => theme.name);
    const defaults = items.filter((theme) => theme.isDefault).map((theme) => theme.name);

    // ASSERT
    expect(names).toEqual(["Navalha", "Velha Guarda", "Poste", "Oficina"]);
    expect(defaults).toEqual(["Navalha"]);
  });

  it("should give every look its own screen", () => {
    // ARRANGE
    const { items } = BARBERSHOP.showcase.themes;

    // ACT
    const sources = new Set(items.map((theme) => theme.screen.src));

    // ASSERT
    expect(sources.size).toBe(items.length);
  });

  it("should tell the owner the look is switched in the panel, not picked on the page", () => {
    // ARRANGE
    const { note } = BARBERSHOP.showcase.themes;

    // ACT
    const pointsToPanel = /painel/.test(note);

    // ASSERT
    expect(pointsToPanel).toBe(true);
  });

  it("should open on the chair scene, with its own cut for the phone and the WhatsApp reminder", () => {
    // ARRANGE
    const { hero } = BARBERSHOP;

    // ACT
    const scene = "scene" in hero ? hero.scene : null;
    const message = "message" in hero ? hero.message.parts.map((part) => part.text).join("") : "";

    // ASSERT
    expect(scene?.desktop.src).toBe("/hero/barbershop-scene.jpg");
    expect(scene?.mobile.src).toBe("/hero/barbershop-scene-mobile.jpg");
    expect(scene?.mobile.alt).toBe(scene?.desktop.alt);
    expect(scene?.desktop.alt).toMatch(/cadeira/i);
    expect(message).toMatch(/Lembrete/);
  });

  it("should show the film right after the hero, with an upright version for the phone", () => {
    // ARRANGE
    const { film, order } = BARBERSHOP;

    // ACT
    const position = order.indexOf("film");

    // ASSERT
    expect(position).toBe(1);
    expect(film?.video.desktop).toMatch(/^\/film\/xchair-barbearia-1080\.mp4$/);
    expect(film?.portrait?.video).toMatch(/^\/film\/xchair-barbearia-vertical\.mp4$/);
    expect((film?.portrait?.poster.height ?? 0) / (film?.portrait?.poster.width ?? 1)).toBeCloseTo(16 / 9, 2);
    expect(film?.note).toMatch(/Completo, que abre em breve/);
  });

  it("should never put two light sections side by side", () => {
    // ARRANGE
    const { order, tones } = BARBERSHOP;
    const isLight = (key: SectionKey) => tones?.sections[key] === "tile";

    // ACT
    const neighbours = order.filter((key, i) => isLight(key) && order.slice(i + 1, i + 2).some(isLight));

    // ASSERT
    expect(order.filter(isLight).length).toBeGreaterThanOrEqual(4);
    expect(neighbours).toEqual([]);
  });

  it("should only paint sections the page shows", () => {
    // ARRANGE
    const { order, tones } = BARBERSHOP;
    const painted = Object.keys(tones?.sections ?? {});

    // ACT
    const strays = painted.filter((key) => !order.some((shown) => shown === key));

    // ASSERT
    expect(strays).toEqual([]);
  });

  it("should list the board by plan, with every Completo group under the coming-soon state", () => {
    // ARRANGE
    const groups = BARBERSHOP.barberFeatures?.groups ?? [];

    // ACT
    const states = groups.map((group) => [group.plan, group.comingSoon]);
    const names = groups.flatMap((group) => group.items.map((item) => item.name));

    // ASSERT
    expect(states).toEqual([
      ["Essencial", false],
      ["Completo", true],
    ]);
    expect(names).toContain("Comissão por barbeiro");
    expect(names).toContain("Aluguel de cadeira");
    expect(new Set(names).size).toBe(names.length);
  });

  it("should promise loyalty, reviews and shop only on the coming-soon plan", () => {
    // ARRANGE
    const essencial = collectStrings(BARBERSHOP.plans.cards.essencial.features).join(" ");
    const completo = collectStrings(BARBERSHOP.plans.cards.completo.features).join(" ");

    // ACT
    const leaks = ["fidelidade", "depoimentos", "avaliações", "loja", "produtos"].filter((s) => essencial.includes(s));

    // ASSERT
    expect(leaks).toEqual([]);
    expect(completo).toMatch(/fidelidade, avaliações e loja/);
  });

  it("should not promise what the app does not do yet", () => {
    // ARRANGE — the club is being built and the Pix deposit is planned
    const text = collectStrings(BARBERSHOP).join(" ");

    // ACT
    const early = ["Clube de assinatura", "sinal por Pix", "app para instalar no celular vem em breve"].filter((s) => text.includes(s));

    // ASSERT
    expect(early).toEqual([]);
  });

  it("should say R$ 2.000 in the pain section and not repeat it as a number", () => {
    // ARRANGE
    const { numbers, pain } = BARBERSHOP;

    // ACT
    const repeated = collectStrings(numbers).filter((s) => s.includes("2.000"));

    // ASSERT
    expect(pain.stat.value).toBe("~R$ 2.000");
    expect(repeated).toEqual([]);
  });
});
