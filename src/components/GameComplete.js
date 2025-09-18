import React, { useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { BIBLICAL_EVENTS } from '../data/gameData';

const GameComplete = ({ gameState }) => {
  const { resetGame, backToMenu } = gameState;

  useEffect(() => {
    // Grand celebration animation
    anime({
      targets: '.game-complete h1',
      scale: [0.3, 1.3, 1],
      opacity: [0, 1],
      duration: 1500,
      easing: 'easeOutElastic(1, .6)'
    });

    anime({
      targets: '.completion-stats',
      translateY: [100, 0],
      opacity: [0, 1],
      duration: 1000,
      delay: 800,
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.journey-item',
      translateX: [-50, 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(200, {start: 1200}),
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.game-complete-actions button',
      translateY: [40, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(150, {start: 2000}),
      easing: 'easeOutExpo'
    });

    // Continuous celebration effect
    anime({
      targets: '.celebration-bg',
      rotate: '1turn',
      duration: 10000,
      loop: true,
      easing: 'linear'
    });
  }, []);

  const handleRestartJourney = () => {
    anime({
      targets: '.game-complete',
      scale: [1, 0.8],
      opacity: [1, 0],
      duration: 500,
      complete: () => resetGame()
    });
  };

  const handleReturnToMain = () => {
    anime({
      targets: '.game-complete',
      scale: [1, 0.8],
      opacity: [1, 0],
      duration: 500,
      complete: () => backToMenu()
    });
  };

  return (
    <div className="game-complete">
      <div className="celebration-bg"></div>
      <div className="container">
        <div className="celebration">
          <h1>🏆 Biblical Journey Complete! 🏆</h1>
          <p className="main-message">
            Congratulations! You've completed your spiritual journey through 
            the greatest stories of faith in biblical history!
          </p>
          
          <div className="completion-stats">
            <h3>Your Spiritual Journey:</h3>
            <div className="journey-list">
              {BIBLICAL_EVENTS.map((event, index) => (
                <div key={event.id} className="journey-item">
                  <div className="journey-icon">✓</div>
                  <div className="journey-content">
                    <h4>{event.name}</h4>
                    <p>{event.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="final-blessing">
              <div className="blessing-icon">🙏</div>
              <h4>Blessing</h4>
              <p>
                "Your word is a lamp for my feet, a light on my path." - Psalm 119:105
              </p>
              <p className="blessing-message">
                Through this journey, you've explored the foundational stories of faith. 
                May these timeless truths continue to guide and inspire you in your own spiritual journey.
              </p>
            </div>
          </div>

          <div className="game-complete-actions">
            <button 
              className="primary-btn"
              onClick={handleRestartJourney}
            >
              🔄 Start New Journey
            </button>
            
            <button 
              className="secondary-btn"
              onClick={handleReturnToMain}
            >
              📖 Return to Main Menu
            </button>
          </div>

          <div className="share-achievement">
            <p>Share your achievement:</p>
            <p className="achievement-text">
              "I just completed the Biblical Journey game, exploring 5 key events in biblical history! 🎉"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameComplete;
