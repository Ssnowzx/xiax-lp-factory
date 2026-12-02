import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import type { Rgb } from "@/lib/ui/contrast";

import { contrastRatio, parseRgbTriplet, themeColors } from "@/lib/ui/contrast";

const TOKENS = readFileSync(new URL("../../styles/tokens.css", import.meta.url), "utf8");
const BLACK = { r: 0, g: 0, b: 0 };
const WHITE = { r: 255, g: 255, b: 255 };

describe("contrastRatio", () => {
  it("should give 21:1 for black on white", () => {
    // ARRANGE
    const [text, background] = [BLACK, WHITE];

    // ACT
    const ratio = contrastRatio(text, background);

    // ASSERT
    expect(ratio).toBeCloseTo(21, 5);
  });

  it("should give 1:1 for a colour on itself", () => {
    // ARRANGE
    const colour = { r: 123, g: 74, b: 60 };

    // ACT
    const ratio = contrastRatio(colour, colour);

    // ASSERT
    expect(ratio).toBe(1);
  });

  it("should not depend on which colour is the text", () => {
    // ARRANGE
    const [a, b] = [{ r: 28, g: 23, b: 20 }, { r: 246, g: 241, b: 234 }];

    // ACT
    const [ab, ba] = [contrastRatio(a, b), contrastRatio(b, a)];

    // ASSERT
    expect(ab).toBe(ba);
  });
});

describe("parseRgbTriplet", () => {
  it("should read an r g b triplet", () => {
    // ARRANGE
    const value = " 246 241 234 ";

    // ACT
    const colour = parseRgbTriplet(value);

    // ASSERT
    expect(colour).toEqual({ r: 246, g: 241, b: 234 });
  });

  it("should reject a value that is not a colour triplet", () => {
    // ARRANGE
    const values = ["var(--bone-100)", "9999px", "0 2px 6px rgb(0 0 0 / 0.4)", "256 0 0"];

    // ACT
    const colours = values.map(parseRgbTriplet);

    // ASSERT
    expect(colours).toEqual([null, null, null, null]);
  });
});

describe("themeColors", () => {
  it("should read a theme's colour tokens and skip the other values", () => {
    // ARRANGE
    const css = '[data-theme="demo"] {\n  color-scheme: light;\n  --base: 1 2 3; /* note */\n  --radius-control: 9999px;\n}\n';

    // ACT
    const colours = themeColors(css, "demo");

    // ASSERT
    expect(colours).toEqual({ base: { r: 1, g: 2, b: 3 } });
  });

  it("should return no colours when the theme block is missing", () => {
    // ARRANGE
    const css = ':root { --base: 1 2 3; }';

    // ACT
    const colours = themeColors(css, "demo");

    // ASSERT
    expect(colours).toEqual({});
  });
});

// Darkest pixel of public/textures/linen-v1.webp, the salon's background (its mean is #F6F1EA).
const LINEN_DARKEST = { r: 230, g: 224, b: 217 };

/** A colour multiplied by a tint, as `background-blend-mode: multiply` paints the linen. */
function multiply(colour: Rgb, tint: Rgb | undefined): Rgb {
  if (!tint) throw new Error("missing tint token");
  return { r: (colour.r * tint.r) / 255, g: (colour.g * tint.g) / 255, b: (colour.b * tint.b) / 255 };
}

describe("Porcelana tokens (styles/tokens.css)", () => {
  const porcelain = themeColors(TOKENS, "porcelain");
  const ratioOf = (text: string, background: string) => {
    const [fg, bg] = [porcelain[text], porcelain[background]];
    if (!fg || !bg) throw new Error(`missing porcelain token: ${fg ? background : text}`);
    return contrastRatio(fg, bg);
  };
  // `band`: the sand of every other salon section (owner, 2026-10-28: "separar mais os setores")
  const SURFACES = ["base", "surface", "surface-raised", "band"];

  it("should use the pearl ground, plum ink and wine accent of the salon page", () => {
    // ARRANGE — owner, 2026-12-01: the ivory and terracotta page read "meio feia" next to the barbershop
    const expected = {
      base: { r: 245, g: 236, b: 233 },
      ink: { r: 38, g: 23, b: 28 },
      "ink-muted": { r: 86, g: 69, b: 74 },
      accent: { r: 139, g: 42, b: 71 },
      "accent-ink": { r: 252, g: 246, b: 244 },
    };

    // ACT
    const actual = Object.fromEntries(Object.keys(expected).map((name) => [name, porcelain[name]]));

    // ASSERT
    expect(actual).toEqual(expected);
  });

  it("should keep every text colour at 4.5:1 or more on every surface", () => {
    // ARRANGE
    const pairs = ["ink", "ink-muted", "ink-subtle", "accent"].flatMap((text) => SURFACES.map((bg) => [text, bg]));

    // ACT
    const failing = pairs.filter(([text, bg]) => ratioOf(text, bg) < 4.5);

    // ASSERT
    expect(failing).toEqual([]);
  });

  it("should keep the button text at 4.5:1 or more on the accent", () => {
    // ARRANGE
    const [text, background] = ["accent-ink", "accent"];

    // ACT
    const ratio = ratioOf(text, background);

    // ASSERT
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  it("should keep every text colour at 4.5:1 or more on the linen's darkest weave", () => {
    // ARRANGE — the page is the linen multiplied by --page-tint, which turns its ivory into the pearl --base
    const shade = multiply(LINEN_DARKEST, porcelain["page-tint"]);
    const texts = ["ink", "ink-muted", "ink-subtle", "accent"];

    // ACT
    const failing = texts.filter((text) => contrastRatio(porcelain[text], shade) < 4.5);

    // ASSERT
    expect(failing).toEqual([]);
  });

  it("should keep text at 4.5:1 or more on a band's darkest weave, with the band's own label colour", () => {
    // ARRANGE — a band is the linen multiplied by --band-tint; inside it --ink-subtle is --band-ink-subtle
    const shade = multiply(LINEN_DARKEST, porcelain["band-tint"]);
    const texts = ["ink", "ink-muted", "band-ink-subtle", "accent"];

    // ACT
    const failing = texts.filter((text) => contrastRatio(porcelain[text], shade) < 4.5);

    // ASSERT
    expect(failing).toEqual([]);
  });

  it("should keep control outlines at 3:1 or more on every surface", () => {
    // ARRANGE
    const backgrounds = SURFACES;

    // ACT
    const failing = backgrounds.filter((bg) => ratioOf("line-strong", bg) < 3);

    // ASSERT
    expect(failing).toEqual([]);
  });
});

describe("Porcelana night tokens (styles/tokens.css)", () => {
  // The plum sections of the salon page: hero, gallery, plans, closing, header and footer (owner,
  // 2026-12-01: the barbershop's dark page "ta bom", the all-ivory salon did not hold the eye).
  const night = themeColors(TOKENS, "porcelain-night");
  const ratioOf = (text: string, background: string) => {
    const [fg, bg] = [night[text], night[background]];
    if (!fg || !bg) throw new Error(`missing porcelain-night token: ${fg ? background : text}`);
    return contrastRatio(fg, bg);
  };
  const SURFACES = ["base", "surface", "surface-raised"];

  it("should paint the night sections plum with pearl text and a blush accent", () => {
    // ARRANGE
    const expected = {
      base: { r: 37, g: 21, b: 25 },
      ink: { r: 248, g: 240, b: 238 },
      accent: { r: 237, g: 189, b: 192 },
      "accent-ink": { r: 37, g: 21, b: 25 },
    };

    // ACT
    const actual = Object.fromEntries(Object.keys(expected).map((name) => [name, night[name]]));

    // ASSERT
    expect(actual).toEqual(expected);
  });

  it("should keep every text colour at 4.5:1 or more on every night surface", () => {
    // ARRANGE
    const pairs = ["ink", "ink-muted", "ink-subtle", "accent"].flatMap((text) => SURFACES.map((bg) => [text, bg]));

    // ACT
    const failing = pairs.filter(([text, bg]) => ratioOf(text, bg) < 4.5);

    // ASSERT
    expect(failing).toEqual([]);
  });

  it("should keep the button text at 4.5:1 or more on the blush accent", () => {
    // ARRANGE
    const [text, background] = ["accent-ink", "accent"];

    // ACT
    const ratio = ratioOf(text, background);

    // ASSERT
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  it("should keep control outlines at 3:1 or more on every night surface", () => {
    // ARRANGE
    const backgrounds = SURFACES;

    // ACT
    const failing = backgrounds.filter((bg) => ratioOf("line-strong", bg) < 3);

    // ASSERT
    expect(failing).toEqual([]);
  });
});

describe.each([
  // The white tile wall of the barbershop page (change xiax-lp-v9-barbershop-film).
  ["tile", { r: 238, g: 240, b: 236 }, { r: 158, g: 27, b: 20 }],
  // The bottle-green wall: hero, film, board and closing call.
  ["bottle", { r: 12, g: 32, b: 25 }, { r: 224, g: 178, b: 94 }],
])("Barbershop %s tokens (styles/tokens.css)", (theme, base, accent) => {
  const tokens = themeColors(TOKENS, theme);
  const ratioOf = (text: string, background: string) => {
    const [fg, bg] = [tokens[text], tokens[background]];
    if (!fg || !bg) throw new Error(`missing ${theme} token: ${fg ? background : text}`);
    return contrastRatio(fg, bg);
  };
  const SURFACES = ["base", "surface", "surface-raised", "grout"];

  it("should use the colours of the film", () => {
    // ARRANGE
    const expected = { base, accent };

    // ACT
    const actual = { base: tokens.base, accent: tokens.accent };

    // ASSERT
    expect(actual).toEqual(expected);
  });

  it("should keep every text colour at 4.5:1 or more on every surface and on the grout lines", () => {
    // ARRANGE
    const pairs = ["ink", "ink-muted", "ink-subtle", "accent"].flatMap((text) => SURFACES.map((bg) => [text, bg] as const));

    // ACT
    const failing = pairs.filter(([text, bg]) => ratioOf(text, bg) < 4.5);

    // ASSERT
    expect(failing).toEqual([]);
  });

  it("should keep the button text at 4.5:1 or more on the accent and outlines at 3:1 or more", () => {
    // ARRANGE
    const outlines = ["base", "surface", "surface-raised"];

    // ACT
    const failing = outlines.filter((bg) => ratioOf("line-strong", bg) < 3);

    // ASSERT
    expect(ratioOf("accent-ink", "accent")).toBeGreaterThanOrEqual(4.5);
    expect(failing).toEqual([]);
  });
});
