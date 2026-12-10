import { ChangeEvent, SetStateAction } from "react";
import Expression from "../Expression/Expression";
import { ExpressionInterface } from "../../Interface";
import Button from "../FormElements/Button/Button";
import { parseFormula } from "./formulaParser";
import SERIES_COLORS from "../GraphModule/seriesColors";

const formulaExamples = [
  "x^2",
  "x^3 - 3*x",
  "2*x^2 - 3*x + 1",
  "-0.5*x^2 + 4",
  "1/x",
  "1/x^2 - 2/x",
];

interface ExpressionSelectorProps {
  expressionArray: ExpressionInterface[];
  setExpressionArray: React.Dispatch<SetStateAction<ExpressionInterface[]>>;
}
const ExpressionSelector: React.FC<ExpressionSelectorProps> = ({
  expressionArray,
  setExpressionArray,
}) => {
  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const inputValue = event.target.value;
    setExpressionArray((prv) => {
      const newArray = [...prv];
      const parsed = parseFormula(inputValue);
      newArray[index] = {
        ...newArray[index],
        equationInputStr: inputValue,
        equationParamters: parsed.parameters,
        formulaError: parsed.error,
      };
      return newArray;
    });
  };

  const handleCheckboxChange = (index: number, checked: boolean) => {
    setExpressionArray((prev) => {
      const newExpression = [...prev];
      newExpression[index] = {
        ...newExpression[index],
        isEquationShown: checked,
      };
      return newExpression;
    });
  };

  const handleAddExpression = () => {
    setExpressionArray((prev) => [
      ...prev,
      {
        equationInputStr: "x",
        isEquationShown: false,
        equationParamters: {
          equationParamtersArray: [{ coefficient: 1, power: 1 }],
          constant: 0,
        },
      },
    ]);
  };

  const handleAddExample = (formula: string) => {
    const parsed = parseFormula(formula);
    setExpressionArray((prev) => [
      ...prev,
      {
        equationInputStr: formula,
        isEquationShown: true,
        equationParamters: parsed.parameters,
        formulaError: parsed.error,
      },
    ]);
  };

  const handleDeleteExpression = (index: number) => {
    setExpressionArray((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="expressions-section">
      <div className="expressions-heading">
        <span>Expressions</span>
        <span className="expression-count">{expressionArray.length}</span>
      </div>
      <Button onClick={handleAddExpression} bgClassName="add-function">
        + Add Function
      </Button>
      <div className="example-presets" aria-label="Quick formula examples">
        <span>Try a formula</span>
        <div>
          {formulaExamples.map((formula) => (
            <button
              type="button"
              key={formula}
              onClick={() => handleAddExample(formula)}
            >
              {formula}
            </button>
          ))}
        </div>
      </div>
      <div className="expression-list">
        {expressionArray.map((expression, index) => (
          <Expression
            key={index}
            expressionId={`expression${index}`}
            inputValue={expression.equationInputStr}
            expression={expression}
            color={SERIES_COLORS[index % SERIES_COLORS.length]}
            handleInputChange={(e) => handleInputChange(e, index)}
            onToggle={(checked) => handleCheckboxChange(index, checked)}
            onDelete={() => handleDeleteExpression(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default ExpressionSelector;
