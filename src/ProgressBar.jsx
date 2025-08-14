import React from "react";
import "./ProgressBar.css";

const ProgressBar = ({ currentQuestion, totalQuestions }) => {
  const progressPercentage = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="progress-bar-container">
      <div
        className="progress-bar-fill"
        style={{ width: `${progressPercentage}%` }}
      ></div>
      <span className="progress-bar-text">
        {currentQuestion} / {totalQuestions}
      </span>
    </div>
  );
};

export default ProgressBar;
