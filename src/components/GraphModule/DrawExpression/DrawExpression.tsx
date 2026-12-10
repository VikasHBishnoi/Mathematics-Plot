import React from "react";
import { ExpressionInterface } from "../../../Interface";
import { useProvider } from "../../redux/Provider";
import { xToSvg, yToSvg } from "../HelperFunction/HelperFunction";
import { CANVAS_WIDTH } from "../Svgconstants";

interface DrawExpressionProps {
  expression: ExpressionInterface;
  color?: string;
  step?: number; // How fine the points are (smaller = smoother)
}

const DrawExpression: React.FC<DrawExpressionProps> = ({
  expression,
  color = "blue",
  step,
}) => {
  const { state } = useProvider();
  const { axisMin: xMin, axisMax: xMax } = state.xAxisDetails;
  const { axisMin: yMin, axisMax: yMax } = state.yAxisDetails;

  // Evaluate the sum of coefficient-power terms at x.
  const evaluate = (x: number) => {
    let sum = 0;
    for (const param of expression.equationParamters.equationParamtersArray) {
      const currentElement = param.coefficient * Math.pow(x, param.power);
      sum += currentElement;
    }
    sum += expression.equationParamters.constant;
    return sum;
  };

  const sampleStep = step ?? (xMax - xMin) / (CANVAS_WIDTH * 1.5);
  const hasNegativePower =
    expression.equationParamters.equationParamtersArray.some(
      (param) => param.power < 0,
    );
  const segments: { x: number; y: number }[][] = [[]];
  let hasSplitAtZero = false;
  for (let x = xMin; x <= xMax; x += sampleStep) {
    if (hasNegativePower && xMin < 0 && x >= 0 && !hasSplitAtZero) {
      if (segments[segments.length - 1].length > 0) segments.push([]);
      hasSplitAtZero = true;
    }
    const y = evaluate(x);
    if (!Number.isFinite(y) || y < yMin || y > yMax) {
      if (segments[segments.length - 1].length > 0) segments.push([]);
      continue;
    }
    segments[segments.length - 1].push({
      x: xToSvg(x, xMin, xMax),
      y: yToSvg(y, yMin, yMax),
    });
  }

  return (
    <g>
      {segments.map((segment, index) =>
        segment.length > 1 ? (
          <polyline
            key={index}
            points={segment.map((point) => `${point.x},${point.y}`).join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ) : null,
      )}
    </g>
  );
};

export default DrawExpression;
