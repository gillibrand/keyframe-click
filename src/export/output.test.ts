import { CssProp } from "@timeline/CssInfo";
import { Layers, SampleLayer } from "@timeline/Layers";
import { describe, expect, test } from "vitest";
import { asJsValue, genKeyframeText, normalizeAtRuleName } from "./output";

describe("normalizeAtRuleName", () => {
  test("unchanged names", () => {
    expect(normalizeAtRuleName("anim")).toBe("anim");
    expect(normalizeAtRuleName("my-anim")).toBe("my-anim");
  });

  test("whitespace", () => {
    expect(normalizeAtRuleName("my anim")).toBe("my-anim");
    expect(normalizeAtRuleName(" my-anim ")).toBe("-my-anim-");
  });

  test("leading double dashes", () => {
    expect(normalizeAtRuleName("--my-anim")).toBe("-my-anim");
    expect(normalizeAtRuleName("---my-anim")).toBe("-my-anim");
    expect(normalizeAtRuleName("------my-anim")).toBe("-my-anim");
  });

  test("leading leading numbers", () => {
    expect(normalizeAtRuleName("10-my-anim")).toBe("-my-anim");
    expect(normalizeAtRuleName("1-my-anim")).toBe("-my-anim");
    expect(normalizeAtRuleName("1--my-anim")).toBe("-my-anim");
    expect(normalizeAtRuleName("-1abc")).toBe("-abc");
    expect(normalizeAtRuleName("-1-2abc")).toBe("-abc");
  });

  test("only illegal characters", () => {
    expect(normalizeAtRuleName("")).toBe("");
    expect(normalizeAtRuleName("-")).toBe("_");
    expect(normalizeAtRuleName("2")).toBe("_");
  });

  test("wacky stuff", () => {
    expect(normalizeAtRuleName("this-&#*!)(-thing")).toBe("this--------thing");
    expect(normalizeAtRuleName("&*(this-&#*!)(-thing&*(")).toBe("-this--------thing---");
  });

  test("with forbidden keyword", () => {
    // unset, initial, and inherit), as well as none.
    expect(normalizeAtRuleName("unset")).toBe("unset-");
    expect(normalizeAtRuleName("initial")).toBe("initial-");
    expect(normalizeAtRuleName("inherit")).toBe("inherit-");
    expect(normalizeAtRuleName("none")).toBe("none-");
    expect(normalizeAtRuleName("None")).toBe("None-");
    expect(normalizeAtRuleName("revert")).toBe("revert-");
  });
});

describe("asJsValue", () => {
  test("numbers", () => {
    expect(asJsValue("0")).toBe("0");
    expect(asJsValue("123")).toBe("123");
    expect(asJsValue("-1")).toBe("-1");
  });

  test("whitespace", () => {
    expect(asJsValue("0 1")).toBe('"0 1"');
    expect(asJsValue(" 1")).toBe(" 1");
    expect(asJsValue("123 456")).toBe('"123 456"');
    expect(asJsValue("")).toBe('""');
    expect(asJsValue(" ")).toBe('" "');
  });

  test("units", () => {
    expect(asJsValue("1turn")).toBe('"1turn"');
    expect(asJsValue("12.3px")).toBe('"12.3px"');
    expect(asJsValue("12.3px")).toBe('"12.3px"');
  });
});

describe("genKeyframeText", () => {
  /** Fakes just the part of `Layers` needed for output. Points are x, y pairs. */
  function fakeLayers(...layers: [CssProp, [number, number][], isFlipped?: boolean][]) {
    const samples: SampleLayer[] = layers.map(([cssProp, points, isFlipped = false]) => ({
      cssProp,
      isFlipped,
      units: "%",
      userSamples: points.map(([x, y]) => ({ x, y })),
    }));
    return { getAllUserSamples: () => samples } as Layers;
  }

  const scaleY: [CssProp, [number, number][]] = [
    "scaleY",
    [
      [0, 100],
      [100, 100],
    ],
  ];

  test("late starting scale begins at 100%", () => {
    const layers = fakeLayers(scaleY, ["scaleX", [[50, 200]]]);
    expect(genKeyframeText(layers, "css")).toContain("0% {\n  scale: 100% 100%;");
  });

  test("late starting flipped scale begins at 100%", () => {
    const layers = fakeLayers(scaleY, ["scaleX", [[50, 200]], true]);
    const css = genKeyframeText(layers, "css");
    expect(css).toContain("0% {\n  scale: 100% 100%;");
    expect(css).toContain("50% {\n  scale: -200% 100%;");
  });

  test("JavaScript offsets keep full precision", () => {
    const layers = fakeLayers([
      "opacity",
      [
        [0, 0],
        [12.5, 10],
        [13, 20],
        [33.33, 30],
        [100, 100],
      ],
    ]);
    const offsets = genKeyframeText(layers, "js").match(/offset: [\d.]+/g);
    expect(offsets).toEqual([
      "offset: 0",
      "offset: 0.125",
      "offset: 0.13",
      "offset: 0.3333",
      "offset: 1",
    ]);
  });
});
