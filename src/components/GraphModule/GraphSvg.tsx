import React, { useEffect } from "react";
import { ExpressionInterface } from "../../Interface";
import "./GraphSvg.scss";
import AxisComponent from "./Axis/AxisComponent";
import { useProvider } from "../redux/Provider";
import { AxisActionType } from "../redux/reducerTypes";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  xAxisNegativeTickCount,
  xAxisPositiveTickCount,
  yAxisNegativeTickCount,
  yAxisPositiveTickCount,
} from "./Svgconstants";
import DrawExpression from "./DrawExpression/DrawExpression";
import GraphGrid from "./GraphGrid";
import SliderInput from "../FormElements/SliderInput/SliderInput";
import SERIES_COLORS from "./seriesColors";

interface GraphCanvasProps {
  expressionArray: ExpressionInterface[];
}

const GraphSvg: React.FC<GraphCanvasProps> = ({ expressionArray }) => {
  const { state, dispatch } = useProvider();
  const visibleExpressions = expressionArray.filter(
    (expr) => expr.isEquationShown && !expr.formulaError,
  );

  useEffect(() => {
    dispatch({
      type: AxisActionType.SET_X_AXIS,
      value: {
        axisMin: -state.tickXScale * xAxisNegativeTickCount,
        axisMax: state.tickXScale * xAxisPositiveTickCount,
      },
    });
  }, [state.tickXScale]);

  useEffect(() => {
    dispatch({
      type: AxisActionType.SET_Y_AXIS,
      value: {
        axisMin: -state.tickYScale * yAxisNegativeTickCount,
        axisMax: state.tickYScale * yAxisPositiveTickCount,
      },
    });
  }, [state.tickYScale]);

  return (
    <div className="main-canvas-area">
      <div className="graph-header">
        <div>
          <span className="graph-eyebrow">LIVE PREVIEW</span>
          <h2>Function graph</h2>
        </div>
        <span className="graph-count">{visibleExpressions.length} plotted</span>
      </div>
      <div className="graph-body">
        <aside className="graph-legend-panel" aria-label="Shown functions">
          <h3>Shown functions</h3>
          {visibleExpressions.length === 0 ? (
            <p className="graph-empty">Select a function to plot it here.</p>
          ) : (
            <div className="graph-legend">
              {expressionArray.map((expr, idx) =>
                expr.isEquationShown && !expr.formulaError ? (
                  <span key={idx}>
                    <i
                      style={{
                        backgroundColor:
                          SERIES_COLORS[idx % SERIES_COLORS.length],
                      }}
                    />
                    f(x) = {expr.equationInputStr}
                  </span>
                ) : null,
              )}
            </div>
          )}
        </aside>
        <svg
          viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
          preserveAspectRatio="none"
          role="img"
          aria-label="Cartesian graph of the selected functions"
        >
          <defs>
            <clipPath id="plot-area">
              <rect x="0" y="0" width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
            </clipPath>
          </defs>
          <GraphGrid />
          <g clipPath="url(#plot-area)">
            {expressionArray.map((expr, idx) =>
              expr.isEquationShown && !expr.formulaError ? (
                <DrawExpression
                  key={"draw" + idx}
                  expression={expr}
                  color={SERIES_COLORS[idx % SERIES_COLORS.length]}
                />
              ) : null,
            )}
          </g>
          <AxisComponent />
        </svg>
      </div>
      <div className="zoom-level">
        <SliderInput
          id="x-range-slider"
          min={1}
          max={100}
          step={1}
          value={state.tickXScale}
          label={`X-axis range: ${state.xAxisDetails.axisMin} to ${state.xAxisDetails.axisMax}`}
          onChange={(value) => {
            dispatch({
              type: AxisActionType.TICK_X_SCALE,
              value: value,
            });
          }}
        ></SliderInput>
        <SliderInput
          id="y-range-slider"
          min={1}
          max={100}
          step={1}
          value={state.tickYScale}
          label={`Y-axis range: ${state.yAxisDetails.axisMin} to ${state.yAxisDetails.axisMax}`}
          onChange={(value) => {
            dispatch({
              type: AxisActionType.TICK_Y_SCALE,
              value: value,
            });
          }}
        ></SliderInput>
      </div>
    </div>
  );
};

export default GraphSvg;
