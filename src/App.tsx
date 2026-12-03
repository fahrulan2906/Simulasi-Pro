import { useEffect, useRef, useState } from 'react';
import { ExamWorkspace } from './components/ExamWorkspace';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { HomeView } from './components/HomeView';
import { QuestionBankView } from './components/QuestionBankView';
import { ReportView } from './components/ReportView';
import { PROFILING_ASN_QUESTIONS } from './data/questions';
import {
  AppView,
  ExamResult,
  ParticipantProfile,
  Question,
  QuestionAttempt,
} from './types/exam';

const HISTORY_STORAGE_KEY = 'profiling_asn_sim_history_v1';
const PROFILE_STORAGE_KEY = 'profiling_asn_sim_profile_v1';

const DEFAULT_PROFILE: ParticipantProfile = {
  name: '',
  nip: '',
  role: 'Pengawas Sekolah',
  institution: '',
};

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [profile, setProfile] = useState<ParticipantProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          name: parsed.name ?? '',
          nip: parsed.nip ?? '',
          role: parsed.role ?? 'Pengawas Sekolah',
          institution: parsed.institution ?? '',
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROFILE;
  });

  const [nameError, setNameError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [shuffleQuestions, setShuffleQuestions] = useState(false);

  const [history, setHistory] = useState<ExamResult[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [examQuestions, setExamQuestions] = useState<Question[]>(PROFILING_ASN_QUESTIONS);
  const [examMode, setExamMode] = useState<'full' | 'wrong-only'>('full');
  const [examSessionId, setExamSessionId] = useState<number>(1);
  const [activeReport, setActiveReport] = useState<ExamResult | null>(null);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage errors
    }
  }, [history]);

  const handleProfileChange = (updates: Partial<ParticipantProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
    if (updates.name !== undefined && updates.name.trim().length > 0) {
      setNameError(null);
    }
  };

  const ensureValidName = (): boolean => {
    if (profile.name.trim().length === 0) {
      setNameError('Silakan isi nama lengkap Anda terlebih dahulu sebelum memulai simulasi.');
      setView('home');
      window.setTimeout(() => {
        nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        nameInputRef.current?.focus();
      }, 50);
      return false;
    }
    setNameError(null);
    return true;
  };

  const startFullSimulation = () => {
    if (!ensureValidName()) return;
    const ordered = shuffleQuestions
      ? shuffleArray(PROFILING_ASN_QUESTIONS)
      : [...PROFILING_ASN_QUESTIONS];
    setExamQuestions(ordered);
    setExamMode('full');
    setExamSessionId((prev) => prev + 1);
    setShowEndConfirm(false);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startWrongOnlySimulation = (wrongQuestions: Question[]) => {
    if (wrongQuestions.length === 0) return;
    if (!ensureValidName()) return;
    setExamQuestions(wrongQuestions);
    setExamMode('wrong-only');
    setExamSessionId((prev) => prev + 1);
    setShowEndConfirm(false);
    setView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExamComplete = (attempts: QuestionAttempt[]) => {
    const correctCount = attempts.filter((a) => a.isCorrect).length;
    const unansweredCount = attempts.filter((a) => a.selectedOption === null).length;
    const wrongCount = attempts.length - correctCount - unansweredCount;
    const totalTimeSeconds = attempts.reduce((sum, a) => sum + a.timeSpentSeconds, 0);

    const newResult: ExamResult = {
      id: `sim_${Date.now()}`,
      participantName: profile.name.trim() || 'Peserta Simulasi',
      participantNip: profile.nip.trim() || undefined,
      participantRole: profile.role.trim() || 'Pengawas Sekolah',
      participantInstitution: profile.institution.trim() || undefined,
      completedAt: new Date().toISOString(),
      mode: examMode,
      shuffled: shuffleQuestions,
      totalQuestions: attempts.length,
      correctCount,
      wrongCount,
      unansweredCount,
      totalTimeSeconds,
      attempts,
    };

    setHistory((prev) => [newResult, ...prev].slice(0, 20));
    setActiveReport(newResult);
    setShowEndConfirm(false);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (targetView: AppView) => {
    if (view === 'exam') {
      setShowEndConfirm(true);
      return;
    }
    setView(targetView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
    if (activeReport?.id === id) {
      setActiveReport(null);
    }
  };

  const handleOpenReport = (result: ExamResult) => {
    setActiveReport(result);
    setView('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header
        currentView={view}
        isExamActive={view === 'exam'}
        onNavigate={handleNavigate}
        onStartExam={startFullSimulation}
        onRequestEndExam={() => setShowEndConfirm(true)}
      />

      <div className="flex-1">
        {view === 'home' && (
          <HomeView
            profile={profile}
            nameError={nameError}
            nameInputRef={nameInputRef}
            shuffleQuestions={shuffleQuestions}
            latestResult={history[0] ?? null}
            onChangeProfile={handleProfileChange}
            onToggleShuffle={setShuffleQuestions}
            onStartExam={startFullSimulation}
            onViewLatestReport={() => {
              if (history[0]) handleOpenReport(history[0]);
            }}
            onViewBank={() => handleNavigate('bank')}
          />
        )}

        {view === 'exam' && (
          <ExamWorkspace
            key={examSessionId}
            questions={examQuestions}
            participantProfile={profile}
            showEndConfirm={showEndConfirm}
            onCancelEndConfirm={() => setShowEndConfirm(false)}
            onComplete={handleExamComplete}
          />
        )}

        {view === 'report' && activeReport && (
          <ReportView
            result={activeReport}
            onRestartFull={startFullSimulation}
            onRetryWrongOnly={startWrongOnlySimulation}
          />
        )}

        {view === 'bank' && <QuestionBankView />}

        {view === 'history' && (
          <HistoryView
            history={history}
            onOpenReport={handleOpenReport}
            onDeleteResult={handleDeleteHistory}
            onStartExam={startFullSimulation}
          />
        )}
      </div>

      <footer className="no-print border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>Simulasi Persiapan Tes Profiling ASN · 40 Soal Kompetensi Dasar</span>
          <span>Batas waktu 60 detik per soal · Laporan evaluasi benar & salah otomatis</span>
        </div>
      </footer>
    </div>
  );
}
