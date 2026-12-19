import { useCallback, useEffect, useState } from 'react';
import { EndModal } from './components/EndModal';
import { MapBoard } from './components/MapBoard';
import { QuizPanel } from './components/QuizPanel';
import { SupplyModal } from './components/SupplyModal';
import { TitleScreen } from './components/TitleScreen';
import {
  ISLANDS,
  SUPPLY_STOPS,
  type SupplyStop,
  type TriviaQuestion,
} from './data/gameData';
import {
  acakArrayDenganFor,
  evaluasiJawabanIfElse,
  hitungTotalSkorRekursif,
  pilihOpsiBantuanGreedy,
  type AnswerEvaluation,
} from './utils/algorithms';
import { soundEngine } from './utils/audio';

type GamePhase =
  | 'TITLE_MENU'
  | 'MAP'
  | 'QUIZ'
  | 'SUPPLY_STOP'
  | 'PAUSED'
  | 'VICTORY'
  | 'GAME_OVER';

type GameMode = 'santai' | 'tantangan';

const STORAGE_BEST_KEY = 'lentera_nusantara_best_score';
const STORAGE_MUTE_KEY = 'lentera_nusantara_muted';
const HINT_COST = 20;
const QUESTIONS_PER_ISLAND = 3;

// Ambil 3 soal acak per pulau (total 21 soal per sesi dari 63 bank soal)
function siapkanSoalPerPulau(): TriviaQuestion[][] {
  const hasil: TriviaQuestion[][] = [];
  for (let i = 0; i < ISLANDS.length; i++) {
    const soalAcak = acakArrayDenganFor(ISLANDS[i].questions);
    hasil.push(soalAcak.slice(0, QUESTIONS_PER_ISLAND));
  }
  return hasil;
}

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [phaseBeforePause, setPhaseBeforePause] = useState<GamePhase>('MAP');
  const [mode, setMode] = useState<GameMode>('santai');

  const [muted, setMuted] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_MUTE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem(STORAGE_BEST_KEY) || 0);
      return Number.isFinite(saved) ? saved : 0;
    } catch {
      return 0;
    }
  });

  // State utama perjalanan (Santai 5 nyawa, Tantangan 3 nyawa)
  const [currentIslandIndex, setCurrentIslandIndex] = useState(0);
  const [questionStep, setQuestionStep] = useState(0);
  const [completedIslands, setCompletedIslands] = useState<number[]>([]);
  const [questionsByIsland, setQuestionsByIsland] = useState<TriviaQuestion[][]>(() =>
    siapkanSoalPerPulau()
  );
  const [scoreHistory, setScoreHistory] = useState<number[]>([]);
  const [quizPoints, setQuizPoints] = useState(0);
  const [fibBonusTotal, setFibBonusTotal] = useState(0);
  const [supplyPoints, setSupplyPoints] = useState(0);
  const [coins, setCoins] = useState(30);
  const [lives, setLives] = useState(5);
  const [streak, setStreak] = useState(0);

  // State ronde kuis aktif
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [evaluation, setEvaluation] = useState<AnswerEvaluation | null>(null);
  const [hintUsed, setHintUsed] = useState(false);

  // Pos perbekalan yang sedang dibuka
  const [activeSupplyStop, setActiveSupplyStop] = useState<SupplyStop | null>(
    null
  );

  // Total skor dihitung pakai fungsi rekursif
  const totalScore = hitungTotalSkorRekursif(scoreHistory);
  const maxLives = mode === 'tantangan' ? 3 : 5;

  // Sinkronkan mute ke audio engine dan localStorage
  useEffect(() => {
    soundEngine.setMuted(muted);
    try {
      window.localStorage.setItem(STORAGE_MUTE_KEY, muted ? '1' : '0');
    } catch {
      // Abaikan kalau storage dibatasi browser
    }
  }, [muted]);

  const updateBestScore = useCallback((candidate: number) => {
    setBestScore((prev) => {
      if (candidate > prev) {
        try {
          window.localStorage.setItem(STORAGE_BEST_KEY, String(candidate));
        } catch {
          // Abaikan error penyimpanan lokal
        }
        return candidate;
      }
      return prev;
    });
  }, []);

  // Reset state pas mulai atau main ulang
  const startGame = useCallback(
    (selectedMode: GameMode = mode) => {
      soundEngine.playTap();
      soundEngine.startBgm();
      setMode(selectedMode);
      setCurrentIslandIndex(0);
      setQuestionStep(0);
      setCompletedIslands([]);
      setQuestionsByIsland(siapkanSoalPerPulau());
      setScoreHistory([]);
      setQuizPoints(0);
      setFibBonusTotal(0);
      setSupplyPoints(0);
      setCoins(selectedMode === 'tantangan' ? 20 : 30);
      setLives(selectedMode === 'tantangan' ? 3 : 5);
      setStreak(0);
      setSelectedOption(null);
      setEliminatedOptions([]);
      setEvaluation(null);
      setHintUsed(false);
      setActiveSupplyStop(null);
      setPhase('MAP');
    },
    [mode]
  );

  const openQuizForIsland = useCallback((index: number) => {
    soundEngine.playTap();
    setCurrentIslandIndex(index);
    setQuestionStep(0);
    setSelectedOption(null);
    setEliminatedOptions([]);
    setEvaluation(null);
    setHintUsed(false);
    setPhase('QUIZ');
  }, []);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (selectedOption !== null || eliminatedOptions.includes(optionIndex)) {
        return;
      }
      const question = questionsByIsland[currentIslandIndex]?.[questionStep];
      if (!question) return;

      const result = evaluasiJawabanIfElse(
        optionIndex,
        question.correctIndex,
        streak,
        mode
      );

      setSelectedOption(optionIndex);
      setEvaluation(result);
      setStreak(result.nextStreak);

      if (result.isCorrect) {
        soundEngine.playCorrect();
        setScoreHistory((prev) => [...prev, result.totalPoints]);
        setQuizPoints((prev) => prev + result.basePoints);
        setFibBonusTotal((prev) => prev + result.fibBonus);
        setCoins((prev) => prev + result.coinReward);
      } else {
        soundEngine.playWrong();
        setScoreHistory((prev) => [...prev, 0]);
        setLives((prev) => Math.max(0, prev - 1));
      }
    },
    [
      currentIslandIndex,
      eliminatedOptions,
      mode,
      questionStep,
      questionsByIsland,
      selectedOption,
      streak,
    ]
  );

  const handleUseGreedyHint = useCallback(() => {
    if (hintUsed || selectedOption !== null || coins < HINT_COST) {
      return;
    }
    const question = questionsByIsland[currentIslandIndex]?.[questionStep];
    if (!question) return;

    const dibuang = pilihOpsiBantuanGreedy(
      question.options.length,
      question.correctIndex
    );
    soundEngine.playChime();
    setCoins((prev) => prev - HINT_COST);
    setEliminatedOptions(dibuang);
    setHintUsed(true);
  }, [
    coins,
    currentIslandIndex,
    hintUsed,
    questionStep,
    questionsByIsland,
    selectedOption,
  ]);

  const handleNextAfterQuiz = useCallback(() => {
    if (lives <= 0) {
      soundEngine.pauseBgm();
      updateBestScore(totalScore);
      setPhase('GAME_OVER');
      return;
    }

    // Lanjut ke soal berikutnya kalau di pulau ini belum habis
    if (questionStep + 1 < QUESTIONS_PER_ISLAND) {
      soundEngine.playTap();
      setQuestionStep((prev) => prev + 1);
      setSelectedOption(null);
      setEliminatedOptions([]);
      setEvaluation(null);
      setHintUsed(false);
      return;
    }

    const updatedCompleted = completedIslands.includes(currentIslandIndex)
      ? completedIslands
      : [...completedIslands, currentIslandIndex];
    setCompletedIslands(updatedCompleted);

    // Buka Pos Perbekalan kalau pulau ini ada persinggahan
    const supplyStop = SUPPLY_STOPS.find(
      (stop) => stop.afterIslandIndex === currentIslandIndex
    );
    if (supplyStop) {
      soundEngine.playChime();
      setActiveSupplyStop(supplyStop);
      setPhase('SUPPLY_STOP');
      return;
    }

    // Kalau pulau terakhir (Papua) beres, langsung menang
    if (currentIslandIndex >= ISLANDS.length - 1) {
      soundEngine.pauseBgm();
      soundEngine.playVictory();
      updateBestScore(totalScore);
      setPhase('VICTORY');
      return;
    }

    soundEngine.playTap();
    setCurrentIslandIndex((prev) => prev + 1);
    setQuestionStep(0);
    setSelectedOption(null);
    setEliminatedOptions([]);
    setEvaluation(null);
    setHintUsed(false);
    setPhase('MAP');
  }, [
    completedIslands,
    currentIslandIndex,
    lives,
    questionStep,
    totalScore,
    updateBestScore,
  ]);

  const handleCompleteSupplyStop = useCallback(
    (bonusPoints: number, foundOptimal: boolean) => {
      soundEngine.playCorrect();
      setScoreHistory((prev) => [...prev, bonusPoints]);
      setSupplyPoints((prev) => prev + bonusPoints);
      if (foundOptimal) {
        setCoins((prev) => prev + 15);
      }
      setActiveSupplyStop(null);
      setCurrentIslandIndex((prev) => prev + 1);
      setQuestionStep(0);
      setSelectedOption(null);
      setEliminatedOptions([]);
      setEvaluation(null);
      setHintUsed(false);
      setPhase('MAP');
    },
    []
  );

  const handlePause = useCallback(() => {
    soundEngine.playTap();
    soundEngine.pauseBgm();
    setPhaseBeforePause(phase);
    setPhase('PAUSED');
  }, [phase]);

  const handleResume = useCallback(() => {
    soundEngine.playTap();
    soundEngine.resumeBgm();
    setPhase(phaseBeforePause);
  }, [phaseBeforePause]);

  // Shortcut keyboard biar enak dimainkan tanpa mouse
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (phase === 'TITLE_MENU') {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          startGame(mode);
        }
        return;
      }

      if (phase === 'MAP') {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openQuizForIsland(currentIslandIndex);
        } else if (event.key === 'Escape') {
          handlePause();
        }
        return;
      }

      if (phase === 'QUIZ') {
        if (event.key === 'Escape') {
          handlePause();
        } else if (['1', '2', '3', '4', '5'].includes(event.key)) {
          handleSelectOption(Number(event.key) - 1);
        } else if (event.key.toLowerCase() === 'h') {
          handleUseGreedyHint();
        } else if (event.key === 'Enter' && selectedOption !== null) {
          event.preventDefault();
          handleNextAfterQuiz();
        }
        return;
      }

      if (phase === 'PAUSED' && event.key === 'Escape') {
        handleResume();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentIslandIndex,
    handleNextAfterQuiz,
    handlePause,
    handleResume,
    handleSelectOption,
    handleUseGreedyHint,
    mode,
    openQuizForIsland,
    phase,
    selectedOption,
    startGame,
  ]);

  const activeIsland = ISLANDS[currentIslandIndex];
  const activeQuestion = questionsByIsland[currentIslandIndex]?.[questionStep];

  return (
    <div className="h-dvh w-full overflow-hidden bg-[#0E1C26]">
      {phase === 'TITLE_MENU' ? (
        <TitleScreen
          mode={mode}
          bestScore={bestScore}
          muted={muted}
          onChangeMode={setMode}
          onStart={() => startGame(mode)}
          onToggleMute={() => setMuted((prev) => !prev)}
        />
      ) : (
        <MapBoard
          islands={ISLANDS}
          currentIslandIndex={currentIslandIndex}
          completedIslands={completedIslands}
          score={totalScore}
          coins={coins}
          energy={lives}
          maxEnergy={maxLives}
          streak={streak}
          muted={muted}
          onSelectIsland={openQuizForIsland}
          onPause={handlePause}
          onToggleMute={() => setMuted((prev) => !prev)}
        />
      )}

      {phase === 'QUIZ' && activeIsland && activeQuestion && (
        <QuizPanel
          island={activeIsland}
          islandIndex={currentIslandIndex}
          totalIslands={ISLANDS.length}
          questionStep={questionStep}
          questionsPerIsland={QUESTIONS_PER_ISLAND}
          question={activeQuestion}
          selectedOption={selectedOption}
          eliminatedOptions={eliminatedOptions}
          evaluation={evaluation}
          coins={coins}
          hintUsed={hintUsed}
          hintCost={HINT_COST}
          onSelectOption={handleSelectOption}
          onUseGreedyHint={handleUseGreedyHint}
          onNext={handleNextAfterQuiz}
        />
      )}

      {phase === 'SUPPLY_STOP' && activeSupplyStop && (
        <SupplyModal
          stop={activeSupplyStop}
          onComplete={handleCompleteSupplyStop}
        />
      )}

      {(phase === 'PAUSED' || phase === 'VICTORY' || phase === 'GAME_OVER') && (
        <EndModal
          variant={phase}
          score={totalScore}
          quizPoints={quizPoints}
          fibBonusTotal={fibBonusTotal}
          supplyPoints={supplyPoints}
          completedCount={completedIslands.length}
          totalIslands={ISLANDS.length}
          bestScore={bestScore}
          onResume={phase === 'PAUSED' ? handleResume : undefined}
          onRestart={() => startGame(mode)}
          onHome={() => {
            soundEngine.playTap();
            soundEngine.stopBgm();
            setPhase('TITLE_MENU');
          }}
        />
      )}
    </div>
  );
}
