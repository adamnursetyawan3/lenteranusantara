import { useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { SupplyStop } from '../data/gameData';
import {
  pilihBekalDinamis,
  pilihBekalGreedy,
} from '../utils/algorithms';

interface SupplyModalProps {
  stop: SupplyStop;
  onComplete: (bonusPoints: number, foundOptimal: boolean) => void;
}

// Mini-game Pos Perbekalan (0/1 Knapsack: Greedy vs Dynamic Programming)
export function SupplyModal({ stop, onComplete }: SupplyModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);

  const greedyResult = useMemo(
    () => pilihBekalGreedy(stop.items, stop.capacity),
    [stop]
  );
  const dpResult = useMemo(
    () => pilihBekalDinamis(stop.items, stop.capacity),
    [stop]
  );

  // Hitung berat dan manfaat pilihan pemain saat ini
  let currentWeight = 0;
  let currentValue = 0;
  for (let i = 0; i < stop.items.length; i++) {
    const item = stop.items[i];
    if (selectedIds.includes(item.id)) {
      currentWeight += item.weight;
      currentValue += item.value;
    }
  }

  const toggleItem = (id: string, weight: number) => {
    if (revealed) return;
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((itemId) => itemId !== id));
    } else if (currentWeight + weight <= stop.capacity) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const applyGreedy = () => {
    if (revealed) return;
    setSelectedIds(greedyResult.items.map((item) => item.id));
  };

  const foundOptimal = currentValue === dpResult.totalValue;
  const capacitySlots = Array.from({ length: stop.capacity }, (_, i) => i);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#0E1C26]/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="supply-heading"
    >
      <div className="animate-panel-in max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-[16px] bg-[#F7F4EE] p-6 text-[#16232C] sm:p-8">
        {/* Judul pos & batas kapasitas */}
        <div className="text-center">
          <div className="font-mono text-xs text-[#586670] tabular-nums">
            Pos Perbekalan · Maksimal {stop.capacity} kg
          </div>
          <h2
            id="supply-heading"
            className="mt-1.5 text-2xl font-semibold text-[#16232C] sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {stop.title}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#586670]">
            {stop.description}
          </p>
        </div>

        {/* Indikator kapasitas per 1 kg */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between font-mono text-xs tabular-nums">
            <span className="text-[#586670]">
              Berat {currentWeight}/{stop.capacity} kg
            </span>
            <span className="font-semibold text-[#16232C]">
              Total {currentValue} poin
            </span>
          </div>
          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${stop.capacity}, minmax(0, 1fr))`,
            }}
            aria-hidden="true"
          >
            {capacitySlots.map((slot) => (
              <div
                key={slot}
                className={`h-2.5 rounded-[3px] transition-colors duration-150 ${
                  slot < currentWeight ? 'bg-[#1E6B58]' : 'bg-[#EBE6DC]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Daftar barang bekal */}
        <div className="mt-6 space-y-2">
          {stop.items.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            const wouldExceed =
              !isSelected && currentWeight + item.weight > stop.capacity;
            const ratio = (item.value / item.weight).toFixed(1);

            return (
              <button
                key={item.id}
                type="button"
                disabled={revealed || wouldExceed}
                onClick={() => toggleItem(item.id, item.weight)}
                className={`grid h-16 w-full grid-cols-[1fr_auto] items-center gap-4 rounded-[10px] border px-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326] ${
                  isSelected
                    ? 'cursor-pointer border-[#1E6B58] bg-[#1E6B58] text-[#F7F4EE]'
                    : wouldExceed || revealed
                      ? 'cursor-not-allowed border-transparent bg-[#EBE6DC]/55 text-[#586670]/60'
                      : 'cursor-pointer border-[#16232C]/14 bg-white text-[#16232C] hover:border-[#D99326]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    <span className="truncate">{item.name}</span>
                    {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  </div>
                  <div
                    className={`truncate text-xs ${
                      isSelected ? 'text-[#F7F4EE]/80' : 'text-[#586670]'
                    }`}
                  >
                    {item.note}
                  </div>
                </div>

                <div className="grid grid-cols-[44px_38px_60px] gap-3 text-right font-mono text-xs tabular-nums">
                  <span>{item.weight} kg</span>
                  <span className="font-semibold">{item.value}</span>
                  <span className={isSelected ? 'text-[#F7F4EE]/75' : 'text-[#586670]'}>
                    {ratio}/kg
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tombol saran Greedy atau bandingkan hasil */}
        {!revealed ? (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={applyGreedy}
              className="h-12 cursor-pointer rounded-[10px] border border-[#16232C]/15 bg-white text-sm font-medium text-[#16232C] transition-colors hover:border-[#D99326] focus-visible:outline-2 focus-visible:outline-[#D99326]"
            >
              Saran Greedy
            </button>

            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0E1C26] text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#1C3445] focus-visible:outline-2 focus-visible:outline-[#D99326]"
            >
              Bandingkan
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="animate-panel-in mt-6 rounded-[10px] bg-[#EBE6DC] p-5">
            {/* Perbandingan pilihan pemain, Greedy, dan Optimal DP */}
            <div className="grid grid-cols-3 gap-2.5 text-center font-mono tabular-nums">
              <div className="rounded-[8px] bg-white p-3">
                <div className="font-sans text-xs text-[#586670]">Pilihanmu</div>
                <div className="mt-1 text-xl font-bold text-[#16232C]">
                  {currentValue}
                </div>
              </div>
              <div className="rounded-[8px] bg-white p-3">
                <div className="font-sans text-xs text-[#586670]">Greedy</div>
                <div className="mt-1 text-xl font-bold text-[#C94A38]">
                  {greedyResult.totalValue}
                </div>
              </div>
              <div className="rounded-[8px] bg-[#1E6B58] p-3 text-[#F7F4EE]">
                <div className="font-sans text-xs text-[#F7F4EE]/80">Optimal DP</div>
                <div className="mt-1 text-xl font-bold">
                  {dpResult.totalValue}
                </div>
              </div>
            </div>

            <p className="mt-3 text-center text-xs leading-relaxed text-[#16232C]/80">
              {foundOptimal
                ? 'Sempurna. Kombinasimu sama dengan solusi optimal Dynamic Programming (+15 koin bonus).'
                : `Optimal DP memilih ${dpResult.items
                    .map((i) => i.name)
                    .join(' + ')} (${dpResult.totalValue} poin), mengungguli Greedy (${greedyResult.totalValue} poin).`}
            </p>

            <button
              type="button"
              onClick={() => onComplete(currentValue, foundOptimal)}
              className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#0E1C26] text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#1C3445] focus-visible:outline-2 focus-visible:outline-[#D99326]"
            >
              {foundOptimal
                ? `Ambil +${currentValue} Poin & +15 Koin`
                : `Ambil +${currentValue} Poin & Lanjut`}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
