import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { SECONDS_PER_QUESTION } from '../data/questions';
import { OptionKey, ParticipantProfile, Question, QuestionAttempt } from '../types/exam';

interface ExamWorkspaceProps {
  questions: Question[];
  participantProfile: ParticipantProfile;
  showEndConfirm: boolean;
  onCancelEndConfirm: () => void;
  onComplete: (attempts: QuestionAttempt[]) => void;
}

export function ExamWorkspace({
  questions,
  participantProfile,
  showEndConfirm,
  onCancelEndConfirm,
  onComplete,
}: ExamWorkspaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [autoAdvanceNotice, setAutoAdvanceNotice] = useState<string | null>(null);
  const [internalEndConfirm, setInternalEndConfirm] = useState(false);

  const selectedOptionRef = useRef<OptionKey | null>(null);
  const timeLeftRef = useRef<number>(SECONDS_PER_QUESTION);
  const attemptsRef = useRef<QuestionAttempt[]>([]);
  const currentIndexRef = useRef<number>(0);
  const hasCompletedRef = useRef<boolean>(false);

  selectedOptionRef.current = selectedOption;
  timeLeftRef.current = timeLeft;
  attemptsRef.current = attempts;
  currentIndexRef.current = currentIndex;

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const finishEarly = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;

    const existingAttempts = [...attemptsRef.current];
    const currentQ = questions[currentIndexRef.current];

    if (currentQ && !existingAttempts.some((a) => a.questionId === currentQ.id)) {
      const spent = Math.min(
        SECONDS_PER_QUESTION,
        Math.max(0, SECONDS_PER_QUESTION - timeLeftRef.current)
      );
      const chosen = selectedOptionRef.current;
      existingAttempts.push({
        questionId: currentQ.id,
        selectedOption: chosen,
        correctAnswer: currentQ.correctAnswer,
        isCorrect: chosen === currentQ.correctAnswer,
        timedOut: false,
        timeSpentSeconds: spent,
      });
    }

    for (let i = currentIndexRef.current + 1; i < questions.length; i++) {
      const q = questions[i];
      existingAttempts.push({
        questionId: q.id,
        selectedOption: null,
        correctAnswer: q.correctAnswer,
        isCorrect: false,
        timedOut: false,
        timeSpentSeconds: 0,
      });
    }

    onComplete(existingAttempts);
  }, [onComplete, questions]);

  const advanceQuestion = useCallback(
    (timedOut: boolean, forceSkip = false) => {
      if (hasCompletedRef.current) return;

      const idx = currentIndexRef.current;
      const q = questions[idx];
      if (!q) return;

      const chosen = forceSkip ? null : selectedOptionRef.current;
      const spent = timedOut
        ? SECONDS_PER_QUESTION
        : Math.min(SECONDS_PER_QUESTION, Math.max(1, SECONDS_PER_QUESTION - timeLeftRef.current));

      const attempt: QuestionAttempt = {
        questionId: q.id,
        selectedOption: chosen,
        correctAnswer: q.correctAnswer,
        isCorrect: chosen === q.correctAnswer,
        timedOut,
        timeSpentSeconds: spent,
      };

      const nextAttempts = [...attemptsRef.current, attempt];
      setAttempts(nextAttempts);

      if (idx >= questions.length - 1) {
        hasCompletedRef.current = true;
        onComplete(nextAttempts);
        return;
      }

      setAutoAdvanceNotice(
        timedOut
          ? `Waktu 60 detik untuk soal #${q.id} telah habis. Sistem beralih ke soal berikutnya.`
          : null
      );
      setCurrentIndex(idx + 1);
      setSelectedOption(null);
      setTimeLeft(SECONDS_PER_QUESTION);
    },
    [onComplete, questions]
  );

  // Per-question 60-second countdown timer
  useEffect(() => {
    if (showEndConfirm || internalEndConfirm) {
      return;
    }

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          window.setTimeout(() => {
            advanceQuestion(true);
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [currentIndex, advanceQuestion, showEndConfirm, internalEndConfirm]);

  // Keyboard shortcuts: A-E or 1-5 to select option, Enter to advance
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showEndConfirm || internalEndConfirm) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      const map: Record<string, OptionKey> = {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
        E: 'E',
        '1': 'A',
        '2': 'B',
        '3': 'C',
        '4': 'D',
        '5': 'E',
      };

      if (map[key]) {
        e.preventDefault();
        setSelectedOption(map[key]);
      } else if (e.key === 'Enter' && selectedOptionRef.current !== null) {
        e.preventDefault();
        advanceQuestion(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceQuestion, showEndConfirm, internalEndConfirm]);

  if (!currentQuestion) return null;

  const isCriticalTime = timeLeft <= 10;
  const isWarningTime = timeLeft > 10 && timeLeft <= 20;
  const progressRatio = timeLeft / SECONDS_PER_QUESTION;
  const formattedSeconds = `00:${String(timeLeft).padStart(2, '0')}`;
  const isModalVisible = showEndConfirm || internalEndConfirm;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {autoAdvanceNotice && (
        <div
          role="status"
          className="mb-5 flex items-center gap-2.5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>{autoAdvanceNotice}</span>
        </div>
      )}

      {isModalVisible && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="end-exam-title"
          className="mb-6 rounded-xl border border-red-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <h2 id="end-exam-title" className="text-base font-semibold text-slate-900">
                Akhiri simulasi sekarang?
              </h2>
              <p className="text-sm text-slate-600">
                Anda baru menyelesaikan {attempts.length} dari {totalQuestions} soal. Soal yang
                belum dikerjakan akan dicatat sebagai tidak dijawab pada laporan akhir.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setInternalEndConfirm(false);
                  onCancelEndConfirm();
                }}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50"
              >
                Lanjutkan Tes
              </button>
              <button
                type="button"
                onClick={finishEarly}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-red-700"
              >
                Ya, Akhiri & Lihat Laporan
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <section className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
              <span className="font-semibold text-slate-900 tabular-nums">
                Soal {currentIndex + 1} dari {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span>Nomor Paket #{currentQuestion.id}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-blue-700">{currentQuestion.category}</span>
            </div>

            <div
              className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2 shrink-0 ${
                isCriticalTime
                  ? 'border-red-200 bg-red-50 text-red-700'
                  : isWarningTime
                    ? 'border-amber-200 bg-amber-50 text-amber-800'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono text-lg font-semibold tabular-nums">
                {formattedSeconds}
              </span>
              <span className="text-xs font-medium">
                {isCriticalTime ? 'Waktu Hampir Habis' : 'Sisa Waktu'}
              </span>
            </div>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
            <div
              className={`h-full w-full origin-left transition-transform duration-300 ease-linear ${
                isCriticalTime
                  ? 'bg-red-600'
                  : isWarningTime
                    ? 'bg-amber-500'
                    : 'bg-blue-700'
              }`}
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          <div className="space-y-5">
            <h2 className="text-lg font-medium leading-relaxed text-slate-900 sm:text-[19px]">
              {currentQuestion.prompt}
            </h2>

            <div className="space-y-3" role="radiogroup" aria-label="Pilihan jawaban">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOption === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedOption(option.key)}
                    className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700 group-hover:border-slate-400'
                      }`}
                    >
                      {option.key}
                    </span>
                    <span className="pt-0.5 text-[15px] leading-relaxed">{option.text}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => advanceQuestion(false, true)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 whitespace-nowrap hover:bg-slate-50 hover:text-slate-900 transition-colors"
            >
              Lewati Tanpa Jawaban
            </button>

            <button
              type="button"
              disabled={!selectedOption}
              onClick={() => advanceQuestion(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {isLastQuestion ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan & Selesaikan Simulasi</span>
                </>
              ) : (
                <>
                  <span>Simpan & Lanjut</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </section>

        <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <p className="text-xs font-medium text-slate-500">Peserta Simulasi</p>
            <p className="text-sm font-semibold text-slate-900">
              {participantProfile.name.trim() || 'Peserta Simulasi'}
            </p>
            <p className="text-xs text-slate-600">
              {participantProfile.role.trim() || 'Pengawas Sekolah'}
              {participantProfile.nip.trim() ? ` · NIP ${participantProfile.nip.trim()}` : ''}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Peta Progres Soal</h3>
            <span className="font-mono text-xs font-medium text-slate-600 tabular-nums">
              {attempts.length}/{totalQuestions} selesai
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
            {questions.map((q, idx) => {
              const pastAttempt = attempts[idx];
              const isCurrent = idx === currentIndex;

              let cellStyle = 'border-slate-200 bg-slate-50 text-slate-500';
              let statusSuffix = 'Belum dikerjakan';

              if (isCurrent) {
                cellStyle = 'border-blue-700 bg-blue-700 text-white';
                statusSuffix = 'Sedang dikerjakan';
              } else if (pastAttempt) {
                if (pastAttempt.selectedOption !== null) {
                  cellStyle = 'border-emerald-200 bg-emerald-50 text-emerald-800';
                  statusSuffix = `Dijawab (${pastAttempt.selectedOption})`;
                } else {
                  cellStyle = 'border-amber-200 bg-amber-50 text-amber-800';
                  statusSuffix = 'Tidak dijawab';
                }
              }

              return (
                <div
                  key={q.id}
                  title={`Nomor urut ${idx + 1} (Soal #${q.id}): ${statusSuffix}`}
                  className={`flex h-9 items-center justify-center rounded-md border font-mono text-xs font-semibold tabular-nums ${cellStyle}`}
                >
                  {idx + 1}
                </div>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded border border-blue-700 bg-blue-700" />
                <span>Soal aktif (60 detik)</span>
              </span>
              <span className="font-mono tabular-nums">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded border border-emerald-200 bg-emerald-50" />
                <span>Sudah dijawab</span>
              </span>
              <span className="font-mono tabular-nums">
                {attempts.filter((a) => a.selectedOption !== null).length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded border border-amber-200 bg-amber-50" />
                <span>Kosong / Waktu habis</span>
              </span>
              <span className="font-mono tabular-nums">
                {attempts.filter((a) => a.selectedOption === null).length}
              </span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-3">
            <p className="text-xs leading-relaxed text-slate-500">
              Pintasan papan ketik: tekan <strong className="font-semibold text-slate-700">A–E</strong>{' '}
              untuk memilih opsi dan <strong className="font-semibold text-slate-700">Enter</strong>{' '}
              untuk menyimpan serta lanjut ke soal berikutnya.
            </p>
            <button
              type="button"
              onClick={() => setInternalEndConfirm(true)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Selesaikan Simulasi Lebih Awal
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
