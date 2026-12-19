import { Home, Play, RotateCcw, Star } from 'lucide-react';
import { hitungBintang } from '../utils/algorithms';

interface EndModalProps {
  variant: 'PAUSED' | 'VICTORY' | 'GAME_OVER';
  score: number;
  quizPoints: number;
  fibBonusTotal: number;
  supplyPoints: number;
  completedCount: number;
  totalIslands: number;
  bestScore: number;
  onResume?: () => void;
  onRestart: () => void;
  onHome: () => void;
}

// Modal saat game dijeda, menang, atau nyawa habis
export function EndModal({
  variant,
  score,
  quizPoints,
  fibBonusTotal,
  supplyPoints,
  completedCount,
  totalIslands,
  bestScore,
  onResume,
  onRestart,
  onHome,
}: EndModalProps) {
  const isVictory = variant === 'VICTORY';
  const isPaused = variant === 'PAUSED';
  const stars = hitungBintang(score, isVictory);
  const isNewBest = !isPaused && score > 0 && score >= bestScore;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#0E1C26]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="end-modal-title"
    >
      <div className="animate-panel-in w-full max-w-sm rounded-[16px] bg-[#F7F4EE] p-7 text-center text-[#16232C]">
        <div className="font-mono text-xs text-[#586670]">
          {isPaused
            ? 'Dijeda'
            : isVictory
              ? 'Ekspedisi Selesai'
              : 'Nyawa Habis'}
        </div>

        <h2
          id="end-modal-title"
          className="mt-1.5 text-3xl font-semibold text-[#16232C]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {isPaused
            ? 'Istirahat'
            : isVictory
              ? 'Tiba di Papua'
              : 'Coba Lagi'}
        </h2>

        {!isPaused && (
          <div
            className="mt-4 flex items-center justify-center gap-3"
            aria-label={`Rating ${stars} dari 3 bintang`}
          >
            {[1, 2, 3].map((num) => (
              <Star
                key={num}
                className={`h-7 w-7 ${
                  num <= stars
                    ? 'fill-[#D99326] text-[#D99326]'
                    : 'text-[#16232C]/15'
                }`}
              />
            ))}
          </div>
        )}

        {/* Skor utama */}
        <div className="mt-6 border-y border-[#16232C]/12 py-4">
          <div className="text-xs text-[#586670]">Total Skor</div>
          <div className="mt-1 font-mono text-4xl font-bold text-[#16232C] tabular-nums">
            {score}
          </div>
          {isNewBest && (
            <div className="mt-1.5 text-xs font-semibold text-[#1E6B58]">
              Rekor terbaik baru
            </div>
          )}
        </div>

        {/* Ringkasan skor 2x2 */}
        <div className="grid grid-cols-2 divide-x divide-y divide-[#16232C]/10 border-b border-[#16232C]/12 text-center">
          <div className="py-3">
            <div className="text-[11px] text-[#586670]">Pulau</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
              {completedCount}/{totalIslands}
            </div>
          </div>
          <div className="py-3">
            <div className="text-[11px] text-[#586670]">Kuis</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
              {quizPoints}
            </div>
          </div>
          <div className="py-3">
            <div className="text-[11px] text-[#586670]">Kombo</div>
            <div className="mt-0.5 font-mono text-sm font-semibold text-[#1E6B58] tabular-nums">
              +{fibBonusTotal}
            </div>
          </div>
          <div className="py-3">
            <div className="text-[11px] text-[#586670]">Bekal</div>
            <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
              +{supplyPoints}
            </div>
          </div>
        </div>

        {/* Tombol lanjut/main lagi dan kembali ke menu */}
        <div className="mt-6 space-y-2.5">
          {isPaused && onResume ? (
            <button
              type="button"
              onClick={onResume}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#D99326] text-sm font-semibold text-[#0E1C26] transition-colors hover:bg-[#E8A944] focus-visible:outline-2 focus-visible:outline-[#16232C]"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Lanjutkan
            </button>
          ) : (
            <button
              type="button"
              onClick={onRestart}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#D99326] text-sm font-semibold text-[#0E1C26] transition-colors hover:bg-[#E8A944] focus-visible:outline-2 focus-visible:outline-[#16232C]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Main Lagi
            </button>
          )}

          <button
            type="button"
            onClick={onHome}
            className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#16232C]/15 bg-white text-sm font-medium text-[#16232C] transition-colors hover:border-[#16232C]/35 focus-visible:outline-2 focus-visible:outline-[#D99326]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Menu Awal
          </button>
        </div>
      </div>
    </div>
  );
}
