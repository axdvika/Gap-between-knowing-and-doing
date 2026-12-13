import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_OUTCOME_MAPPINGS } from '../data/outcomePracticeMap';
import { INITIAL_ACTIVITIES, INITIAL_PRACTICES } from '../data/sampleData';
import type {
  Activity,
  ActivityCompletion,
  ActivitySummary,
  AppState,
  JournalEntry,
  OutcomeMapping,
  PageRoute,
  Practice,
  PracticeLog,
  RouteState,
} from '../types';

const STORAGE_KEY = 'inspireminds_student_platform_v2';

const VALID_PAGES: PageRoute[] = [
  'dashboard',
  'pathway',
  'library',
  'activity',
  'reflections',
  'practices',
  'progress',
  'admin',
];

function createDefaultState(): AppState {
  return {
    nickname: '',
    onboarded: false,
    activities: INITIAL_ACTIVITIES,
    practices: INITIAL_PRACTICES,
    outcomeMappings: INITIAL_OUTCOME_MAPPINGS,
    completions: [],
    journal: [],
    logs: [],
  };
}

function mergeSampleActivities(saved: Activity[]): Activity[] {
  const existingIds = new Set(saved.map((a) => a.id));
  const missing = INITIAL_ACTIVITIES.filter((a) => !existingIds.has(a.id));
  const updated = saved.map((item) => {
    const fresh = INITIAL_ACTIVITIES.find((s) => s.id === item.id);
    if (fresh && item.is_sample && !item.journey_topic && fresh.journey_topic) {
      return { ...item, journey_topic: fresh.journey_topic };
    }
    return item;
  });
  return [...updated, ...missing];
}

function mergeSamplePractices(saved: Practice[]): Practice[] {
  const existingIds = new Set(saved.map((p) => p.id));
  const missing = INITIAL_PRACTICES.filter((p) => !existingIds.has(p.id));
  const updated = saved.map((item) => {
    const fresh = INITIAL_PRACTICES.find((s) => s.id === item.id);
    if (fresh && item.is_sample && !item.purpose) {
      return {
        ...item,
        purpose: fresh.purpose,
        exercise_mode: item.exercise_mode ?? fresh.exercise_mode,
        follow_up_prompts: item.follow_up_prompts ?? fresh.follow_up_prompts,
      };
    }
    return item;
  });
  return [...updated, ...missing];
}

function readState(): AppState {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      nickname: typeof parsed.nickname === 'string' ? parsed.nickname : '',
      onboarded: !!parsed.onboarded,
      activities:
        Array.isArray(parsed.activities) && parsed.activities.length > 0
          ? mergeSampleActivities(parsed.activities)
          : fallback.activities,
      practices:
        Array.isArray(parsed.practices) && parsed.practices.length > 0
          ? mergeSamplePractices(parsed.practices)
          : fallback.practices,
      outcomeMappings:
        parsed.outcomeMappings && Object.keys(parsed.outcomeMappings).length > 0
          ? { ...INITIAL_OUTCOME_MAPPINGS, ...parsed.outcomeMappings }
          : fallback.outcomeMappings,
      completions: Array.isArray(parsed.completions) ? parsed.completions : [],
      journal: Array.isArray(parsed.journal) ? parsed.journal : [],
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
    };
  } catch {
    return fallback;
  }
}

function parseHashRoute(): RouteState {
  const cleaned = window.location.hash.replace(/^#\/?/, '');
  if (!cleaned) return { page: 'dashboard' };
  const [pagePart, id] = cleaned.split('/');
  const page = VALID_PAGES.includes(pagePart as PageRoute)
    ? (pagePart as PageRoute)
    : 'dashboard';
  return { page, id };
}

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export interface PracticeLogInput {
  note?: string;
  whenLabel?: string;
  checkIn?: string;
}

interface AppContextValue extends AppState {
  route: RouteState;
  navigate: (page: PageRoute, id?: string) => void;
  startJourney: (nickname: string) => void;
  updateNickname: (nickname: string) => void;
  recordCompletion: (activityId: string, summary: ActivitySummary) => ActivityCompletion;
  addJournalEntry: (entry: {
    activity_id: string | null;
    prompt: string;
    body: string;
    choice_context?: string;
  }) => JournalEntry;
  deleteJournalEntry: (id: string) => void;
  addPracticeLog: (practiceId: string, input?: string | PracticeLogInput) => PracticeLog;
  saveActivity: (activity: Activity) => void;
  deleteActivity: (id: string) => void;
  savePractice: (practice: Practice) => void;
  deletePractice: (id: string) => void;
  updateOutcomeMapping: (mapping: OutcomeMapping) => void;
  resetSampleData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => readState());
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted preview contexts
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute, id?: string) => {
    const nextHash = id ? `#/${page}/${id}` : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ page, id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startJourney = useCallback((nickname: string) => {
    setState((prev) => ({
      ...prev,
      nickname: nickname.trim(),
      onboarded: true,
    }));
  }, []);

  const updateNickname = useCallback((nickname: string) => {
    setState((prev) => ({
      ...prev,
      nickname: nickname.trim(),
    }));
  }, []);

  const recordCompletion = useCallback(
    (activityId: string, summary: ActivitySummary): ActivityCompletion => {
      const completion: ActivityCompletion = {
        id: generateId('comp'),
        activity_id: activityId,
        completed_at: new Date().toISOString(),
        summary,
      };
      setState((prev) => ({
        ...prev,
        completions: [completion, ...prev.completions],
      }));
      return completion;
    },
    []
  );

  const addJournalEntry = useCallback(
    (entry: {
      activity_id: string | null;
      prompt: string;
      body: string;
      choice_context?: string;
    }): JournalEntry => {
      const created: JournalEntry = {
        id: generateId('j'),
        activity_id: entry.activity_id,
        prompt: entry.prompt,
        body: entry.body,
        choice_context: entry.choice_context,
        created_at: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        journal: [created, ...prev.journal],
      }));
      return created;
    },
    []
  );

  const deleteJournalEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journal: prev.journal.filter((item) => item.id !== id),
    }));
  }, []);

  const addPracticeLog = useCallback(
    (practiceId: string, input?: string | PracticeLogInput): PracticeLog => {
      const normalized: PracticeLogInput =
        typeof input === 'string' ? { note: input } : (input ?? {});
      const matchedPractice = state.practices.find((p) => p.id === practiceId);
      const entry: PracticeLog = {
        id: generateId('pl'),
        practice_id: practiceId,
        practice_name: matchedPractice?.name,
        when_label: normalized.whenLabel || 'Just now',
        check_in: normalized.checkIn || undefined,
        note: (normalized.note ?? '').trim(),
        created_at: new Date().toISOString(),
      };
      setState((prev) => {
        const latestPractice = prev.practices.find((p) => p.id === practiceId);
        const enriched: PracticeLog = {
          ...entry,
          practice_name: entry.practice_name || latestPractice?.name || 'Practice',
        };
        return {
          ...prev,
          logs: [enriched, ...prev.logs],
        };
      });
      return entry;
    },
    [state.practices]
  );

  const saveActivity = useCallback((activity: Activity) => {
    setState((prev) => {
      const exists = prev.activities.some((a) => a.id === activity.id);
      const activities = exists
        ? prev.activities.map((a) => (a.id === activity.id ? activity : a))
        : [activity, ...prev.activities];
      return { ...prev, activities };
    });
  }, []);

  const deleteActivity = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.filter((a) => a.id !== id),
    }));
  }, []);

  const savePractice = useCallback((practice: Practice) => {
    setState((prev) => {
      const exists = prev.practices.some((p) => p.id === practice.id);
      const practices = exists
        ? prev.practices.map((p) => (p.id === practice.id ? practice : p))
        : [practice, ...prev.practices];
      return { ...prev, practices };
    });
  }, []);

  const deletePractice = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      practices: prev.practices.filter((p) => p.id !== id),
    }));
  }, []);

  const updateOutcomeMapping = useCallback((mapping: OutcomeMapping) => {
    setState((prev) => ({
      ...prev,
      outcomeMappings: {
        ...prev.outcomeMappings,
        [mapping.outcomeKey]: mapping,
      },
    }));
  }, []);

  const resetSampleData = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activities: INITIAL_ACTIVITIES,
      practices: INITIAL_PRACTICES,
      outcomeMappings: INITIAL_OUTCOME_MAPPINGS,
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        route,
        navigate,
        startJourney,
        updateNickname,
        recordCompletion,
        addJournalEntry,
        deleteJournalEntry,
        addPracticeLog,
        saveActivity,
        deleteActivity,
        savePractice,
        deletePractice,
        updateOutcomeMapping,
        resetSampleData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
