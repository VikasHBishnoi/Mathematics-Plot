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

  // Evaluate the polynomial at x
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
  const points: { x: number; y: number }[] = [];
  for (let x = xMin; x <= xMax; x += sampleStep) {
    const y = evaluate(x);
    if (!Number.isFinite(y)) continue;
    points.push({ x: xToSvg(x, xMin, xMax), y: yToSvg(y, yMin, yMax) });
  }

  // Convert points to SVG polyline string
  const pointsStr = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <polyline
      points={pointsStr}
      fill="none"
      stroke={color}
      strokeWidth={2.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
};

export default DrawExpression;
