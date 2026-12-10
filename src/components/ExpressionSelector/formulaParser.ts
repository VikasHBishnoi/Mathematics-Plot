import { ExpressionParameters } from "../../Interface";

export type FormulaResult = {
  parameters: {
    equationParamtersArray: ExpressionParameters[];
    constant: number;
  };
  error?: string;
};

const numberPattern = "(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
const termPattern = new RegExp(
  `^([+-]?)(?:(?:(${numberPattern})\\*?x|x)(?:\\^(\\d+))?|(${numberPattern}))$`,
  "i",
);

export function parseFormula(value: string): FormulaResult {
  const input = value.replace(/\s+/g, "").toLowerCase();
  const empty = { equationParamtersArray: [], constant: 0 };
  if (!input) return { parameters: empty, error: "Enter a formula to plot." };

  const terms = input.match(/[+-]?[^+-]+/g) ?? [];
  if (terms.join("") !== input) {
    return {
      parameters: empty,
      error:
        "Check the operators and write each term with + or - between terms.",
    };
  }

  const equationParamtersArray: ExpressionParameters[] = [];
  let constant = 0;
  for (const term of terms) {
    const match = term.match(termPattern);
    if (!match) {
      return {
        parameters: empty,
        error:
          "Use a polynomial such as x^2 - 3*x + 1. A coefficient is optional (x^2 means 1x^2). Only x, numbers, +, -, *, and whole-number powers are supported.",
      };
    }
    const sign = match[1] === "-" ? -1 : 1;
    if (match[4] !== undefined) {
      const value = Number(match[4]);
      if (!Number.isFinite(value) || value > 1e9) {
        return {
          parameters: empty,
          error:
            "Keep constants at or below 1,000,000,000 so the graph stays readable.",
        };
      }
      constant += sign * value;
    } else {
      const coefficient =
        sign * (match[2] === undefined ? 1 : Number(match[2]));
      const power = match[3] === undefined ? 1 : Number(match[3]);
      if (!Number.isFinite(coefficient) || Math.abs(coefficient) > 1e9) {
        return {
          parameters: empty,
          error:
            "Keep coefficients at or below 1,000,000,000 so the graph stays readable.",
        };
      }
      if (power > 12) {
        return {
          parameters: empty,
          error: "Powers from 0 to 12 are supported.",
        };
      }
      equationParamtersArray.push({
        coefficient,
        power,
      });
    }
  }

  return { parameters: { equationParamtersArray, constant } };
}
