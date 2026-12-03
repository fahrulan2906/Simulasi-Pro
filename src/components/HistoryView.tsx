import { Trash2 } from 'lucide-react';
import { ExamResult } from '../types/exam';

interface HistoryViewProps {
  history: ExamResult[];
  onOpenReport: (result: ExamResult) => void;
  onDeleteResult: (id: string) => void;
  onStartExam: () => void;
}

export function HistoryView({
  history,
  onOpenReport,
  onDeleteResult,
  onStartExam,
}: HistoryViewProps) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Riwayat Simulasi Tersimpan
          </h1>
          <p className="text-sm text-slate-600">
            Catatan hasil latihan sebelumnya untuk memantau perkembangan ketepatan dan kecepatan
            pengerjaan.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartExam}
          className="rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-blue-800 transition-colors"
        >
          Simulasi Baru
        </button>
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">Belum ada riwayat simulasi</p>
          <p className="text-sm text-slate-600">
            Selesaikan satu sesi simulasi 40 soal untuk menyimpan laporan hasil pengerjaan di
            perangkat ini.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onStartExam}
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 transition-colors"
            >
              Mulai Simulasi Sekarang
            </button>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">Tanggal & Peserta</th>
                  <th className="px-4 py-3.5">Mode</th>
                  <th className="px-4 py-3.5 text-right">Benar</th>
                  <th className="px-4 py-3.5 text-right">Salah / Kosong</th>
                  <th className="px-4 py-3.5 text-right">Skor</th>
                  <th className="px-5 py-3.5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((item) => {
                  const pct = Math.round((item.correctCount / item.totalQuestions) * 100);
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-900">
                          {item.participantName.trim() || 'Peserta Simulasi'}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.participantRole || 'Pengawas Sekolah'}
                          {item.participantNip ? ` · NIP ${item.participantNip}` : ''} ·{' '}
                          {new Date(item.completedAt).toLocaleString('id-ID', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-700">
                        {item.mode === 'wrong-only'
                          ? `Ulang Soal Salah (${item.totalQuestions})`
                          : `Paket Lengkap (${item.totalQuestions})`}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-emerald-700 tabular-nums">
                        {item.correctCount}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-semibold text-red-700 tabular-nums">
                        {item.wrongCount + item.unansweredCount}
                      </td>
                      <td className="px-4 py-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                        {pct}%
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenReport(item)}
                            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50"
                          >
                            Lihat Laporan
                          </button>
                          <button
                            type="button"
                            aria-label="Hapus riwayat simulasi"
                            onClick={() => onDeleteResult(item.id)}
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );
}
