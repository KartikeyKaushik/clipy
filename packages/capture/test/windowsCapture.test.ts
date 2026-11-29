import { describe, expect, it } from "vitest";
import { windowsVideoPlans } from "../src/capture.js";

describe("Windows monitor capture fallback", () => {
  it("does not fall back to the entire desktop when monitor bounds are unknown", () => {
    expect(windowsVideoPlans(7, null)).toEqual([
      { backend: "ddagrab", outputIndex: 7 },
    ]);
  });

  it("preserves the selected DXGI output index", () => {
    expect(windowsVideoPlans(2, null)[0]).toEqual({
      backend: "ddagrab",
      outputIndex: 2,
    });
  });
});
