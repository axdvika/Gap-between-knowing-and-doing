export type PathwayStageKey = 'Learn' | 'Experience' | 'Reflect' | 'Apply' | 'Grow';

export type ActivityType = 'story' | 'simulation' | 'game' | 'quiz';

export type PageRoute =
  | 'dashboard'
  | 'pathway'
  | 'library'
  | 'activity'
  | 'reflections'
  | 'practices'
  | 'progress'
  | 'admin';

export interface RouteState {
  page: PageRoute;
  id?: string;
}

export type PracticeExerciseMode = 'breath' | 'journalling' | 'phone-intention' | 'steps';

export interface Practice {
  id: string;
  name: string;
  purpose?: string;
  description: string;
  steps: string[];
  when_to_use: string;
  completion_log_prompt: string;
  follow_up_prompts?: string[];
  exercise_mode?: PracticeExerciseMode;
  has_breath_timer?: boolean;
  is_sample?: boolean;
  created_at: string;
  updated_at: string;
}

export interface StoryOption {
  label: string;
  outcome: string;
  outcomeKey?: string;
  practiceId?: string;
  reflectionQuestions?: string[];
  nextSceneIndex?: number;
}

export interface StoryScene {
  scene: string;
  text: string;
  options: StoryOption[];
}

export interface SimulationEnvironment {
  setting: string;
  distractions: string[];
  deep_work_potential: string;
}

export interface QuizOption {
  label: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface GameDay {
  day: number;
  title: string;
  points: number;
  description?: string;
}

export interface Activity {
  id: string;
  title: string;
  journey_topic?: string;
  stage: PathwayStageKey;
  type: ActivityType;
  description: string;
  instructions: string;
  choices: any[];
  reflection_questions: string[];
  outcome_tags: string[];
  practice_id: string | null;
  published: boolean;
  is_sample?: boolean;
  created_at: string;
  updated_at: string;
}

export interface OutcomeMapping {
  outcomeKey: string;
  outcomeLabel: string;
  activityContext: string;
  practiceId: string;
  reason: string;
}

export interface StoryPathEntry {
  scene: string;
  choice: string;
  outcome: string;
  outcomeKey?: string;
  reflectionNotes: string[];
  suggestedPracticeId?: string;
  suggestedPracticeName?: string;
}

export interface ActivitySummary {
  kind: ActivityType;
  path?: StoryPathEntry[];
  recommendedPracticeId?: string;
  setting?: string;
  log?: Array<{
    distraction: string;
    response: string;
    impact: string;
    outcomeKey: string;
  }>;
  score?: number;
  total?: number;
  ratings?: Record<number, 'done' | 'partial' | 'notyet'>;
}

export interface ActivityCompletion {
  id: string;
  activity_id: string;
  completed_at: string;
  summary: ActivitySummary;
}

export interface JournalEntry {
  id: string;
  activity_id: string | null;
  prompt: string;
  body: string;
  choice_context?: string;
  created_at: string;
}

export interface PracticeLog {
  id: string;
  practice_id: string;
  practice_name?: string;
  when_label?: string;
  check_in?: string;
  note: string;
  created_at: string;
}

export interface AppState {
  nickname: string;
  onboarded: boolean;
  activities: Activity[];
  practices: Practice[];
  outcomeMappings: Record<string, OutcomeMapping>;
  completions: ActivityCompletion[];
  journal: JournalEntry[];
  logs: PracticeLog[];
}
