export type AppView = 'overview' | 'lesson' | 'lab' | 'srs' | 'progress';

export type MathLabTab = 'foundations' | 'calculus' | 'linear' | 'probability' | 'dynamics';

export type ThemeMode = 'light' | 'dark';

export type TopicTier = 'ضروری (Core)' | 'پیشرفته (Advanced)' | 'تخصصی (Specialized)';

export interface TextbookReference {
  title: string;
  author: string;
  chapters: string;
  role: 'منبع اصلی' | 'منبع تکمیلی';
}

export interface RoadmapTopic {
  id: string;
  titleFa: string;
  titleEn: string;
  tier: TopicTier;
  summary: string;
  lessonId?: string;
}

export interface MathStage {
  id: string;
  order: number;
  titleFa: string;
  titleEn: string;
  tier: TopicTier;
  timelineWeeks: string;
  dailyPaceMinutes: number;
  prerequisiteStageIds: string[];
  overview: string;
  resources: TextbookReference[];
  topics: RoadmapTopic[];
}

export interface WorkedExample {
  level: 'ساده' | 'متوسط' | 'چالشی دانشگاهی';
  problem: string;
  solutionSteps: string[];
  finalAnswer: string;
}

export interface ExerciseItem {
  id: string;
  category: 'مفهومی (Conceptual)' | 'محاسباتی (Computational)' | 'اثباتی (Proof)';
  prompt: string;
  hint: string;
  solution: string;
}

export interface MasteryQuestion {
  id: string;
  conceptTag: string;
  prerequisiteHint: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MathLesson {
  id: string;
  stageId: string;
  order: number;
  titleFa: string;
  titleEn: string;
  durationMinutes: number;
  tier: TopicTier;
  recommendedLab?: MathLabTab;
  // 10-Part Teaching Method
  conceptualFoundation: {
    intuition: string;
    misconceptions: string[];
  };
  prerequisites: {
    requiredConcepts: string[];
    readinessCheck: string;
  };
  formalDefinition: {
    statement: string;
    notationTable: { symbol: string; meaning: string }[];
  };
  mathematicalDerivation: {
    title: string;
    steps: string[];
  };
  proof: {
    theoremTitle: string;
    theoremStatement: string;
    proofSteps: string[];
    method: string;
  };
  workedExamples: WorkedExample[];
  problemSolving: {
    strategies: string[];
    challengeProblem: string;
    challengeApproach: string;
  };
  connections: {
    targetBranch: string;
    explanation: string;
  }[];
  exercises: ExerciseItem[];
  retrievalPractice: {
    prompts: string[];
    srsPrompt: string;
    srsAnswer: string;
  };
  // Mastery Quiz (>= 80% threshold)
  masteryQuiz: MasteryQuestion[];
  acquiredSkills: string[];
}

export interface DiagnosticQuestion {
  id: string;
  domain: string;
  targetStageOrder: number;
  recommendedLessonId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  diagnosticNote: string;
}

export interface SRSCardState {
  lessonId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewIso: string;
  lastReviewedIso: string;
}

export interface DailyLearningLogEntry {
  lessonId: string;
  dateIso: string;
  masteryScorePercent: number;
  acquiredSkills: string[];
  weakAreas: string[];
  nextTopicId: string | null;
}

export interface MathProgressState {
  schemaVersion: number;
  activeLessonId: string;
  completedLessonIds: string[];
  completedProofIds: string[];
  bookmarkedLessonIds: string[];
  completedExerciseIds: Record<string, string[]>;
  quizAnswers: Record<string, number>;
  diagnosticAnswers: Record<string, number>;
  diagnosticCompleted: boolean;
  lessonNotes: Record<string, string>;
  srsCards: Record<string, SRSCardState>;
  dailyLogs: DailyLearningLogEntry[];
  theme: ThemeMode;
  lastUpdatedAt: string;
}

export interface MathCourseStats {
  totalLessons: number;
  masteredLessons: number;
  completedLessons: number;
  completionPercent: number;
  totalMinutes: number;
  completedMinutes: number;
  answeredMasteryQuestions: number;
  correctMasteryQuestions: number;
  masteryAccuracyPercent: number;
  dueSrsCount: number;
  xp: number;
  rankTitle: string;
}
