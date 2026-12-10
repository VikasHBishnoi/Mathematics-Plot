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
  `^([+-]?)(?:(?:(${numberPattern})\\*?x|x)(?:\\^([+-]?\\d+))?|(${numberPattern})\\/x(?:\\^(\\d+))?|(${numberPattern}))$`,
  "i",
);

function splitTerms(input: string): string[] {
  const terms: string[] = [];
  let start = 0;
  for (let index = 1; index < input.length; index += 1) {
    const character = input[index];
    if ((character === "+" || character === "-") && input[index - 1] !== "^") {
      terms.push(input.slice(start, index));
      start = index;
    }
  }
  terms.push(input.slice(start));
  return terms;
}

export function parseFormula(value: string): FormulaResult {
  const input = value.replace(/\s+/g, "").toLowerCase();
  const empty = { equationParamtersArray: [], constant: 0 };
  if (!input) return { parameters: empty, error: "Enter a formula to plot." };

  const terms = splitTerms(input);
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
          "Use terms such as x^2, x^-1, or 1/x. Only division by powers of x is supported; parentheses and other functions are not.",
      };
    }
    const sign = match[1] === "-" ? -1 : 1;
    if (match[6] !== undefined) {
      const value = Number(match[6]);
      if (!Number.isFinite(value) || value > 1e9) {
        return {
          parameters: empty,
          error:
            "Keep constants at or below 1,000,000,000 so the graph stays readable.",
        };
      }
      constant += sign * value;
    } else {
      const isDivision = match[4] !== undefined;
      const coefficient =
        sign * Number(isDivision ? (match[4] ?? 1) : (match[2] ?? 1));
      const power = isDivision
        ? -(match[5] === undefined ? 1 : Number(match[5]))
        : match[3] === undefined
          ? 1
          : Number(match[3]);
      if (!Number.isFinite(coefficient) || Math.abs(coefficient) > 1e9) {
        return {
          parameters: empty,
          error:
            "Keep coefficients at or below 1,000,000,000 so the graph stays readable.",
        };
      }
      if (Math.abs(power) > 12) {
        return {
          parameters: empty,
          error: "Powers from -12 to 12 are supported.",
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
