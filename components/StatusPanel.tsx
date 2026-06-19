type StatusPanelProps = {
  momentum: number;
  fanTrust: number;
};

export function StatusPanel({ momentum, fanTrust }: StatusPanelProps) {
  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ballpark-warning">
        Status
      </p>
      <div className="mt-5 space-y-5">
        <StatusBar label="momentum" value={momentum} />
        <StatusBar label="fanTrust" value={fanTrust} />
      </div>
    </section>
  );
}

type StatusBarProps = {
  label: string;
  value: number;
};

function StatusBar({ label, value }: StatusBarProps) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-slate-300">{label}</span>
        <span className="text-sm font-bold text-ballpark-chalk">{value}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-950">
        <div
          className="h-full rounded-full bg-ballpark-warning transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
