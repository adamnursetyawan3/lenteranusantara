import {
  Check,
  Coins,
  Diamond,
  Flame,
  Heart,
  Lock,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SUPPLY_STOPS, type IslandNode } from '../data/gameData';

interface MapBoardProps {
  islands: IslandNode[];
  currentIslandIndex: number;
  completedIslands: number[];
  score: number;
  coins: number;
  energy: number;
  maxEnergy: number;
  streak: number;
  muted: boolean;
  onSelectIsland: (index: number) => void;
  onPause: () => void;
  onToggleMute: () => void;
}

// Peta rute 7 pulau dari Sumatra sampai Papua
export function MapBoard({
  islands,
  currentIslandIndex,
  completedIslands,
  score,
  coins,
  energy,
  maxEnergy,
  streak,
  muted,
  onSelectIsland,
  onPause,
  onToggleMute,
}: MapBoardProps) {
  const activeIsland = islands[currentIslandIndex];
  const progressRatio =
    islands.length > 1
      ? Math.min(currentIslandIndex, islands.length - 1) / (islands.length - 1)
      : 0;

  return (
    <div className="bg-carto-grid relative flex h-dvh w-full flex-col overflow-hidden bg-[#0E1C26]">
      {/* Header atas: judul, status skor/nyawa, dan tombol suara/jeda */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 pb-4 pt-6 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8">
        <div className="flex items-center gap-3 md:justify-self-start">
          <span
            className="whitespace-nowrap text-lg font-semibold tracking-tight text-[#F7F4EE]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Lentera Nusantara
          </span>
        </div>

        <div className="order-3 flex w-full items-center justify-center divide-x divide-[#F7F4EE]/12 rounded-[10px] border border-[#F7F4EE]/12 bg-[#152836] font-mono text-xs tabular-nums md:order-2 md:w-auto">
          <div className="flex h-11 items-center gap-2 whitespace-nowrap px-4 sm:px-5" title="Total Skor">
            <span className="font-sans text-[#F7F4EE]/55">Skor</span>
            <span className="font-semibold text-[#E8A944]">{score}</span>
          </div>
          <div className="flex h-11 items-center gap-2 whitespace-nowrap px-4 sm:px-5" title="Koin">
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#E8A944]" aria-hidden="true" />
            <span className="font-semibold text-[#F7F4EE]">{coins}</span>
          </div>
          <div className="flex h-11 items-center gap-2 whitespace-nowrap px-4 sm:px-5" title="Sisa Nyawa">
            <Heart className="h-3.5 w-3.5 shrink-0 fill-[#C94A38] text-[#C94A38]" aria-hidden="true" />
            <span className="font-semibold text-[#F7F4EE]">
              {energy}/{maxEnergy}
            </span>
          </div>
          {streak > 0 && (
            <div
              className="flex h-11 items-center gap-1.5 whitespace-nowrap px-4 text-[#E8A944] sm:px-5"
              title="Jawaban benar beruntun"
            >
              <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="font-semibold">{streak}</span>
            </div>
          )}
        </div>

        {/* Tombol mute & pause */}
        <div className="order-2 flex items-center gap-2.5 md:order-3 md:justify-self-end">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#F7F4EE]/12 bg-[#152836] text-[#F7F4EE]/85 transition-colors hover:border-[#F7F4EE]/30 hover:text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-[#D99326]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onPause}
            aria-label="Jeda permainan"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-[#F7F4EE]/12 bg-[#152836] text-[#F7F4EE]/85 transition-colors hover:border-[#F7F4EE]/30 hover:text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-[#D99326]"
          >
            <Pause className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-12 px-6 pb-8">
        <section
          aria-label="Peta perjalanan tujuh pulau Nusantara"
          className="relative w-full py-12"
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F7F4EE]/6"
            aria-hidden="true"
          />

          <div className="relative mx-auto w-full">
            {/* Garis penghubung antar titik pulau (inset pas setengah lebar tombol) */}
            <div className="pointer-events-none absolute inset-x-5 top-[calc(50%-1px)] sm:inset-x-6">
              {/* Garis dasar penuh */}
              <div className="h-[2px] w-full bg-[#F7F4EE]/16" />

              {/* Progress rute */}
              <div
                className="absolute inset-0 h-[2px] origin-left bg-[#D99326] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${progressRatio})` }}
              />

              {/* Penanda Pos Perbekalan di antara pulau 3-4 dan 5-6 */}
              {SUPPLY_STOPS.map((stop) => {
                const posPercent =
                  ((stop.afterIslandIndex + 0.5) / (islands.length - 1)) * 100;
                const passed = completedIslands.includes(stop.afterIslandIndex);
                return (
                  <div
                    key={stop.id}
                    style={{ left: `${posPercent}%` }}
                    className="absolute top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:flex"
                    title={stop.title}
                  >
                    <span
                      className={`flex h-5 w-5 rotate-45 items-center justify-center border transition-colors ${
                        passed
                          ? 'border-[#1E6B58] bg-[#1E6B58] text-[#F7F4EE]'
                          : 'border-[#F7F4EE]/35 bg-[#0E1C26] text-[#F7F4EE]/50'
                      }`}
                    >
                      <Diamond className="h-2.5 w-2.5 -rotate-45" aria-hidden="true" />
                    </span>
                    <span className="absolute top-7 whitespace-nowrap text-[10px] font-medium tracking-wide text-[#F7F4EE]/45">
                      Bekal
                    </span>
                  </div>
                );
              })}
            </div>

            {/* 7 titik pulau */}
            <div className="relative z-20 flex w-full items-center justify-between">
              {islands.map((island, idx) => {
                const isDone = completedIslands.includes(idx);
                const isCurrent = idx === currentIslandIndex;
                const isLocked = idx > currentIslandIndex && !isDone;
                const labelAbove = idx % 2 === 1;

                return (
                  <button
                    key={island.id}
                    type="button"
                    disabled={isLocked}
                    onClick={() => {
                      if (isCurrent) {
                        onSelectIsland(idx);
                      }
                    }}
                    aria-label={
                      isDone
                        ? `${island.name}, selesai`
                        : isCurrent
                          ? `Mulai kuis Pulau ${island.name}`
                          : `${island.name}, terkunci`
                    }
                    className={`group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99326] sm:h-12 sm:w-12 ${
                      isCurrent
                        ? 'cursor-pointer'
                        : isDone
                          ? 'cursor-default'
                          : 'cursor-not-allowed'
                    }`}
                  >
                    {/* Lingkaran pulse pas seukuran tombol pulau aktif */}
                    {isCurrent && (
                      <span
                        aria-hidden="true"
                        className="animate-pulse-outline pointer-events-none absolute inset-0 rounded-full border-2 border-[#D99326]"
                      />
                    )}

                    <span
                      className={`relative flex h-full w-full items-center justify-center rounded-full border-2 transition-transform duration-150 ${
                        isDone
                          ? 'border-[#1E6B58] bg-[#1E6B58] text-[#F7F4EE]'
                          : isCurrent
                            ? 'border-[#F7F4EE] bg-[#D99326] text-[#0E1C26] group-hover:scale-105'
                            : 'border-[#F7F4EE]/25 bg-[#152836] text-[#F7F4EE]/45'
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      ) : isLocked ? (
                        <Lock className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      ) : (
                        <span className="font-mono text-xs font-bold tabular-nums sm:text-sm">
                          {island.code}
                        </span>
                      )}
                    </span>

                    {/* Label nama selang-seling atas-bawah biar nggak tabrakan */}
                    <span
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium transition-colors ${
                        labelAbove ? '-top-8 sm:-top-9' : '-bottom-8 sm:-bottom-9'
                      } ${
                        isCurrent
                          ? 'font-semibold text-[#E8A944]'
                          : isDone
                            ? 'text-[#F7F4EE]/85'
                            : 'text-[#F7F4EE]/45'
                      }`}
                    >
                      {island.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Info pulau yang lagi aktif */}
        {activeIsland && (
          <section className="animate-panel-in w-full max-w-md rounded-[16px] border border-[#F7F4EE]/12 bg-[#152836] p-6 text-center">
            <div className="font-mono text-xs text-[#E8A944] tabular-nums">
              Tujuan {activeIsland.code} dari {String(islands.length).padStart(2, '0')}
            </div>

            <h2
              className="mt-2 text-3xl font-semibold text-[#F7F4EE]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {activeIsland.name}
            </h2>

            <p className="mt-1.5 text-sm text-[#F7F4EE]/65">
              {activeIsland.regionNote}
            </p>

            <button
              type="button"
              onClick={() => onSelectIsland(currentIslandIndex)}
              className="mt-6 h-12 w-full cursor-pointer rounded-[10px] bg-[#D99326] text-sm font-semibold text-[#0E1C26] transition-colors hover:bg-[#E8A944] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F4EE]"
            >
              Mulai Kuis {activeIsland.name}
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
