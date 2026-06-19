import type { RiskLevel, Situation } from "../types/game";

type SituationCardProps = {
  situation: Situation | null;
};

const riskStyles: Record<RiskLevel, string> = {
  Low: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Medium: "border-ballpark-warning/40 bg-ballpark-warning/10 text-ballpark-warning",
  High: "border-rose-400/40 bg-rose-400/10 text-rose-200"
};

export function SituationCard({ situation }: SituationCardProps) {
  if (!situation) {
    return (
      <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
          Situation
        </p>
        <h2 className="mt-3 text-2xl font-bold text-ballpark-chalk">경기 종료</h2>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          모든 클러치 상황이 종료되었습니다.
        </p>
      </section>
    );
  }

  const inningLabel = `${situation.inning}회${situation.isTopInning ? "초" : "말"}`;

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
            {inningLabel}
          </p>
          <h2 className="mt-3 text-2xl font-bold text-ballpark-chalk">
            {situation.title}
          </h2>
        </div>
        <span
          className={`w-fit rounded-md border px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] ${riskStyles[situation.riskLevel]}`}
        >
          {situation.riskLevel}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300 sm:text-base">
        {situation.description}
      </p>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-md bg-slate-950/40 p-3">
          <p className="text-xs text-slate-400">볼</p>
          <p className="mt-1 text-xl font-bold text-ballpark-chalk">{situation.count.balls}</p>
        </div>
        <div className="rounded-md bg-slate-950/40 p-3">
          <p className="text-xs text-slate-400">스트라이크</p>
          <p className="mt-1 text-xl font-bold text-ballpark-chalk">
            {situation.count.strikes}
          </p>
        </div>
        <div className="rounded-md bg-slate-950/40 p-3">
          <p className="text-xs text-slate-400">아웃</p>
          <p className="mt-1 text-xl font-bold text-ballpark-chalk">{situation.count.outs}</p>
        </div>
      </div>
    </section>
  );
}
