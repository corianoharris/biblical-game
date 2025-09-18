import React, { useState, useEffect, useCallback } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { TRIVIA_DATA } from '../data/gameData';

const TriviaGame = ({ gameState }) => {
  const { currentLevel, getCurrentEvent, backToMenu, completeLevel } = gameState;
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [questionsCompleted, setQuestionsCompleted] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'complete'

  const currentEvent = getCurrentEvent();
  const totalQuestions = 3; // Number of questions per level

  // Initialize questions for current level
  useEffect(() => {
    const levelQuestions = TRIVIA_DATA[currentLevel] || TRIVIA_DATA[1];
    // Shuffle and take required number of questions
    const shuffledQuestions = [...levelQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffledQuestions.slice(0, totalQuestions));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setQuestionsCompleted(0);
    setGameStatus('playing');

    // Animate entrance
    anime({
      targets: '.trivia-container',
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'easeOutExpo'
    });
  }, [currentLevel]);

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = useCallback((answerIndex) => {
    if (selectedAnswer !== null || showFeedback) return;

    setSelectedAnswer(answerIndex);
    setShowFeedback(true);

    const isCorrect = answerIndex === currentQuestion.correct;

    // Animate answer selection
    anime({
      targets: `.option-btn:nth-child(${answerIndex + 1})`,
      backgroundColor: isCorrect ? '#51cf66' : '#ff6b6b',
      scale: [1, 1.05, 1],
      duration: 300
    });

    // Highlight correct answer if wrong was selected
    if (!isCorrect) {
      setTimeout(() => {
        anime({
          targets: `.option-btn:nth-child(${currentQuestion.correct + 1})`,
          backgroundColor: '#51cf66',
          scale: [1, 1.05, 1],
          duration: 300
        });
      }, 500);
    }

    // Show encouraging message regardless of answer
    setTimeout(() => {
      if (isCorrect) {
        anime({
          targets: '.feedback-message',
          scale: [0.8, 1],
          opacity: [0, 1],
          duration: 400,
          easing: 'easeOutBack'
        });
      }
    }, 800);
  }, [selectedAnswer, showFeedback, currentQuestion]);

  const handleNextQuestion = useCallback(() => {
    const newCompleted = questionsCompleted + 1;
    setQuestionsCompleted(newCompleted);

    if (newCompleted >= totalQuestions) {
      // Complete the level
      setGameStatus('complete');
      setTimeout(() => {
        completeLevel();
      }, 1500);
    } else {
      // Move to next question
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);

      // Animate question transition
      anime({
        targets: '.question-container',
        translateX: [-30, 0],
        opacity: [0, 1],
        duration: 600,
        easing: 'easeOutExpo'
      });
    }
  }, [questionsCompleted, totalQuestions, completeLevel]);

  const renderOptions = () => {
    if (!currentQuestion) return null;

    return currentQuestion.options.map((option, index) => (
      <button
        key={index}
        className={`option-btn ${selectedAnswer === index ? 'selected' : ''}`}
        onClick={() => handleAnswerSelect(index)}
        disabled={showFeedback}
      >
        {option}
      </button>
    ));
  };

  const renderFeedback = () => {
    if (!showFeedback || !currentQuestion) return null;

    const isCorrect = selectedAnswer === currentQuestion.correct;
    
    return (
      <div className="trivia-feedback">
        <div className="feedback-message">
          <h4>{isCorrect ? '🎉 Excellent!' : '📚 Great effort!'}</h4>
          <p>{currentQuestion.explanation}</p>
          {!isCorrect && (
            <p className="encouragement">
              Every question helps you grow in wisdom and knowledge!
            </p>
          )}
        </div>
        <button 
          className="next-btn" 
          onClick={handleNextQuestion}
        >
          {questionsCompleted + 1 >= totalQuestions ? 'Complete Level' : 'Next Question'}
        </button>
      </div>
    );
  };

  if (!currentQuestion) return <div>Loading...</div>;

  return (
    <div className="trivia-game">
      <div className="container">
        <div className="game-header">
          <button className="back-btn" onClick={backToMenu}>
            ← Back to Menu
          </button>
          <div className="level-info">
            <span>Level {currentLevel}</span>
            <span className="event-name">{currentEvent.name}</span>
          </div>
        </div>

        <div className="trivia-container">
          <div className="question-counter">
            <span>
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <div className="progress-dots">
              {Array.from({ length: totalQuestions }, (_, i) => (
                <div
                  key={i}
                  className={`dot ${i <= currentQuestionIndex ? 'active' : ''}`}
                />
              ))}
            </div>
          </div>

          <div className="question-container">
            <h3 className="question">{currentQuestion.question}</h3>
            <div className="options-container">
              {renderOptions()}
            </div>
          </div>

          {renderFeedback()}

          {gameStatus === 'complete' && (
            <div className="completion-message">
              <h2>🏆 Level Complete!</h2>
              <p>You've successfully explored {currentEvent.name}!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TriviaGame;
