import { calculateManagerGrade, getFinalComment } from "../lib/gameLogic";
import type { GameLogEntry, GameState, Score } from "../types/game";

type FinalResultProps = {
  gameState: GameState;
  onRestart: () => void;
};

const outcomeLabel: Record<GameLogEntry["outcomeType"], string> = {
  success: "성공",
  neutral: "중립",
  failure: "실패"
};

export function FinalResult({ gameState, onRestart }: FinalResultProps) {
  const grade = calculateManagerGrade(gameState);
  const matchResult = getMatchResult(gameState.totalScore);
  const scoreLabel = `${gameState.totalScore.away} - ${gameState.totalScore.home}`;

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto grid w-full max-w-5xl gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/30 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ballpark-warning">
            Final Result
          </p>
          <h1 className="mt-3 text-4xl font-black text-ballpark-chalk sm:text-5xl">
            {matchResult}
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            5라운드 클러치 운영이 종료되었습니다.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <ResultMetric label="최종 점수" value={scoreLabel} />
            <ResultMetric label="감독 등급" value={grade} />
            <ResultMetric label="감독 점수" value={`${gameState.managerScore}`} />
          </div>

          <div className="mt-6 rounded-lg border border-white/10 bg-slate-950/40 p-5">
            <h2 className="text-lg font-bold text-ballpark-chalk">등급별 코멘트</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {getFinalComment(grade)}
            </p>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="mt-8 w-full rounded-md bg-ballpark-warning px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-black/30 transition hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-ballpark-warning/35 sm:w-auto"
          >
            다시 시작
          </button>
        </div>

        <aside className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <div className="mb-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
              Key Logs
            </p>
            <h2 className="mt-2 text-xl font-bold text-ballpark-chalk">주요 경기 로그</h2>
          </div>
          {gameState.gameLog.length === 0 ? (
            <p className="text-sm leading-6 text-slate-400">표시할 로그가 없습니다.</p>
          ) : (
            <ol className="space-y-3">
              {gameState.gameLog.map((entry) => (
                <li
                  key={`${entry.round}-${entry.strategyKey}`}
                  className="rounded-md bg-slate-950/45 p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-white/10 px-2 py-1 text-xs font-semibold text-slate-300">
                      R{entry.round}
                    </span>
                    <span className="rounded bg-ballpark-warning/15 px-2 py-1 text-xs font-bold text-ballpark-warning">
                      {outcomeLabel[entry.outcomeType]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-200">
                    {entry.message}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </aside>
      </section>
    </main>
  );
}

type ResultMetricProps = {
  label: string;
  value: string;
};

function ResultMetric({ label, value }: ResultMetricProps) {
  return (
    <div className="rounded-md border border-white/10 bg-slate-950/45 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black text-ballpark-chalk">{value}</p>
    </div>
  );
}

function getMatchResult(score: Score): "승리" | "패배" | "무승부" {
  if (score.home > score.away) return "승리";
  if (score.home < score.away) return "패배";
  return "무승부";
}
