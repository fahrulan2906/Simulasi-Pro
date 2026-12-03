import { RefObject } from 'react';
import { ArrowRight, Clock, FileCheck2, ListChecks, Shuffle } from 'lucide-react';
import { PROFILING_ASN_QUESTIONS, SECONDS_PER_QUESTION } from '../data/questions';
import { ExamResult, ParticipantProfile, QuestionCategory } from '../types/exam';

interface HomeViewProps {
  profile: ParticipantProfile;
  nameError: string | null;
  nameInputRef: RefObject<HTMLInputElement | null>;
  shuffleQuestions: boolean;
  latestResult: ExamResult | null;
  onChangeProfile: (updates: Partial<ParticipantProfile>) => void;
  onToggleShuffle: (value: boolean) => void;
  onStartExam: () => void;
  onViewLatestReport: () => void;
  onViewBank: () => void;
}

export function HomeView({
  profile,
  nameError,
  nameInputRef,
  shuffleQuestions,
  latestResult,
  onChangeProfile,
  onToggleShuffle,
  onStartExam,
  onViewLatestReport,
  onViewBank,
}: HomeViewProps) {
  const categoryCounts = PROFILING_ASN_QUESTIONS.reduce<Record<string, number>>(
    (acc, q) => {
      acc[q.category] = (acc[q.category] || 0) + 1;
      return acc;
    },
    {}
  );

  const orderedCategories = Object.entries(categoryCounts) as [QuestionCategory, number][];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <section className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-medium text-blue-700">
              Persiapan Uji Kompetensi · Pengawas Sekolah
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Simulasi Tes Profiling ASN 40 Soal
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600">
              Latihan terukur berbasis Computer Assisted Test (CAT) menggunakan 40 butir soal
              kompetensi dasar ASN. Setiap soal dibatasi waktu 60 detik dan diakhiri laporan
              rinci soal benar, salah, serta pembahasan lengkap.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <ListChecks className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Jumlah Butir Soal</p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {PROFILING_ASN_QUESTIONS.length} Soal
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Batas Waktu per Soal</p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {SECONDS_PER_QUESTION} Detik
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Evaluasi Akhir</p>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  Laporan Benar & Salah
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                Data Identitas Peserta & Pengaturan Simulasi
              </h2>
              <p className="text-xs text-slate-500">
                Identitas ini akan dicantumkan pada lembar simulasi dan laporan hasil evaluasi.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="participant-name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Nama Lengkap <span className="text-red-600">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="participant-name"
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => onChangeProfile({ name: e.target.value })}
                  placeholder="Contoh: Drs. Ahmad Suryadi, M.Pd."
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'participant-name-error' : undefined}
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                    nameError
                      ? 'border-red-500 focus:border-red-600 focus:ring-red-600/20'
                      : 'border-slate-300 focus:border-blue-700 focus:ring-blue-700/20'
                  }`}
                />
                {nameError && (
                  <p id="participant-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="participant-nip"
                  className="block text-sm font-medium text-slate-700"
                >
                  NIP <span className="text-xs font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  id="participant-nip"
                  type="text"
                  inputMode="numeric"
                  value={profile.nip}
                  onChange={(e) => onChangeProfile({ nip: e.target.value })}
                  placeholder="Contoh: 197804122005011004"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="participant-role"
                  className="block text-sm font-medium text-slate-700"
                >
                  Jabatan
                </label>
                <input
                  id="participant-role"
                  type="text"
                  value={profile.role}
                  onChange={(e) => onChangeProfile({ role: e.target.value })}
                  placeholder="Pengawas Sekolah"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="participant-institution"
                  className="block text-sm font-medium text-slate-700"
                >
                  Instansi / Unit Kerja{' '}
                  <span className="text-xs font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  id="participant-institution"
                  type="text"
                  value={profile.institution}
                  onChange={(e) => onChangeProfile({ institution: e.target.value })}
                  placeholder="Contoh: Dinas Pendidikan dan Kebudayaan"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>
            </div>

            <label className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 cursor-pointer hover:bg-slate-100/80 transition-colors">
              <div className="flex items-center gap-3">
                <Shuffle className="h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Acak Urutan Soal
                  </span>
                  <span className="block text-xs text-slate-500">
                    Nonaktifkan untuk mengerjakan urut nomor 1–40 sesuai paket soal asli
                  </span>
                </div>
              </div>
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => onToggleShuffle(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
              />
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartExam}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>Mulai Simulasi 40 Soal</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onViewBank}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50 transition-colors"
              >
                Lihat Daftar Soal
              </button>
            </div>
          </div>

          {latestResult && (
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  Hasil Simulasi Terakhir · {latestResult.participantName} ·{' '}
                  {new Date(latestResult.completedAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
                <p className="text-sm font-semibold text-slate-900 tabular-nums">
                  Benar {latestResult.correctCount} dari {latestResult.totalQuestions} soal (
                  {Math.round((latestResult.correctCount / latestResult.totalQuestions) * 100)}%)
                </p>
              </div>
              <button
                type="button"
                onClick={onViewLatestReport}
                className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-800 whitespace-nowrap shrink-0 hover:bg-blue-100 transition-colors"
              >
                Buka Laporan Terakhir
              </button>
            </div>
          )}
        </section>

        <aside className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Kisi-Kisi & Distribusi Kompetensi
            </h2>
            <p className="text-xs text-slate-500">
              Sebaran 40 soal berdasarkan bidang penalaran dan pemecahan masalah
            </p>
          </div>

          <div className="divide-y divide-slate-100 border-y border-slate-200">
            {orderedCategories.map(([category, count]) => (
              <div
                key={category}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <span className="font-medium text-slate-700">{category}</span>
                <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                  {count} soal
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 text-xs leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-900">Ketentuan Pengerjaan:</p>
            <ul className="list-disc space-y-1.5 pl-4">
              <li>
                Setiap soal memiliki penghitung waktu mundur tepat{' '}
                <strong className="font-semibold text-slate-900">60 detik</strong>.
              </li>
              <li>
                Jika Anda memilih jawaban sebelum waktu habis, klik{' '}
                <strong className="font-semibold text-slate-900">Simpan & Lanjut</strong> untuk
                berpindah ke soal berikutnya.
              </li>
              <li>
                Apabila waktu 60 detik berakhir, sistem otomatis menyimpan pilihan aktif (atau
                menandai tidak dijawab) dan langsung melanjutkan ke soal berikutnya.
              </li>
              <li>
                Di akhir sesi tersedia laporan lengkap soal benar, soal salah, waktu pengerjaan,
                serta pembahasan setiap nomor.
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}
