import type { GameState } from "../types/game";
import type { StrategyKey } from "../types/game";
import { STRATEGIES } from "../lib/gameLogic";
import { GameLog } from "./GameLog";
import { Scoreboard } from "./Scoreboard";
import { SituationCard } from "./SituationCard";
import { StatusPanel } from "./StatusPanel";
import { StrategyButtons } from "./StrategyButtons";

type GameDashboardProps = {
  gameState: GameState;
  onSelectStrategy: (strategyKey: StrategyKey) => void;
};

export function GameDashboard({ gameState, onSelectStrategy }: GameDashboardProps) {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-6xl gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <header className="lg:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ballpark-warning">
            Clutch Nine
          </p>
          <h1 className="mt-3 text-3xl font-black text-ballpark-chalk sm:text-4xl">
            감독 대시보드
          </h1>
        </header>

        <div className="grid gap-5">
          <SituationCard situation={gameState.currentSituation} />
          <StrategyButtons
            situation={gameState.currentSituation}
            strategies={STRATEGIES}
            disabled={gameState.gameOver}
            onSelectStrategy={onSelectStrategy}
          />
        </div>

        <aside className="grid gap-5 content-start">
          <Scoreboard
            round={gameState.round}
            gameOver={gameState.gameOver}
            score={gameState.totalScore}
          />
          <StatusPanel momentum={gameState.momentum} fanTrust={gameState.fanTrust} />
          <GameLog entries={gameState.gameLog} />
        </aside>
      </div>
    </main>
  );
}
