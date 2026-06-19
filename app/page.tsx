"use client";

import { useState } from "react";
import { FinalResult } from "../components/FinalResult";
import { GameDashboard } from "../components/GameDashboard";
import { TitleScreen } from "../components/TitleScreen";
import { getInitialGameState, resolveStrategy } from "../lib/gameLogic";
import type { GameState, StrategyKey } from "../types/game";

export default function HomePage() {
  const [gameState, setGameState] = useState<GameState | null>(null);

  const handleStartGame = () => {
    setGameState(getInitialGameState());
  };

  const handleRestartGame = () => {
    setGameState(getInitialGameState());
  };

  const handleSelectStrategy = (strategyKey: StrategyKey) => {
    setGameState((currentGameState) => {
      if (!currentGameState) return currentGameState;
      return resolveStrategy(currentGameState, strategyKey);
    });
  };

  if (gameState) {
    if (gameState.gameOver) {
      return (
        <FinalResult
          gameState={gameState}
          onRestart={handleRestartGame}
        />
      );
    }

    return (
      <GameDashboard
        gameState={gameState}
        onSelectStrategy={handleSelectStrategy}
      />
    );
  }

  return <TitleScreen onStart={handleStartGame} />;
}
