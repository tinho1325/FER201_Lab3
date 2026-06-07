import React from 'react';

export default function Result({ score, totalQuestions, onReplay }) {
  return (
    <div className="results-container">
      <h1 className="quiz-ended-title">Quiz Completed</h1>

      <h2 className="score-title">
        Your Score: {score} / {totalQuestions}
      </h2>

      <button className="replay-btn" onClick={onReplay}>
        Replay Quiz
      </button>
    </div>
  );
}
