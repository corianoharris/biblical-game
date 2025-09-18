import React from 'react';
import { useGameState } from './hooks/useGameState';
import MainMenu from './components/MainMenu';
import HangmanGame from './components/HangmanGame';
import TriviaGame from './components/TriviaGame';
import LevelComplete from './components/LevelComplete';
import GameComplete from './components/GameComplete';
import './styles/App.css';

function App() {
  const gameState = useGameState();

  const renderCurrentScreen = () => {
    switch (gameState.gameScreen) {
      case 'menu':
        return <MainMenu gameState={gameState} />;
      case 'hangman':
        return <HangmanGame gameState={gameState} />;
      case 'trivia':
        return <TriviaGame gameState={gameState} />;
      case 'levelComplete':
        return <LevelComplete gameState={gameState} />;
      case 'gameComplete':
        return <GameComplete gameState={gameState} />;
      default:
        return <MainMenu gameState={gameState} />;
    }
  };

  return (
    <div className="app">
      <div className="game-container">
        {renderCurrentScreen()}
      </div>
    </div>
  );
}

export default App;
