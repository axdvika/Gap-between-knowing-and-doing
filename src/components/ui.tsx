import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpenText,
  FlaskConical,
  Gamepad2,
  ListChecks,
  Pause,
  Play,
  RotateCcw,
  Wind,
} from 'lucide-react';
import type { ActivityType, PathwayStageKey } from '../types';

export const PATHWAY_STAGES: Array<{
  key: PathwayStageKey;
  subtitle: string;
  description: string;
}> = [
  {
    key: 'Learn',
    subtitle: 'Understand the idea',
    description:
      'Short, science-backed explainers and quick quizzes about how student habits, focus, and stress actually work.',
  },
  {
    key: 'Experience',
    subtitle: 'Try an activity',
    description:
      'Interactive scenarios and environment simulations where you make real-feeling choices and see what unfolds.',
  },
  {
    key: 'Reflect',
    subtitle: 'Make it personal',
    description:
      'Moment-of-choice pauses and private journal prompts that help you notice what nudged your decision.',
  },
  {
    key: 'Apply',
    subtitle: 'Practise for real',
    description:
      'Everyday study practices and small challenges matched to what you chose — built to test in real college life.',
  },
  {
    key: 'Grow',
    subtitle: 'Keep it going',
    description:
      'Look back at your self-reported patterns over time without judgement, and adjust what helps you most.',
  },
];

export const ACTIVITY_ICONS: Record<ActivityType, typeof Gamepad2> = {
  game: Gamepad2,
  story: BookOpenText,
  simulation: FlaskConical,
  quiz: ListChecks,
};

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  game: 'Game',
  story: 'Discovery story',
  simulation: 'Simulation',
  quiz: 'Quiz',
};

export function ActivityTypeTag({ type }: { type: ActivityType }) {
  return (
    <span className="tag bg-lavender-50 text-lavender-700 border border-lavender-200 whitespace-nowrap">
      {ACTIVITY_LABELS[type]}
    </span>
  );
}

export function SampleTag({ label = 'Simulated example' }: { label?: string }) {
  return (
    <span className="tag bg-sand-50 text-sand-700 border border-sand-200 whitespace-nowrap">
      {label}
    </span>
  );
}

export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
      <div className="min-w-0">
        <h2 className="text-xl sm:text-2xl font-semibold text-ink-900">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({
  icon,
  value,
  label,
  accent,
}: {
  icon: ReactNode;
  value: string | number;
  label: string;
  accent: string;
}) {
  return (
    <div className="card p-3.5 sm:p-5 flex items-center gap-2.5 sm:gap-3.5 min-w-0">
      <span
        className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-lg sm:text-2xl font-semibold text-ink-900 tabular-nums leading-tight">
          {value}
        </p>
        <p className="text-xs text-ink-500 mt-0.5 leading-snug">{label}</p>
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  hint,
  action,
}: {
  icon: ReactNode;
  title: string;
  hint: string;
  action?: ReactNode;
}) {
  return (
    <div className="card p-8 sm:p-10 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-50 text-lavender-600">
        {icon}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-1.5 text-sm text-ink-500 max-w-md mx-auto">{hint}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

const BREATH_PHASES = [
  { label: 'Inhale gently', seconds: 4, hint: 'Breathe in through your nose' },
  { label: 'Hold softly', seconds: 4, hint: 'Keep your shoulders relaxed' },
  { label: 'Exhale slowly', seconds: 6, hint: 'Let the breath out smoothly' },
];

export function CalmingBreathGuide({
  compact = false,
  autoStart = false,
  onCompleteCycle,
}: {
  compact?: boolean;
  autoStart?: boolean;
  onCompleteCycle?: () => void;
}) {
  const [running, setRunning] = useState(autoStart);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PHASES[0].seconds);
  const [cyclesDone, setCyclesDone] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((curr) => {
          const next = (curr + 1) % BREATH_PHASES.length;
          if (next === 0) {
            setCyclesDone((c) => c + 1);
            onCompleteCycle?.();
          }
          setSecondsLeft(BREATH_PHASES[next].seconds);
          return next;
        });
        return prev;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, onCompleteCycle]);

  const currentPhase = BREATH_PHASES[phaseIndex];

  function handleReset() {
    setRunning(false);
    setPhaseIndex(0);
    setSecondsLeft(BREATH_PHASES[0].seconds);
    setCyclesDone(0);
  }

  return (
    <div
      className={`rounded-2xl border border-sage-200 bg-sage-50/70 ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sage-800 font-medium text-sm min-w-0">
          <Wind size={16} className="text-sage-600 shrink-0" />
          <span className="truncate">4-4-6 Calming-Breath Guide</span>
        </div>
        <span className="text-xs text-sage-700 tabular-nums shrink-0">
          {cyclesDone} {cyclesDone === 1 ? 'cycle' : 'cycles'} done
        </span>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
              running
                ? 'bg-sage-600 text-white border-sage-600'
                : 'bg-white text-sage-700 border-sage-200'
            }`}
          >
            <span className="text-xl font-semibold tabular-nums">{secondsLeft}s</span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-ink-900 text-base">
              {running ? currentPhase.label : 'Ready when you are'}
            </p>
            <p className="text-xs text-ink-600 mt-0.5">
              {running
                ? currentPhase.hint
                : '4s inhale · 4s hold · 6s exhale — an everyday focus reset'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            className="btn-secondary !border-sage-300 !text-sage-800 hover:!bg-white flex-1 sm:flex-initial"
          >
            {running ? <Pause size={15} /> : <Play size={15} />}
            {running ? 'Pause' : 'Start 4-4-6'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-ghost !px-3"
            aria-label="Reset breathing guide"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
