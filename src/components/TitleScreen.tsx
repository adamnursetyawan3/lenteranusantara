import { Volume2, VolumeX } from 'lucide-react';

interface TitleScreenProps {
  mode: 'santai' | 'tantangan';
  bestScore: number;
  muted: boolean;
  onChangeMode: (mode: 'santai' | 'tantangan') => void;
  onStart: () => void;
  onToggleMute: () => void;
}

// Layar awal permainan dengan pilihan mode dan tombol mulai
export function TitleScreen({
  mode,
  bestScore,
  muted,
  onChangeMode,
  onStart,
  onToggleMute,
}: TitleScreenProps) {
  return (
    <div className="bg-carto-grid relative flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#0E1C26] px-6">
      {/* Garis kompas tipis di background */}
      <svg
        viewBox="0 0 640 640"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-20"
        fill="none"
        aria-hidden="true"
      >
        <line x1="320" y1="24" x2="320" y2="616" stroke="#F7F4EE" strokeWidth="1" strokeDasharray="3 6" />
        <line x1="24" y1="320" x2="616" y2="320" stroke="#F7F4EE" strokeWidth="1" strokeDasharray="3 6" />

        <g className="animate-slow-spin origin-center" style={{ transformOrigin: '320px 320px' }}>
          <circle cx="320" cy="320" r="268" stroke="#D99326" strokeWidth="1" strokeOpacity="0.65" />
          <circle cx="320" cy="320" r="228" stroke="#F7F4EE" strokeWidth="1" strokeDasharray="2 10" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 320 + Math.cos(rad) * 256;
            const y1 = 320 + Math.sin(rad) * 256;
            const x2 = 320 + Math.cos(rad) * 278;
            const y2 = 320 + Math.sin(rad) * 278;
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#D99326"
                strokeWidth="1.25"
              />
            );
          })}
        </g>

        <circle cx="320" cy="320" r="184" stroke="#F7F4EE" strokeWidth="1" strokeOpacity="0.45" />
      </svg>

      {/* Tombol mute di pojok kanan atas */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
        className="absolute right-6 top-6 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#F7F4EE]/15 bg-[#152836] text-[#F7F4EE]/85 transition-colors hover:border-[#F7F4EE]/35 hover:text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326]"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      <main className="animate-panel-in relative z-10 flex w-full max-w-sm flex-col items-center text-center">
        {/* Ikon lentera */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D99326]/55 bg-[#152836]">
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 text-[#E8A944]"
            fill="none"
            aria-hidden="true"
          >
            <path d="M18 4v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M12.5 11.5h11L22 25.5h-8l-1.5-14Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M18 15c1.5 1.8 2.2 3.1 2.2 4.3a2.2 2.2 0 1 1-4.4 0c0-1.2.7-2.5 2.2-4.3Z"
              fill="currentColor"
            />
            <path d="M11 25.5h14M13.5 29h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        <h1
          className="mt-6 text-balance text-5xl font-semibold tracking-tight text-[#F7F4EE] sm:text-[54px] sm:leading-[1.05]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Lentera Nusantara
        </h1>

        <p className="mt-3 text-sm text-[#F7F4EE]/70">
          Tujuh pulau. Satu perjalanan logika.
        </p>

        {/* Pilihan mode Santai / Tantangan */}
        <div className="mt-8 grid w-full grid-cols-2 gap-1 rounded-[12px] border border-[#F7F4EE]/12 bg-[#152836] p-1">
          <button
            type="button"
            onClick={() => onChangeMode('santai')}
            className={`h-11 cursor-pointer rounded-[8px] text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326] ${
              mode === 'santai'
                ? 'bg-[#F7F4EE] text-[#0E1C26]'
                : 'text-[#F7F4EE]/75 hover:text-[#F7F4EE]'
            }`}
          >
            Santai
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('tantangan')}
            className={`h-11 cursor-pointer rounded-[8px] text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326] ${
              mode === 'tantangan'
                ? 'bg-[#F7F4EE] text-[#0E1C26]'
                : 'text-[#F7F4EE]/75 hover:text-[#F7F4EE]'
            }`}
          >
            Tantangan
          </button>
        </div>

        <div className="mt-2.5 font-mono text-xs text-[#F7F4EE]/55 tabular-nums">
          {mode === 'santai' ? '5 nyawa · 30 koin awal' : '3 nyawa · 20 koin awal · skor ekstra'}
        </div>

        <button
          type="button"
          onClick={onStart}
          className="mt-6 h-12 w-full cursor-pointer rounded-[12px] bg-[#D99326] text-[15px] font-semibold text-[#0E1C26] transition-transform duration-150 hover:bg-[#E8A944] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F4EE]"
        >
          Mulai
        </button>

        {bestScore > 0 && (
          <div className="mt-5 font-mono text-xs text-[#F7F4EE]/65 tabular-nums">
            Rekor terbaik: {bestScore}
          </div>
        )}
      </main>

      {/* Info shortcut keyboard */}
      <footer className="absolute inset-x-0 bottom-6 text-center text-xs text-[#F7F4EE]/45">
        Enter Mulai · 1–5 Jawab · H Bantuan · Esc Jeda
      </footer>
    </div>
  );
}
