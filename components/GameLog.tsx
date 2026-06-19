import type { GameLogEntry } from "../types/game";

type GameLogProps = {
  entries: readonly GameLogEntry[];
};

const outcomeLabel: Record<GameLogEntry["outcomeType"], string> = {
  success: "성공",
  neutral: "중립",
  failure: "실패"
};

export function GameLog({ entries }: GameLogProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
            Log
          </p>
          <h2 className="mt-2 text-xl font-bold text-ballpark-chalk">게임 로그</h2>
        </div>
        <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold text-slate-300">
          {entries.length}
        </span>
      </div>

      {entries.length === 0 ? (
        <p className="text-sm leading-6 text-slate-400">
          아직 기록된 선택이 없습니다. 첫 작전을 선택하면 로그가 표시됩니다.
        </p>
      ) : (
        <ol className="space-y-3">
          {[...entries].reverse().map((entry) => (
            <li key={`${entry.round}-${entry.strategyKey}`} className="rounded-md bg-slate-950/45 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-white/10 px-2 py-1 text-xs font-semibold text-slate-300">
                  R{entry.round}
                </span>
                <span className="rounded bg-ballpark-warning/15 px-2 py-1 text-xs font-bold text-ballpark-warning">
                  {outcomeLabel[entry.outcomeType]}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-200">{entry.message}</p>
              <p className="mt-2 text-xs text-slate-500">
                momentum {formatChange(entry.momentumChange)} · fanTrust{" "}
                {formatChange(entry.fanTrustChange)}
              </p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function formatChange(value: number): string {
  return value > 0 ? `+${value}` : `${value}`;
}
