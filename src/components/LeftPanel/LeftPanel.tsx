import { SetStateAction } from "react";
import ExpressionSelector from "../ExpressionSelector/ExpressionSelector";
import { ExpressionInterface } from "../../Interface";

interface LeftPanelProps {
  expressionArray: ExpressionInterface[];
  setExpressionArray: React.Dispatch<
    React.SetStateAction<ExpressionInterface[]>
  >;
}

const LeftPanel: React.FC<LeftPanelProps> = ({
  expressionArray,
  setExpressionArray,
}) => {
  return (
    <aside className="left-panel">
      <div className="panel-brand">
        <div className="panel-mark" aria-hidden="true">
          ƒ
        </div>
        <div>
          <h2>MathPlot</h2>
          <p>Explore functions visually</p>
        </div>
      </div>
      <ExpressionSelector
        expressionArray={expressionArray}
        setExpressionArray={setExpressionArray}
      />
    </aside>
  );
};

export default LeftPanel;
