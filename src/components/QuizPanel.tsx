import { ArrowRight, Check, Lightbulb, X } from 'lucide-react';
import type { IslandNode, TriviaQuestion } from '../data/gameData';
import type { AnswerEvaluation } from '../utils/algorithms';

interface QuizPanelProps {
  island: IslandNode;
  islandIndex: number;
  totalIslands: number;
  questionStep: number;
  questionsPerIsland: number;
  question: TriviaQuestion;
  selectedOption: number | null;
  eliminatedOptions: number[];
  evaluation: AnswerEvaluation | null;
  coins: number;
  hintUsed: boolean;
  hintCost: number;
  onSelectOption: (index: number) => void;
  onUseGreedyHint: () => void;
  onNext: () => void;
}

const OPTION_KEYS = ['1', '2', '3', '4', '5'];

// Panel kuis pilihan ganda 5 opsi
export function QuizPanel({
  island,
  islandIndex,
  totalIslands,
  questionStep,
  questionsPerIsland,
  question,
  selectedOption,
  eliminatedOptions,
  evaluation,
  coins,
  hintUsed,
  hintCost,
  onSelectOption,
  onUseGreedyHint,
  onNext,
}: QuizPanelProps) {
  const answered = selectedOption !== null && evaluation !== null;
  const canAffordHint = coins >= hintCost && !hintUsed && !answered;
  const totalSteps = totalIslands * questionsPerIsland;
  const currentStep = islandIndex * questionsPerIsland + questionStep + 1;
  const progress = Math.min(1, currentStep / totalSteps);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-[#0E1C26]/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-heading"
    >
      <div
        className={`animate-panel-in max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-[16px] bg-[#F7F4EE] p-6 text-[#16232C] sm:p-7 ${
          answered && !evaluation.isCorrect ? 'animate-shake-x' : ''
        }`}
      >
        {/* Info pulau, nomor soal, dan tombol bantuan */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#586670]">
            <span className="font-mono font-semibold text-[#16232C] tabular-nums">
              {island.code}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#16232C]">{island.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Soal {questionStep + 1}/{questionsPerIsland}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.subject}</span>
          </div>

          <button
            type="button"
            disabled={!canAffordHint}
            onClick={onUseGreedyHint}
            className={`flex h-9 items-center gap-1.5 rounded-[8px] border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#D99326] ${
              canAffordHint
                ? 'cursor-pointer border-[#16232C]/15 bg-white text-[#16232C] hover:border-[#D99326]'
                : 'cursor-not-allowed border-transparent bg-[#EBE6DC] text-[#586670]/60'
            }`}
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono tabular-nums">
              {hintUsed ? 'Bantuan terpakai' : `Hapus 2 · ${hintCost}`}
            </span>
          </button>
        </div>

        {/* Progress bar total soal */}
        <div className="mt-3.5 h-[2px] w-full overflow-hidden bg-[#16232C]/10">
          <div
            className="h-full origin-left bg-[#D99326] transition-transform duration-200"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Pertanyaan utama */}
        <h2
          id="quiz-heading"
          className="mt-5 text-balance text-xl font-semibold leading-snug text-[#16232C] sm:text-[22px]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {question.prompt}
        </h2>

        {/* Daftar 5 pilihan jawaban */}
        <div className="mt-5 grid grid-cols-1 gap-2.5">
          {question.options.map((option, idx) => {
            const isEliminated = eliminatedOptions.includes(idx);
            const isSelected = selectedOption === idx;
            const isCorrectChoice = idx === question.correctIndex;

            let styleClass =
              'border-[#16232C]/14 bg-white text-[#16232C] hover:border-[#D99326] cursor-pointer';

            if (answered) {
              if (isCorrectChoice) {
                styleClass =
                  'border-[#1E6B58] bg-[#1E6B58] text-[#F7F4EE] cursor-default';
              } else if (isSelected && !isCorrectChoice) {
                styleClass =
                  'border-[#C94A38] bg-[#C94A38] text-[#F7F4EE] cursor-default';
              } else {
                styleClass =
                  'border-transparent bg-[#EBE6DC]/65 text-[#586670]/70 cursor-default';
              }
            } else if (isEliminated) {
              styleClass =
                'border-transparent bg-[#EBE6DC]/55 text-[#586670]/45 line-through cursor-not-allowed';
            }

            return (
              <button
                key={`${question.id}-${idx}`}
                type="button"
                disabled={answered || isEliminated}
                onClick={() => onSelectOption(idx)}
                className={`flex min-h-[52px] w-full items-center gap-3.5 rounded-[10px] border px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326] ${styleClass}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] font-mono text-xs font-semibold tabular-nums ${
                    answered && (isCorrectChoice || isSelected)
                      ? 'bg-black/15 text-[#F7F4EE]'
                      : 'bg-[#EBE6DC] text-[#16232C]'
                  }`}
                >
                  {OPTION_KEYS[idx]}
                </span>
                <span className="flex-1 leading-snug">{option}</span>
                {answered && isCorrectChoice && (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {answered && isSelected && !isCorrectChoice && (
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Penjelasan singkat setelah menjawab */}
        {answered && evaluation && (
          <div className="animate-panel-in mt-5 rounded-[10px] bg-[#EBE6DC] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-[#16232C]">
                {evaluation.isCorrect
                  ? `Benar · +${evaluation.totalPoints} poin`
                  : 'Kurang tepat · Nyawa berkurang 1'}
              </div>
              {evaluation.isCorrect && (
                <div className="font-mono text-xs text-[#1E6B58] tabular-nums">
                  +{evaluation.basePoints} dasar · +{evaluation.fibBonus} kombo · +{evaluation.coinReward} koin
                </div>
              )}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#16232C]/80">
              {question.fact}
            </p>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={onNext}
                className="flex h-11 cursor-pointer items-center gap-2 rounded-[8px] bg-[#0E1C26] px-5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#1C3445] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99326]"
              >
                {questionStep + 1 < questionsPerIsland ? 'Soal Berikutnya' : 'Lanjut'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
