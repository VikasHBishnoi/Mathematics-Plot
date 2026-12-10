import React from "react";
import { useProvider } from "../redux/Provider";
import { xToSvg, yToSvg } from "./HelperFunction/HelperFunction";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./Svgconstants";

const GraphGrid: React.FC = () => {
  const { state } = useProvider();
  const { axisMin: xMin, axisMax: xMax } = state.xAxisDetails;
  const { axisMin: yMin, axisMax: yMax } = state.yAxisDetails;
  const xStep = state.tickXScale;
  const yStep = state.tickYScale;
  const xStart = Math.ceil(xMin / xStep) * xStep;
  const yStart = Math.ceil(yMin / yStep) * yStep;
  const xLines: number[] = [];
  const yLines: number[] = [];
  for (let value = xStart; value <= xMax && xLines.length < 200; value += xStep)
    xLines.push(value);
  for (let value = yStart; value <= yMax && yLines.length < 200; value += yStep)
    yLines.push(value);

  return (
    <g aria-hidden="true">
      {xLines.map((value) => (
        <line
          key={`xgrid-${value}`}
          x1={xToSvg(value, xMin, xMax)}
          x2={xToSvg(value, xMin, xMax)}
          y1={0}
          y2={CANVAS_HEIGHT}
          stroke="#edf0f5"
          strokeWidth={1}
        />
      ))}
      {yLines.map((value) => (
        <line
          key={`ygrid-${value}`}
          x1={0}
          x2={CANVAS_WIDTH}
          y1={yToSvg(value, yMin, yMax)}
          y2={yToSvg(value, yMin, yMax)}
          stroke="#edf0f5"
          strokeWidth={1}
        />
      ))}
    </g>
  );
};

export default GraphGrid;
