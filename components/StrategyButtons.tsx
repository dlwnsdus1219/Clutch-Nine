import type { Situation, Strategy, StrategyKey } from "../types/game";

type StrategyButtonsProps = {
  situation: Situation | null;
  strategies: readonly Strategy[];
  disabled: boolean;
  onSelectStrategy: (strategyKey: StrategyKey) => void;
};

const riskText: Record<Strategy["riskLevel"], string> = {
  Low: "낮음",
  Medium: "보통",
  High: "높음"
};

export function StrategyButtons({
  situation,
  strategies,
  disabled,
  onSelectStrategy
}: StrategyButtonsProps) {
  if (!situation) {
    return (
      <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        <h2 className="text-xl font-bold text-ballpark-chalk">작전 선택</h2>
        <p className="mt-3 text-sm text-slate-400">선택 가능한 작전이 없습니다.</p>
      </section>
    );
  }

  const availableStrategies = situation.availableStrategyKeys
    .map((strategyKey) => strategies.find((strategy) => strategy.key === strategyKey))
    .filter((strategy): strategy is Strategy => Boolean(strategy))
    .slice(0, 4);

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
          Strategy
        </p>
        <h2 className="mt-2 text-xl font-bold text-ballpark-chalk">작전 선택</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {availableStrategies.map((strategy) => (
          <button
            key={strategy.key}
            type="button"
            disabled={disabled}
            onClick={() => onSelectStrategy(strategy.key)}
            className="rounded-md border border-white/10 bg-slate-950/50 p-4 text-left transition hover:border-ballpark-warning/60 hover:bg-ballpark-warning/10 focus:outline-none focus:ring-4 focus:ring-ballpark-warning/25 disabled:cursor-not-allowed disabled:opacity-55"
          >
            <span className="block text-base font-bold text-ballpark-chalk">
              {strategy.name}
            </span>
            <span className="mt-2 block text-sm leading-5 text-slate-300">
              {strategy.description}
            </span>
            <span className="mt-3 inline-flex rounded-md bg-white/10 px-2 py-1 text-xs font-semibold text-slate-200">
              위험도 {riskText[strategy.riskLevel]}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
