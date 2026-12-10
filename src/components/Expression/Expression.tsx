import React from "react";
import Input from "../FormElements/Input/Input";
import { ExpressionInterface } from "../../Interface";
import Button from "../FormElements/Button/Button";

interface ExpressionProps {
  expressionId: string;
  inputValue: string;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  expression: ExpressionInterface;
  onDelete: () => void;
  onToggle: (checked: boolean) => void;
  color: string;
}

const Expression: React.FC<ExpressionProps> = ({
  expressionId,
  inputValue,
  handleInputChange,
  expression,
  onDelete,
  onToggle,
  color,
}) => {
  return (
    <div
      className={`expression-card${expression.formulaError ? " has-error" : ""}`}
      style={{ "--series-color": color } as React.CSSProperties}
    >
      <input
        className="expression-toggle"
        type="checkbox"
        aria-label={`Show ${expressionId}`}
        checked={expression.isEquationShown}
        onChange={(event) => onToggle(event.target.checked)}
      />
      <div className="expression-fields">
        <div className="expression-meta">
          <span className="expression-color" />
          <span>{expressionId}</span>
        </div>
        <div className="expression-equation">
          <label htmlFor={expressionId}>f(x) =</label>
          <Input
            id={expressionId}
            inputValue={inputValue}
            handleInputChange={handleInputChange}
            hasError={Boolean(expression.formulaError)}
            className="border-none bg-transparent text-gray-900 font-mono"
          />
        </div>
        {expression.formulaError && (
          <p className="formula-warning" role="alert">
            {expression.formulaError}
          </p>
        )}
      </div>
      <Button
        onClick={onDelete}
        bgClassName="delete-expression"
        icon={<span>&#10006;</span>}
      />
    </div>
  );
};

export default Expression;
