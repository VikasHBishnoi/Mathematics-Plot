import React, { useState } from "react";
import "./Header.scss";
import FeedbackPopup from "../FeedbackPopup/FeedbackPopup";

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const [showFeedback, setShowFeedback] = useState(false);

  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>
      <button
        className="info-btn"
        onClick={() => setShowFeedback(true)}
        aria-haspopup="dialog"
      >
        Formula guide <span aria-hidden="true">↗</span>
      </button>
      <FeedbackPopup
        title={"Formula guide"}
        open={showFeedback}
        onClose={() => setShowFeedback(false)}
        buttons={[{ label: "Close", onClick: () => setShowFeedback(false) }]}
      >
        <p className="guide-intro">
          Enter a function of <code>x</code>. The graph updates as you edit.
        </p>
        <div className="guide-rules">
          <div>
            <strong>Operators</strong>
            <span>
              Use <code>+</code> and <code>-</code> between terms. The
              coefficient can be omitted (<code>x^2</code> means{" "}
              <code>1x^2</code>). Multiplication can be implicit (
              <code>2x</code>) or use <code>*</code> (<code>2*x</code>). Write
              reciprocals as <code>1/x</code> or <code>x^-1</code>.
            </span>
          </div>
          <div>
            <strong>Powers</strong>
            <span>
              Use <code>^</code> followed by a whole number from -12 to 12,
              like <code>x^3</code> or <code>x^-2</code>. Negative powers are
              undefined at <code>x = 0</code>, so the graph shows separate
              branches there. Constants and decimal coefficients are
              supported.
            </span>
          </div>
          <div>
            <strong>Limits</strong>
            <span>
              One variable (<code>x</code>) is supported. Division by powers
              of <code>x</code> works; parentheses, division by other
              expressions, and functions such as <code>sin</code> are not
              supported yet.
            </span>
          </div>
        </div>
        <h3 className="guide-examples-title">Examples</h3>
        <div className="guide-examples">
          <code>x^2</code>
          <code>x^-1</code>
          <code>1/x</code>
          <code>2/x^2 - 3/x</code>
          <code>x^3 - 3*x</code>
          <code>2*x^2 - 3*x + 1</code>
          <code>-0.5*x^2 + 4</code>
          <code>3x^4 - 5x + 7</code>
          <code>x - 2</code>
        </div>
      </FeedbackPopup>
    </header>
  );
};

export default Header;
