import React, { useState, useEffect, useCallback } from 'react';
import anime from 'animejs/lib/anime.es.js';
import { HANGMAN_DATA } from '../data/gameData';

const HangmanGame = ({ gameState }) => {
  const { currentLevel, getCurrentEvent, backToMenu, completeLevel } = gameState;
  const [currentWord, setCurrentWord] = useState(null);
  const [guessedLetters, setGuessedLetters] = useState(new Set());
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'won', 'helping'
  const [showMessage, setShowMessage] = useState('');

  const currentEvent = getCurrentEvent();
  const maxWrongGuesses = 6;

  // Initialize game with random word from current level
  useEffect(() => {
    const levelWords = HANGMAN_DATA[currentLevel] || HANGMAN_DATA[1];
    const randomWord = levelWords[Math.floor(Math.random() * levelWords.length)];
    setCurrentWord(randomWord);
    setGuessedLetters(new Set());
    setWrongGuesses(0);
    setGameStatus('playing');
    setShowMessage('');

    // Animate entrance
    anime({
      targets: '.hangman-container',
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'easeOutExpo'
    });
  }, [currentLevel]);

  // Check win condition
  useEffect(() => {
    if (!currentWord) return;

    const wordLetters = currentWord.word.replace(/\s/g, '').split('');
    const hasWon = wordLetters.every(letter => guessedLetters.has(letter));

    if (hasWon && gameStatus === 'playing') {
      setGameStatus('won');
      setShowMessage('Excellent! You discovered the biblical word!');
      
      // Animate success
      anime({
        targets: '.word-display .letter',
        scale: [1, 1.2, 1],
        duration: 300,
        delay: anime.stagger(100),
        complete: () => {
          setTimeout(() => {
            completeLevel();
          }, 2000);
        }
      });
    }
  }, [guessedLetters, currentWord, gameStatus, completeLevel]);

  // Handle wrong guesses - provide help instead of ending game
  useEffect(() => {
    if (wrongGuesses >= maxWrongGuesses && gameStatus === 'playing') {
      setGameStatus('helping');
      setShowMessage("Let's work together! Here's a hint to help you continue your journey.");
      
      // Provide a hint by revealing a letter
      setTimeout(() => {
        if (currentWord) {
          const wordLetters = currentWord.word.replace(/\s/g, '').split('');
          const unguessedLetters = wordLetters.filter(letter => !guessedLetters.has(letter));
          if (unguessedLetters.length > 0) {
            const hintLetter = unguessedLetters[0];
            setGuessedLetters(prev => new Set([...prev, hintLetter]));
            setWrongGuesses(0); // Reset wrong guesses
            setGameStatus('playing');
            setShowMessage(`Here's a helpful letter: ${hintLetter}`);
          }
        }
      }, 2000);
    }
  }, [wrongGuesses, gameStatus, currentWord, guessedLetters]);

  const handleLetterGuess = useCallback((letter) => {
    if (guessedLetters.has(letter) || gameStatus !== 'playing') return;

    setGuessedLetters(prev => new Set([...prev, letter]));

    if (currentWord && !currentWord.word.includes(letter)) {
      setWrongGuesses(prev => prev + 1);
      
      // Animate wrong guess
      anime({
        targets: `.letter-btn[data-letter="${letter}"]`,
        backgroundColor: '#ff6b6b',
        scale: [1, 0.9, 1],
        duration: 300
      });

      // Animate hangman part
      anime({
        targets: `.body-part:nth-child(${wrongGuesses + 5})`,
        opacity: [0, 1],
        scale: [0, 1],
        duration: 400,
        easing: 'easeOutBack'
      });
    } else {
      // Animate correct guess
      anime({
        targets: `.letter-btn[data-letter="${letter}"]`,
        backgroundColor: '#51cf66',
        scale: [1, 1.1, 1],
        duration: 300
      });

      // Animate revealed letters
      anime({
        targets: '.word-display .letter.revealed',
        scale: [1, 1.2, 1],
        duration: 300,
        delay: anime.stagger(50)
      });
    }
  }, [guessedLetters, gameStatus, currentWord, wrongGuesses]);

  const renderWord = () => {
    if (!currentWord) return null;

    return currentWord.word.split('').map((char, index) => {
      if (char === ' ') {
        return <span key={index} className="letter space"> </span>;
      }
      
      const isRevealed = guessedLetters.has(char);
      return (
        <span 
          key={index} 
          className={`letter ${isRevealed ? 'revealed' : 'hidden'}`}
        >
          {isRevealed ? char : '_'}
        </span>
      );
    });
  };

  const renderAlphabet = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    
    return letters.map(letter => (
      <button
        key={letter}
        data-letter={letter}
        className={`letter-btn ${guessedLetters.has(letter) ? 'used' : ''}`}
        onClick={() => handleLetterGuess(letter)}
        disabled={guessedLetters.has(letter) || gameStatus !== 'playing'}
      >
        {letter}
      </button>
    ));
  };

  const renderHangman = () => {
    const bodyParts = [
      <circle key="head" cx="120" cy="65" r="15" stroke="#333" strokeWidth="3" fill="none" className="body-part" />,
      <line key="body" x1="120" y1="80" x2="120" y2="150" stroke="#333" strokeWidth="3" className="body-part" />,
      <line key="leftArm" x1="120" y1="100" x2="90" y2="130" stroke="#333" strokeWidth="3" className="body-part" />,
      <line key="rightArm" x1="120" y1="100" x2="150" y2="130" stroke="#333" strokeWidth="3" className="body-part" />,
      <line key="leftLeg" x1="120" y1="150" x2="90" y2="180" stroke="#333" strokeWidth="3" className="body-part" />,
      <line key="rightLeg" x1="120" y1="150" x2="150" y2="180" stroke="#333" strokeWidth="3" className="body-part" />
    ];

    return (
      <svg width="200" height="250" className="hangman-svg">
        {/* Gallows */}
        <line x1="10" y1="230" x2="150" y2="230" stroke="#8B4513" strokeWidth="4"/>
        <line x1="30" y1="230" x2="30" y2="20" stroke="#8B4513" strokeWidth="4"/>
        <line x1="30" y1="20" x2="120" y2="20" stroke="#8B4513" strokeWidth="4"/>
        <line x1="120" y1="20" x2="120" y2="50" stroke="#8B4513" strokeWidth="4"/>
        
        {/* Body parts */}
        {bodyParts.map((part, index) => (
          <g key={index} style={{ opacity: index < wrongGuesses ? 1 : 0 }}>
            {part}
          </g>
        ))}
      </svg>
    );
  };

  if (!currentWord) return <div>Loading...</div>;

  return (
    <div className="hangman-game">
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

        <div className="hangman-container">
          <div className="hangman-drawing">
            {renderHangman()}
          </div>

          <div className="word-container">
            <div className="word-display">
              {renderWord()}
            </div>
            <p className="hint">{currentWord.hint}</p>
          </div>

          <div className="alphabet-container">
            <div className="alphabet">
              {renderAlphabet()}
            </div>
          </div>

          {showMessage && (
            <div className="game-feedback">
              <p className="game-message">{showMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HangmanGame;
