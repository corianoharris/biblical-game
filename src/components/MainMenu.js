import React, { useEffect } from 'react';
import anime from 'animejs/lib/anime.es.js';

const MainMenu = ({ gameState }) => {
  const { currentLevel, getCurrentEvent, startGame } = gameState;
  const currentEvent = getCurrentEvent();

  useEffect(() => {
    // Animate the main menu elements when they appear
    anime({
      targets: '.game-title',
      translateY: [-50, 0],
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.mode-btn',
      translateY: [100, 0],
      opacity: [0, 1],
      duration: 800,
      delay: anime.stagger(200, {start: 300}),
      easing: 'easeOutExpo'
    });

    anime({
      targets: '.level-progress',
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 600,
      delay: 500,
      easing: 'easeOutBack'
    });
  }, []);

  const handleModeSelect = (mode) => {
    // Animate button press
    anime({
      targets: `.mode-btn.${mode}`,
      scale: [1, 0.95, 1],
      duration: 200,
      complete: () => startGame(mode)
    });
  };

  const progressPercentage = ((currentLevel - 1) / 4) * 100;

  return (
    <div className="main-menu">
      <div className="container">
        <h1 className="game-title">Biblical Journey</h1>
        <p className="subtitle">Explore the greatest stories of faith through interactive gameplay</p>
        
        <div className="level-progress">
          <h3>Current Level: <span className="level-number">{currentLevel}</span></h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="game-modes">
          <button 
            className="mode-btn hangman" 
            onClick={() => handleModeSelect('hangman')}
          >
            <div className="mode-icon">📝</div>
            <h3>Hangman</h3>
            <p>Discover biblical words and phrases</p>
          </button>
          
          <button 
            className="mode-btn trivia" 
            onClick={() => handleModeSelect('trivia')}
          >
            <div className="mode-icon">❓</div>
            <h3>Trivia</h3>
            <p>Test your biblical knowledge</p>
          </button>
        </div>

        <div className="current-event">
          <h4>Current Biblical Event:</h4>
          <p className="event-name">{currentEvent.name}</p>
          <p className="event-description">{currentEvent.description}</p>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;
