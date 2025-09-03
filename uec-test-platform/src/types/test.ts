// UEC Test Platform Types

export interface Question {
  id: string;
  subject: 'mathematics' | 'science';
  chapter: string;
  section: string;
  type: 'multiple-choice' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  year: number;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  explanation?: string;
  topic: string;
}

export interface Test {
  id: string;
  title: string;
  subject: 'mathematics' | 'science';
  year?: number;
  questions: Question[];
  timeLimit: number; // in minutes
  isVirtual: boolean; // true for AI-generated tests
  createdAt: Date;
}

export interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  answers: Record<string, string | string[]>;
  score: number;
  totalPoints: number;
  timeSpent: number; // in seconds
  completedAt: Date;
  feedback: TestFeedback;
}

export interface TestFeedback {
  overallScore: number;
  subjectPerformance: {
    [chapter: string]: {
      score: number;
      totalQuestions: number;
      correctAnswers: number;
      strength: 'weak' | 'average' | 'strong';
    };
  };
  recommendations: string[];
  weakAreas: string[];
  strongAreas: string[];
}

export interface UserProgress {
  userId: string;
  totalTests: number;
  averageScore: number;
  subjectStats: {
    mathematics: SubjectStats;
    science: SubjectStats;
  };
  progressOverTime: ProgressPoint[];
  weakTopics: string[];
  strongTopics: string[];
}

export interface SubjectStats {
  testsCompleted: number;
  averageScore: number;
  bestScore: number;
  worstScore: number;
  timeSpent: number;
  chapterPerformance: Record<string, number>;
}

export interface ProgressPoint {
  date: Date;
  score: number;
  subject: string;
  testType: 'historical' | 'virtual';
}

export interface TestSession {
  testId: string;
  currentQuestionIndex: number;
  answers: Record<string, string | string[]>;
  startTime: Date;
  timeRemaining: number;
  isCompleted: boolean;
}