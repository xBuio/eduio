
export enum Section {
  DASHBOARD = 'dashboard',
  NOTEBOOK = 'notebook',
  CURRICULUM = 'curriculum',
  YOUTUBE = 'youtube',
  ASSESSMENT = 'assessment',
  AI_TUTOR = 'ai_tutor'
}

export enum AssessmentType {
  WRITING = 'writing',
  LANGUAGE = 'language',
  VOCABULARY = 'vocabulary',
  READING = 'reading'
}

export interface VocabularyItem {
  word: string;
  definition: string;
  example: string;
  week: number;
  source: string; // e.g., "Reading Handout 8"
}

export interface Note {
  id: string;
  title: string;
  content: string;
  date: string;
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'fill_blank' | 'rewrite';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface SyllabusWeek {
  weekNum: number;
  dates: string;
  focusTopics: string[];
  grammar: string[];
  homework: string[];
  assessments?: string[];
}
