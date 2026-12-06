import { useEffect, useMemo, useState } from 'react';
import { CourseOverview } from './components/CourseOverview';
import { DiagnosticModal } from './components/DiagnosticModal';
import { LessonStudio } from './components/LessonStudio';
import { MathLab } from './components/MathLab';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ProgressDashboard } from './components/ProgressDashboard';
import { SRSReviewView } from './components/SRSReviewView';
import { SymbolsAtlasView } from './components/SymbolsAtlasView';
import { TopBar } from './components/TopBar';
import { MATH_LESSONS } from './data/mathLessons';
import { MATH_STAGES } from './data/mathRoadmap';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import { AppView, MathLabTab, MathLesson, MathProgressState } from './types/course';
import {
  calculateMathStats,
  createInitialMathProgress,
  evaluateLessonMastery,
  MATH_STORAGE_KEY,
  scheduleSRSReview,
  SRSQuality,
  validateAndMigrateMathProgress,
} from './utils/mathEngine';

export default function App() {
  const validLessonIds = useMemo(() => MATH_LESSONS.map((l) => l.id), []);

  const [progress, setProgress] = useLocalStorageState<MathProgressState>(
    MATH_STORAGE_KEY,
    createInitialMathProgress('lesson-1-1', 'light'),
    (raw) => validateAndMigrateMathProgress(raw, validLessonIds, 'lesson-1-1'),
  );

  const [activeView, setActiveView] = useState<AppView>('overview');
  const [labTab, setLabTab] = useState<MathLabTab>('foundations');
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);

  // Sync Tailwind v4 dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const stats = useMemo(
    () => calculateMathStats(MATH_STAGES, MATH_LESSONS, progress),
    [progress],
  );

  const activeLesson =
    MATH_LESSONS.find((l) => l.id === progress.activeLessonId) ?? MATH_LESSONS[0];

  const handleToggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
      lastUpdatedAt: new Date().toISOString(),
    }));
  };

  const handleSelectLesson = (lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      activeLessonId: lessonId,
      lastUpdatedAt: new Date().toISOString(),
    }));
    setActiveView('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (tab: MathLabTab = 'foundations') => {
    setLabTab(tab);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenGlossary = () => {
    setActiveView('glossary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteDiagnostic = (
    answers: Record<string, number>,
    recommendedLessonId: string,
    goToLesson: boolean,
  ) => {
    setProgress((prev) => ({
      ...prev,
      diagnosticAnswers: answers,
      diagnosticCompleted: true,
      activeLessonId: goToLesson ? recommendedLessonId : prev.activeLessonId,
      lastUpdatedAt: new Date().toISOString(),
    }));
    if (goToLesson) {
      setDiagnosticOpen(false);
      setActiveView('lesson');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  };

  const handleToggleExerciseDone = (lessonId: string, exerciseId: string) => {
    setProgress((prev) => {
      const current = prev.completedExerciseIds[lessonId] ?? [];
      const exists = current.includes(exerciseId);
      return {
        ...prev,
        completedExerciseIds: {
          ...prev.completedExerciseIds,
          [lessonId]: exists
            ? current.filter((id) => id !== exerciseId)
            : [...current, exerciseId],
        },
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  };

  const handleSelectQuizOption = (questionId: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: optionIndex,
      },
      lastUpdatedAt: new Date().toISOString(),
    }));
  };

  const handleSubmitMasteryCheck = (lesson: MathLesson) => {
    const nowIso = new Date().toISOString();
    setProgress((prev) => {
      const evaluation = evaluateLessonMastery(lesson, prev.quizAnswers);
      if (!evaluation.passed) {
        return {
          ...prev,
          lastUpdatedAt: nowIso,
        };
      }

      const nextCompleted = prev.completedLessonIds.includes(lesson.id)
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lesson.id];

      const idx = MATH_LESSONS.findIndex((l) => l.id === lesson.id);
      const nextLesson = idx >= 0 && idx < MATH_LESSONS.length - 1 ? MATH_LESSONS[idx + 1] : null;

      const updatedSrs = prev.srsCards[lesson.id]
        ? prev.srsCards[lesson.id]
        : scheduleSRSReview(undefined, lesson.id, 'good', nowIso);

      const filteredLogs = prev.dailyLogs.filter((entry) => entry.lessonId !== lesson.id);
      const newLogEntry = {
        lessonId: lesson.id,
        dateIso: nowIso,
        masteryScorePercent: evaluation.scorePercent,
        acquiredSkills: lesson.acquiredSkills,
        weakAreas: evaluation.weakConceptTags,
        nextTopicId: nextLesson ? nextLesson.id : null,
      };

      return {
        ...prev,
        completedLessonIds: nextCompleted,
        srsCards: {
          ...prev.srsCards,
          [lesson.id]: updatedSrs,
        },
        dailyLogs: [newLogEntry, ...filteredLogs],
        lastUpdatedAt: nowIso,
      };
    });
  };

  const handleUpdateNote = (lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      lessonNotes: {
        ...prev.lessonNotes,
        [lessonId]: note,
      },
      lastUpdatedAt: new Date().toISOString(),
    }));
  };

  const handleRateSRSCard = (lessonId: string, quality: SRSQuality) => {
    const nowIso = new Date().toISOString();
    setProgress((prev) => ({
      ...prev,
      srsCards: {
        ...prev.srsCards,
        [lessonId]: scheduleSRSReview(prev.srsCards[lessonId], lessonId, quality, nowIso),
      },
      lastUpdatedAt: nowIso,
    }));
  };

  const handleAddLessonToSRS = (lessonId: string) => {
    const nowIso = new Date().toISOString();
    setProgress((prev) => {
      if (prev.srsCards[lessonId]) return prev;
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [lessonId]: scheduleSRSReview(undefined, lessonId, 'good', nowIso),
        },
        lastUpdatedAt: nowIso,
      };
    });
  };

  const handleCompleteProof = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedProofIds.includes(lessonId)) return prev;
      return {
        ...prev,
        completedProofIds: [...prev.completedProofIds, lessonId],
        lastUpdatedAt: new Date().toISOString(),
      };
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `math-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText);
      const migrated = validateAndMigrateMathProgress(parsed, validLessonIds, 'lesson-1-1');
      setProgress(migrated);
      return { ok: true, message: 'پشتیبان پیشرفت با موفقیت بازیابی شد.' };
    } catch {
      return { ok: false, message: 'فایل JSON معتبر نیست.' };
    }
  };

  const handleResetProgress = () => {
    setProgress(createInitialMathProgress('lesson-1-1', progress.theme));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 pb-20 md:pb-0">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        dueSrsCount={stats.dueSrsCount}
        theme={progress.theme}
        onToggleTheme={handleToggleTheme}
        onResumeLesson={() => handleSelectLesson(activeLesson.id)}
      />

      <div className="flex-1">
        {activeView === 'overview' && (
          <CourseOverview
            progress={progress}
            stats={stats}
            onSelectLesson={handleSelectLesson}
            onOpenDiagnostic={() => setDiagnosticOpen(true)}
            onOpenSRS={() => setActiveView('srs')}
            onOpenLab={() => handleOpenLab('dynamics')}
            onOpenGlossary={handleOpenGlossary}
          />
        )}

        {activeView === 'lesson' && (
          <LessonStudio
            lesson={activeLesson}
            progress={progress}
            onSelectLesson={handleSelectLesson}
            onToggleBookmark={handleToggleBookmark}
            onToggleExerciseDone={handleToggleExerciseDone}
            onSelectQuizOption={handleSelectQuizOption}
            onSubmitMasteryCheck={handleSubmitMasteryCheck}
            onCompleteProof={handleCompleteProof}
            onUpdateNote={handleUpdateNote}
            onOpenLab={handleOpenLab}
            onOpenSRS={() => setActiveView('srs')}
            onOpenGlossary={handleOpenGlossary}
          />
        )}

        {activeView === 'glossary' && (
          <SymbolsAtlasView onGoToLesson={handleSelectLesson} />
        )}

        {activeView === 'lab' && (
          <MathLab key={labTab} initialTab={labTab} onOpenGlossary={handleOpenGlossary} />
        )}

        {activeView === 'srs' && (
          <SRSReviewView
            progress={progress}
            onRateSRSCard={handleRateSRSCard}
            onAddLessonToSRS={handleAddLessonToSRS}
            onOpenLesson={handleSelectLesson}
          />
        )}

        {activeView === 'progress' && (
          <ProgressDashboard
            progress={progress}
            stats={stats}
            onSelectLesson={handleSelectLesson}
            onToggleTheme={handleToggleTheme}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>

      <MobileBottomNav
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        dueSrsCount={stats.dueSrsCount}
      />

      <DiagnosticModal
        isOpen={diagnosticOpen}
        initialAnswers={progress.diagnosticAnswers}
        onClose={() => setDiagnosticOpen(false)}
        onCompleteDiagnostic={handleCompleteDiagnostic}
      />
    </div>
  );
}
