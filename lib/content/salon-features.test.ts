import { describe, expect, it } from "vitest";

import type { SalonFeatureId } from "@/lib/content/types";

import { BARBERSHOP } from "@/lib/content/barbershop";
import { SALON_FEATURES, featureIdsIn } from "@/lib/content/salon-features";

/**
 * Salon features the app does, checked against its roadmap (items 2, 6, 7 and 8) on 2026-12-02.
 * They belong to the Completo plan, which is not on sale yet (lib/data/plans.ts keeps it "soon").
 */
const IN_APP_ON_2026_12_02: readonly SalonFeatureId[] = [
  "professionalChoice",
  "pricePerProfessional",
  "pauseTime",
  "multiProfessionalVisit",
  "roomsAndEquipment",
  "technicalRecord",
  "sessionPackages",
  "anamnesis",
  "commissionAndPartner",
  "salonCatalog",
];

/**
 * What the app does NOT do for a salon yet. Anything planned goes here as `coming`; when the app
 * launches it, flip its status in salon-features.ts AND move it to the list above, in one change.
 */
const NOT_IN_APP_ON_2026_12_02: readonly SalonFeatureId[] = [];

/** Every page content whose text can mention a salon feature. */
const CONTENTS = [BARBERSHOP];

describe("SALON_FEATURES", () => {
  it("should mark as available everything the app already does for a salon", () => {
    // ARRANGE
    const live = IN_APP_ON_2026_12_02;

    // ACT
    const pending = live.filter((id) => SALON_FEATURES[id].status !== "available");

    // ASSERT
    expect(pending).toEqual([]);
  });

  it("should never mark as available a feature the app does not have yet", () => {
    // ARRANGE
    const missing = NOT_IN_APP_ON_2026_12_02;

    // ACT
    const sold = missing.filter((id) => SALON_FEATURES[id].status === "available");

    // ASSERT
    expect(sold).toEqual([]);
  });

  it("should place every registered feature on exactly one of the two dated lists", () => {
    // ARRANGE
    const registered = Object.keys(SALON_FEATURES).sort();

    // ACT
    const listed = [...IN_APP_ON_2026_12_02, ...NOT_IN_APP_ON_2026_12_02].sort();

    // ASSERT
    expect(listed).toEqual(registered);
  });

  it("should give every feature a name and the pain it solves", () => {
    // ARRANGE
    const features = Object.values(SALON_FEATURES);

    // ACT
    const incomplete = features.filter((feature) => !feature.title.trim() || !feature.pain.trim());

    // ASSERT
    expect(features).toHaveLength(10);
    expect(incomplete).toEqual([]);
  });

  it("should explain that the professional serves another client while the chemistry works", () => {
    // ARRANGE
    const pause = SALON_FEATURES.pauseTime;

    // ACT
    const pain = pause.pain.toLowerCase();

    // ASSERT
    expect(pain).toContain("química");
    expect(pain).toContain("outra cliente");
  });
});

describe("featureIdsIn", () => {
  it("should find every feature a content mentions, at any depth", () => {
    // ARRANGE
    const content = { a: ["texto ", { feature: "pauseTime" }], b: { c: [{ feature: "anamnesis" }, { strong: "x" }] } };

    // ACT
    const ids = featureIdsIn(content);

    // ASSERT
    expect(ids).toEqual(["pauseTime", "anamnesis"]);
  });

  it("should only cite features that exist in the registry", () => {
    // ARRANGE
    const cited = CONTENTS.flatMap((content) => featureIdsIn(content));

    // ACT
    const unknown = cited.filter((id) => !(id in SALON_FEATURES));

    // ASSERT
    expect(unknown).toEqual([]);
  });
});
