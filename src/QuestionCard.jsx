import React from "react";
import "./QuestionCard.css";

const QuestionCard = ({ question, onOptionSelect }) => {
  return (
    <div className="question-card">
      <h2>{question.text}</h2>

      <div className="options">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onOptionSelect(option)}
            className="option-button"
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
