import React from 'react';

export default function Question({ question, selectedAnswer, onSelectOption }) {
  if (!question) return null;

  return (
    <div className="question-container">
      <h2>Quiz Application</h2>

      <h3>Question {question.id}</h3>

      <p className="question-text">{question.question}</p>

      <div className="options-box">
        {question.options.map((option, index) => (
          <div key={index} className="option-row">
            <button
              className={`option-button ${
                selectedAnswer === option ? 'selected' : ''
              }`}
              onClick={() => onSelectOption(option)}
            >
              {option}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
