import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Printer,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { PROFILING_ASN_QUESTIONS } from '../data/questions';
import { ExamResult, Question, QuestionAttempt, QuestionCategory } from '../types/exam';

interface ReportViewProps {
  result: ExamResult;
  onRestartFull: () => void;
  onRetryWrongOnly: (wrongQuestions: Question[]) => void;
}

type StatusFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

interface MergedItem {
  orderIndex: number;
  question: Question;
  attempt: QuestionAttempt;
  status: 'correct' | 'wrong' | 'unanswered';
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} detik`;
  return `${mins} menit ${secs} detik`;
}

export function ReportView({ result, onRestartFull, onRetryWrongOnly }: ReportViewProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const questionMap = useMemo(() => {
    const map = new Map<number, Question>();
    for (const q of PROFILING_ASN_QUESTIONS) {
      map.set(q.id, q);
    }
    return map;
  }, []);

  const mergedItems: MergedItem[] = useMemo(() => {
    return result.attempts
      .map((attempt, idx) => {
        const question = questionMap.get(attempt.questionId);
        if (!question) return null;
        const status: MergedItem['status'] =
          attempt.selectedOption === null
            ? 'unanswered'
            : attempt.isCorrect
              ? 'correct'
              : 'wrong';
        return {
          orderIndex: idx + 1,
          question,
          attempt,
          status,
        };
      })
      .filter((item): item is MergedItem => item !== null);
  }, [result.attempts, questionMap]);

  const categoriesInResult = useMemo(() => {
    const set = new Set<QuestionCategory>();
    for (const item of mergedItems) {
      set.add(item.question.category);
    }
    return Array.from(set);
  }, [mergedItems]);

  const categoryBreakdown = useMemo(() => {
    const stats = new Map<
      QuestionCategory,
      { total: number; correct: number; wrong: number; unanswered: number }
    >();

    for (const item of mergedItems) {
      const cat = item.question.category;
      const entry = stats.get(cat) ?? { total: 0, correct: 0, wrong: 0, unanswered: 0 };
      entry.total += 1;
      if (item.status === 'correct') entry.correct += 1;
      else if (item.status === 'wrong') entry.wrong += 1;
      else entry.unanswered += 1;
      stats.set(cat, entry);
    }

    return Array.from(stats.entries());
  }, [mergedItems]);

  const filteredItems = useMemo(() => {
    return mergedItems.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && item.question.category !== categoryFilter) return false;
      return true;
    });
  }, [mergedItems, statusFilter, categoryFilter]);

  const wrongOrUnansweredQuestions = useMemo(() => {
    return mergedItems
      .filter((item) => item.status !== 'correct')
      .map((item) => item.question);
  }, [mergedItems]);

  const correctNumbers = mergedItems
    .filter((i) => i.status === 'correct')
    .map((i) => `#${i.question.id}`);
  const incorrectNumbers = mergedItems
    .filter((i) => i.status !== 'correct')
    .map((i) => `#${i.question.id}`);

  const accuracyPercent =
    result.totalQuestions > 0
      ? Math.round((result.correctCount / result.totalQuestions) * 100)
      : 0;

  const avgSeconds =
    result.totalQuestions > 0
      ? Math.round(result.totalTimeSeconds / result.totalQuestions)
      : 0;

  const scrollToQuestion = (questionId: number) => {
    setStatusFilter('all');
    setCategoryFilter('all');
    window.setTimeout(() => {
      const el = document.getElementById(`report-question-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 50);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Laporan Hasil Simulasi Profiling ASN</span>
            <span aria-hidden="true">·</span>
            <span>
              {result.mode === 'wrong-only' ? 'Latihan Ulang Soal Salah' : 'Paket Lengkap 40 Soal'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {new Date(result.completedAt).toLocaleString('id-ID', {
                dateStyle: 'long',
                timeStyle: 'short',
              })}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {result.participantName.trim() || 'Peserta Simulasi'}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span>{result.participantRole.trim() || 'Pengawas Sekolah'}</span>
            {result.participantNip && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-xs sm:text-sm">NIP {result.participantNip}</span>
              </>
            )}
            {result.participantInstitution && (
              <>
                <span aria-hidden="true">·</span>
                <span>{result.participantInstitution}</span>
              </>
            )}
          </div>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition-colors"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Cetak Laporan</span>
          </button>
          {wrongOrUnansweredQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrongOnly(wrongOrUnansweredQuestions)}
              className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-800 whitespace-nowrap hover:bg-blue-100 transition-colors"
            >
              <Target className="h-4 w-4" aria-hidden="true" />
              <span>Latih Ulang {wrongOrUnansweredQuestions.length} Soal Salah</span>
            </button>
          )}
          <button
            type="button"
            onClick={onRestartFull}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-blue-800 transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Ulangi Simulasi 40 Soal</span>
          </button>
        </div>
      </section>

      <section
        aria-label="Ringkasan skor"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Ketepatan Skor</p>
          <p className="mt-1 font-mono text-3xl font-bold text-slate-900 tabular-nums">
            {accuracyPercent}%
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            {result.correctCount} dari {result.totalQuestions} butir soal
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Jawaban Benar</span>
          </div>
          <p className="mt-1 font-mono text-3xl font-bold text-emerald-900 tabular-nums">
            {result.correctCount}
          </p>
          <p className="mt-1 text-xs text-emerald-800">Sesuai kunci jawaban</p>
        </div>

        <div className="rounded-xl border border-red-200 bg-red-50/40 p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-red-800">
            <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Jawaban Salah & Kosong</span>
          </div>
          <p className="mt-1 font-mono text-3xl font-bold text-red-900 tabular-nums">
            {result.wrongCount + result.unansweredCount}
          </p>
          <p className="mt-1 text-xs text-red-800 tabular-nums">
            {result.wrongCount} salah · {result.unansweredCount} tidak dijawab
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Durasi Pengerjaan</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
            {formatDuration(result.totalTimeSeconds)}
          </p>
          <p className="mt-2 text-xs text-slate-600 tabular-nums">
            Rata-rata {avgSeconds} detik per soal
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Peta Nomor Soal Benar & Salah
            </h2>
            <p className="text-xs text-slate-500">
              Klik nomor soal untuk langsung menuju pembahasan rincinya di bawah
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-8">
            {mergedItems.map((item) => {
              const buttonStyles =
                item.status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  : item.status === 'wrong'
                    ? 'border-red-200 bg-red-50 text-red-900 hover:bg-red-100'
                    : 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100';

              const mark = item.status === 'correct' ? '✓' : item.status === 'wrong' ? '✕' : '—';

              return (
                <button
                  key={item.question.id}
                  type="button"
                  onClick={() => scrollToQuestion(item.question.id)}
                  title={`Soal #${item.question.id}: ${
                    item.status === 'correct'
                      ? 'Benar'
                      : item.status === 'wrong'
                        ? 'Salah'
                        : 'Tidak Dijawab'
                  }`}
                  className={`flex h-10 items-center justify-center gap-1 rounded-md border font-mono text-xs font-semibold tabular-nums transition-colors ${buttonStyles}`}
                >
                  <span>{item.question.id}</span>
                  <span aria-hidden="true">{mark}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
            <p>
              <strong className="font-semibold text-emerald-800">
                Daftar Nomor Benar ({correctNumbers.length}):
              </strong>{' '}
              <span className="font-mono">
                {correctNumbers.length > 0 ? correctNumbers.join(', ') : 'Tidak ada'}
              </span>
            </p>
            <p>
              <strong className="font-semibold text-red-800">
                Daftar Nomor Salah / Tidak Dijawab ({incorrectNumbers.length}):
              </strong>{' '}
              <span className="font-mono">
                {incorrectNumbers.length > 0 ? incorrectNumbers.join(', ') : 'Tidak ada'}
              </span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Capaian per Kategori Kompetensi
            </h2>
            <p className="text-xs text-slate-500">
              Distribusi ketepatan jawaban pada masing-masing aspek Profiling ASN
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2 pr-3">Kompetensi</th>
                  <th className="py-2 px-3 text-right">Benar</th>
                  <th className="py-2 px-3 text-right">Salah/Kosong</th>
                  <th className="py-2 pl-3 text-right">Akurasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {categoryBreakdown.map(([cat, stat]) => {
                  const pct = Math.round((stat.correct / stat.total) * 100);
                  return (
                    <tr key={cat}>
                      <td className="py-2.5 pr-3 font-medium text-slate-800">{cat}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-emerald-700 tabular-nums">
                        {stat.correct}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-red-700 tabular-nums">
                        {stat.wrong + stat.unanswered}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono font-semibold text-slate-900 tabular-nums">
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Laporan Rinci Jawaban & Pembahasan
            </h2>
            <p className="text-xs text-slate-500">
              Menampilkan {filteredItems.length} dari {mergedItems.length} soal yang dikerjakan
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter status jawaban"
              className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'all', label: `Semua (${mergedItems.length})` },
                  { id: 'correct', label: `Benar (${result.correctCount})` },
                  { id: 'wrong', label: `Salah (${result.wrongCount})` },
                  { id: 'unanswered', label: `Kosong (${result.unansweredCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    statusFilter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter kategori soal"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-700 focus:outline-none"
            >
              <option value="all">Semua Kategori</option>
              {categoriesInResult.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Tidak ada soal yang sesuai dengan filter yang dipilih.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map(({ question, attempt, status, orderIndex }) => {
              const statusBadge =
                status === 'correct' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Jawaban Benar</span>
                  </span>
                ) : status === 'wrong' ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Jawaban Salah</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {attempt.timedOut ? 'Waktu 60 Detik Habis (Tidak Dijawab)' : 'Tidak Dijawab'}
                    </span>
                  </span>
                );

              return (
                <article
                  key={question.id}
                  id={`report-question-${question.id}`}
                  className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-900 tabular-nums">
                        Soal #{question.id}
                      </span>
                      {result.shuffled && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Urutan ke-{orderIndex}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">{question.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Waktu: {attempt.timeSpentSeconds} detik
                      </span>
                    </div>

                    {statusBadge}
                  </div>

                  <h3 className="text-base font-medium leading-relaxed text-slate-900">
                    {question.prompt}
                  </h3>

                  <div className="grid grid-cols-1 gap-2">
                    {question.options.map((opt) => {
                      const isCorrectOpt = opt.key === question.correctAnswer;
                      const isUserChoice = opt.key === attempt.selectedOption;

                      let rowClass = 'border-slate-200 bg-white text-slate-700';
                      let tagText: string | null = null;

                      if (isCorrectOpt && isUserChoice) {
                        rowClass = 'border-emerald-300 bg-emerald-50/70 text-emerald-950 font-medium';
                        tagText = 'Pilihan Anda · Kunci Benar';
                      } else if (isCorrectOpt) {
                        rowClass = 'border-emerald-300 bg-emerald-50/60 text-emerald-950 font-medium';
                        tagText = 'Kunci Benar';
                      } else if (isUserChoice) {
                        rowClass = 'border-red-300 bg-red-50/70 text-red-950';
                        tagText = 'Pilihan Anda (Salah)';
                      }

                      return (
                        <div
                          key={opt.key}
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-sm ${rowClass}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="font-mono text-xs font-semibold pt-0.5">
                              {opt.key}.
                            </span>
                            <span>{opt.text}</span>
                          </div>
                          {tagText && (
                            <span className="font-mono text-xs font-semibold whitespace-nowrap">
                              {tagText}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                    <span className="font-semibold text-slate-900">Pembahasan: </span>
                    {question.explanation}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
