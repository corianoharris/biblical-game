import { useState, useCallback } from 'react';
import { BIBLICAL_EVENTS } from '../data/gameData';

export const useGameState = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameMode, setGameMode] = useState(null); // 'hangman' or 'trivia'
  const [gameScreen, setGameScreen] = useState('menu'); // 'menu', 'hangman', 'trivia', 'levelComplete', 'gameComplete'
  
  const getCurrentEvent = useCallback(() => {
    return BIBLICAL_EVENTS.find(event => event.id === currentLevel) || BIBLICAL_EVENTS[0];
  }, [currentLevel]);

  const nextLevel = useCallback(() => {
    if (currentLevel < 5) {
      setCurrentLevel(prev => prev + 1);
      setGameScreen('menu');
    } else {
      setGameScreen('gameComplete');
    }
  }, [currentLevel]);

  const resetGame = useCallback(() => {
    setCurrentLevel(1);
    setGameMode(null);
    setGameScreen('menu');
  }, []);

  const startGame = useCallback((mode) => {
    setGameMode(mode);
    setGameScreen(mode);
  }, []);

  const completeLevel = useCallback(() => {
    setGameScreen('levelComplete');
  }, []);

  const backToMenu = useCallback(() => {
    setGameMode(null);
    setGameScreen('menu');
  }, []);

  return {
    currentLevel,
    gameMode,
    gameScreen,
    getCurrentEvent,
    nextLevel,
    resetGame,
    startGame,
    completeLevel,
    backToMenu,
    setGameScreen
  };
};
