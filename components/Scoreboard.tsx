import type { Score } from "../types/game";

type ScoreboardProps = {
  round: number;
  gameOver: boolean;
  score: Score;
};

export function Scoreboard({ round, gameOver, score }: ScoreboardProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
        Scoreboard
      </p>
      <div className="mt-4 grid grid-cols-3 items-end gap-3 text-center">
        <div className="rounded-md bg-slate-950/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            Away
          </p>
          <p className="mt-2 text-4xl font-black text-ballpark-chalk">{score.away}</p>
        </div>
        <div className="pb-2">
          <p className="text-xs text-slate-400">Round</p>
          <p className="mt-1 text-2xl font-bold text-ballpark-warning">{round}</p>
          <p className="mt-1 text-xs text-slate-500">{gameOver ? "종료" : "진행 중"}</p>
        </div>
        <div className="rounded-md bg-slate-950/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
            Home
          </p>
          <p className="mt-2 text-4xl font-black text-ballpark-chalk">{score.home}</p>
        </div>
      </div>
    </section>
  );
}
