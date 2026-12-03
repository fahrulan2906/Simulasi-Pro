import { useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { PROFILING_ASN_QUESTIONS } from '../data/questions';
import { QuestionCategory } from '../types/exam';

export function QuestionBankView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAnswers, setShowAnswers] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<QuestionCategory>();
    for (const q of PROFILING_ASN_QUESTIONS) {
      set.add(q.category);
    }
    return Array.from(set);
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === 'all') return PROFILING_ASN_QUESTIONS;
    return PROFILING_ASN_QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Daftar 40 Soal Latihan Profiling ASN
          </h1>
          <p className="text-sm text-slate-600">
            Telusuri seluruh butir soal beserta opsi dan pembahasan untuk pembelajaran mandiri.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter kategori soal"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-700 focus:outline-none"
          >
            <option value="all">Semua Kategori ({PROFILING_ASN_QUESTIONS.length})</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowAnswers((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition-colors"
          >
            {showAnswers ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" />
                <span>Sembunyikan Kunci & Pembahasan</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>Tampilkan Kunci & Pembahasan</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredQuestions.map((q) => (
          <article
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                Soal #{q.id}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-blue-700">{q.category}</span>
            </div>

            <h2 className="text-base font-medium leading-relaxed text-slate-900">{q.prompt}</h2>

            <div className="grid grid-cols-1 gap-2">
              {q.options.map((opt) => {
                const isAnswer = showAnswers && opt.key === q.correctAnswer;
                return (
                  <div
                    key={opt.key}
                    className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${
                      isAnswer
                        ? 'border-emerald-300 bg-emerald-50/70 font-medium text-emerald-950'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold pt-0.5">{opt.key}.</span>
                    <span>{opt.text}</span>
                  </div>
                );
              })}
            </div>

            {showAnswers && (
              <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                <span className="font-semibold text-emerald-800">
                  Kunci Jawaban {q.correctAnswer} · Pembahasan:{' '}
                </span>
                {q.explanation}
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
