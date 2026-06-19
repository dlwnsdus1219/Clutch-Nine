type TitleScreenProps = {
  onStart: () => void;
};

export function TitleScreen({ onStart }: TitleScreenProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12 text-center">
      <section className="w-full max-w-3xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-ballpark-warning">
          Bottom of the ninth
        </p>
        <h1 className="text-5xl font-black text-ballpark-chalk sm:text-7xl">
          Clutch Nine
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-slate-300 sm:text-xl">
          클러치 상황 야구 감독 시뮬레이션
        </p>
        <div className="mt-10">
          <button
            type="button"
            onClick={onStart}
            className="rounded-md bg-ballpark-warning px-8 py-4 text-base font-bold text-slate-950 shadow-lg shadow-black/30 transition hover:bg-amber-300 focus:outline-none focus:ring-4 focus:ring-ballpark-warning/35"
          >
            게임 시작
          </button>
        </div>
      </section>
    </main>
  );
}
