import React, { useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { BIBLICAL_EVENTS } from '../data/gameData';

const LevelComplete = ({ gameState }) => {
  const { currentLevel, nextLevel, backToMenu, setGameScreen } = gameState;
  const currentEvent = BIBLICAL_EVENTS.find(event => event.id === currentLevel);
  const nextEvent = BIBLICAL_EVENTS.find(event => event.id === currentLevel + 1);

  useEffect(() => {
    // Celebration animation
    anime({
      targets: '.celebration h1',
      scale: [0.5, 1.2, 1],
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeOutElastic(1, .8)'
    });

    anime({
      targets: '.level-stats',
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      delay: 500,
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.level-complete-actions button',
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(200, {start: 1000}),
      easing: 'easeOutExpo'
    });

    // Particle effect animation
    anime({
      targets: '.celebration::before',
      rotate: '1turn',
      duration: 2000,
      loop: true,
      easing: 'linear'
    });
  }, []);

  const handleContinueJourney = () => {
    anime({
      targets: '.level-complete',
      opacity: [1, 0],
      duration: 300,
      complete: () => nextLevel()
    });
  };

  const handlePlayAgain = () => {
    anime({
      targets: '.level-complete',
      opacity: [1, 0],
      duration: 300,
      complete: () => setGameScreen('menu')
    });
  };

  const handleBackToMain = () => {
    anime({
      targets: '.level-complete',
      opacity: [1, 0],
      duration: 300,
      complete: () => backToMenu()
    });
  };

  return (
    <div className="level-complete">
      <div className="container">
        <div className="celebration">
          <h1>🎉 Level Complete! 🎉</h1>
          <p className="completion-message">
            You've successfully completed <strong>{currentEvent?.name}</strong>!
          </p>
          
          <div className="level-stats">
            <div className="achievement">
              <div className="achievement-icon">⭐</div>
              <p>You're growing in wisdom and faith!</p>
            </div>
            
            <div className="biblical-insight">
              <h4>Biblical Insight</h4>
              <p>{currentEvent?.description}</p>
            </div>

            {nextEvent && (
              <div className="next-level-preview">
                <h4>Next Adventure:</h4>
                <p className="next-event-name">{nextEvent.name}</p>
                <p className="next-event-description">{nextEvent.description}</p>
              </div>
            )}
          </div>

          <div className="level-complete-actions">
            {currentLevel < 5 ? (
              <button 
                className="primary-btn"
                onClick={handleContinueJourney}
              >
                Continue Journey →
              </button>
            ) : (
              <button 
                className="primary-btn"
                onClick={() => setGameScreen('gameComplete')}
              >
                View Journey Complete →
              </button>
            )}
            
            <button 
              className="secondary-btn"
              onClick={handlePlayAgain}
            >
              Play This Level Again
            </button>
            
            <button 
              className="secondary-btn"
              onClick={handleBackToMain}
            >
              Main Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LevelComplete;
