import React, { Component } from 'react';
import Question from './Question';
import Result from './Result';

export default class QuizApp extends Component {
  constructor(props) {
    super(props);

    this.state = {
      questions: [
        {
          id: 1,
          question: 'What is the capital of France?',
          options: ['Paris', 'London', 'Berlin', 'Madrid'],
          answer: 'Paris'
        },
        {
          id: 2,
          question: 'What is the largest planet in our solar system?',
          options: ['Jupiter', 'Saturn', 'Mars', 'Earth'],
          answer: 'Jupiter'
        }
      ],

      currentQuestion: 0,
      selectedAnswer: '',
      score: 0,
      quizEnd: false
    };
  }

  handleSelectOption = (selectedOption) => {
    const { questions, currentQuestion, score } = this.state;

    const currentQ = questions[currentQuestion];

    let newScore = score;

    if (selectedOption === currentQ.answer) {
      newScore += 1;
    }

    if (currentQuestion < questions.length - 1) {
      this.setState({
        selectedAnswer: selectedOption,
        score: newScore,
        currentQuestion: currentQuestion + 1
      });
    } else {
      this.setState({
        selectedAnswer: selectedOption,
        score: newScore,
        quizEnd: true
      });
    }
  };

  handleReplay = () => {
    this.setState({
      currentQuestion: 0,
      selectedAnswer: '',
      score: 0,
      quizEnd: false
    });
  };

  render() {
    const {
      questions,
      currentQuestion,
      selectedAnswer,
      score,
      quizEnd
    } = this.state;

    return (
      <div className="quiz-app-container">
        {quizEnd ? (
          <Result
            score={score}
            totalQuestions={questions.length}
            onReplay={this.handleReplay}
          />
        ) : (
          <Question
            question={questions[currentQuestion]}
            selectedAnswer={selectedAnswer}
            onSelectOption={this.handleSelectOption}
          />
        )}
      </div>
    );
  }
}
