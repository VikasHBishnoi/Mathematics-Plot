import { describe, expect, it } from "vitest";
import { parseFormula } from "./formulaParser";

describe("parseFormula", () => {
  it("treats an omitted coefficient as one", () => {
    expect(parseFormula("x^2")).toEqual({
      parameters: {
        equationParamtersArray: [{ coefficient: 1, power: 2 }],
        constant: 0,
      },
    });
    expect(parseFormula("1x^2")).toEqual(parseFormula("x^2"));
  });

  it("parses negative powers and reciprocal notation equivalently", () => {
    expect(parseFormula("x^-1")).toEqual(parseFormula("1/x"));
    expect(parseFormula("1/x").parameters.equationParamtersArray).toEqual([
      { coefficient: 1, power: -1 },
    ]);
  });

  it("parses mixed reciprocal terms and constants", () => {
    expect(parseFormula("1/x^2 - 2/x + 3")).toEqual({
      parameters: {
        equationParamtersArray: [
          { coefficient: 1, power: -2 },
          { coefficient: -2, power: -1 },
        ],
        constant: 3,
      },
    });
  });

  it("continues to parse implicit multiplication and polynomial terms", () => {
    expect(parseFormula("3x^2 - 2x + 1")).toEqual({
      parameters: {
        equationParamtersArray: [
          { coefficient: 3, power: 2 },
          { coefficient: -2, power: 1 },
        ],
        constant: 1,
      },
    });
  });

  it("rejects unsupported powers and general division", () => {
    expect(parseFormula("x^-13").error).toBeTruthy();
    expect(parseFormula("1/(x + 1)").error).toBeTruthy();
  });
});
