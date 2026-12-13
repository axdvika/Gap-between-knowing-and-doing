import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  NotebookPen,
  Play,
  Repeat,
  SkipForward,
  Smartphone,
  Square,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Practice } from '../types';
import { CalmingBreathGuide, SampleTag } from './ui';

type ExerciseStatus = 'idle' | 'active' | 'finished' | 'stopped';

const CHECK_IN_OPTIONS = [
  'Felt calmer',
  'Clearer next step',
  'Still distracted',
  'Just checking in',
];

const WHEN_OPTIONS = ['Just now', 'Earlier today', 'Yesterday'];

const PHONE_INTENTION_OPTIONS = [
  'Reply to one specific message',
  'Take a planned 5-minute break',
  'Look up one study detail',
  'Put phone down and return to work',
];

export function PracticeGuidedCard({
  practice,
  compact = false,
  contextNote,
  onNavigateToProgress,
}: {
  practice: Practice;
  compact?: boolean;
  contextNote?: string;
  onNavigateToProgress?: () => void;
}) {
  const { logs, addPracticeLog, navigate } = useApp();
  const practiceLogs = logs.filter((l) => l.practice_id === practice.id);

  const [status, setStatus] = useState<ExerciseStatus>('idle');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedIntention, setSelectedIntention] = useState<string>('');
  const [promptResponse, setPromptResponse] = useState('');

  const [whenLabel, setWhenLabel] = useState<string>('Just now');
  const [checkIn, setCheckIn] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [justLoggedCount, setJustLoggedCount] = useState<number>(0);

  const mode =
    practice.exercise_mode ??
    (practice.has_breath_timer ? 'breath' : 'steps');

  const activePrompt =
    practice.follow_up_prompts?.[0] ??
    'Optional: what is one small next step that feels manageable right now?';

  function handleStart() {
    setStepIndex(0);
    setStatus('active');
  }

  function handleStopOrSkip(reason: 'stopped' | 'skipped') {
    setStatus(reason === 'stopped' ? 'stopped' : 'stopped');
  }

  function handleFinish() {
    setStatus('finished');
  }

  function handleLogSubmit() {
    const fallbackNote =
      note.trim() ||
      (selectedIntention
        ? `Intention: ${selectedIntention}`
        : promptResponse.trim()
          ? promptResponse.trim()
          : contextNote || 'Completed a brief self-discovery practice.');

    addPracticeLog(practice.id, {
      note: fallbackNote,
      whenLabel,
      checkIn: checkIn || undefined,
    });
    setNote('');
    setCheckIn('');
    setJustLoggedCount((c) => c + 1);
  }

  return (
    <div
      className={
        compact
          ? 'space-y-4'
          : 'card p-5 sm:p-7 space-y-4'
      }
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700 mt-0.5">
            {mode === 'phone-intention' ? (
              <Smartphone size={18} />
            ) : mode === 'journalling' ? (
              <NotebookPen size={18} />
            ) : (
              <Repeat size={18} />
            )}
          </span>
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-semibold text-ink-900">
              {practice.name}
            </h2>
            <p className="mt-1 text-sm text-ink-600 leading-relaxed">
              {practice.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="tag bg-sage-50 text-sage-700 border border-sage-200 tabular-nums">
            {practiceLogs.length} {practiceLogs.length === 1 ? 'log' : 'logs'}
          </span>
          {practice.is_sample && <SampleTag />}
        </div>
      </div>

      {/* Purpose & When to use */}
      {(practice.purpose || practice.when_to_use) && (
        <div className="grid sm:grid-cols-2 gap-3">
          {practice.purpose && (
            <div className="rounded-xl bg-sage-50/70 border border-sage-100 p-3.5 text-sm text-ink-700">
              <p className="text-xs font-semibold uppercase tracking-wider text-sage-700 mb-1">
                Purpose
              </p>
              <p className="leading-relaxed">{practice.purpose}</p>
            </div>
          )}
          {practice.when_to_use && (
            <div className="rounded-xl bg-sand-50 border border-sand-100 p-3.5 text-sm text-ink-700">
              <p className="text-xs font-semibold uppercase tracking-wider text-sand-700 mb-1">
                When to use it
              </p>
              <p className="leading-relaxed">{practice.when_to_use}</p>
            </div>
          )}
        </div>
      )}

      {/* Short, mobile-friendly steps */}
      {practice.steps.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500 mb-2">
            Simple steps
          </p>
          <ol className="space-y-1.5 text-sm text-ink-800 list-decimal pl-5">
            {practice.steps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Guided Start / Finish / Skip or Stop runner */}
      <div className="rounded-2xl border border-ink-100 bg-ink-50/50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-600">
            Try this self-discovery activity
          </p>
          <span className="text-xs text-ink-500">
            Not therapy or medical advice · stop anytime
          </span>
        </div>

        {status === 'idle' && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={handleStart}
              className="btn-primary w-full sm:w-auto"
            >
              <Play size={15} />
              Start practice
            </button>
            <button
              type="button"
              onClick={() => handleStopOrSkip('skipped')}
              className="btn-ghost w-full sm:w-auto"
            >
              <SkipForward size={15} />
              Skip for now
            </button>
          </div>
        )}

        {status === 'active' && (
          <div className="space-y-4 pt-1">
            {mode === 'breath' && <CalmingBreathGuide compact autoStart />}

            {mode === 'phone-intention' && (
              <div className="rounded-xl bg-white border border-ink-100 p-4 space-y-3">
                <p className="text-sm font-medium text-ink-900">
                  Before unlocking: what are you choosing to use your phone for right now?
                </p>
                <div className="flex flex-wrap gap-2">
                  {PHONE_INTENTION_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedIntention(option)}
                      className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium border text-left transition-colors ${
                        selectedIntention === option
                          ? 'bg-lavender-600 text-white border-lavender-600'
                          : 'bg-white text-ink-700 border-ink-200 hover:border-lavender-300'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {selectedIntention && (
                  <p className="text-xs text-sage-700 font-medium">
                    Intention set: “{selectedIntention}” — pause when done.
                  </p>
                )}
              </div>
            )}

            {mode === 'journalling' && (
              <div className="rounded-xl bg-white border border-ink-100 p-4 space-y-2.5">
                <label
                  htmlFor={`guided-journal-${practice.id}`}
                  className="text-sm font-medium text-ink-900 block"
                >
                  {activePrompt}
                </label>
                <input
                  id={`guided-journal-${practice.id}`}
                  className="input"
                  placeholder="Optional one-line note (keep it non-sensitive)…"
                  value={promptResponse}
                  onChange={(e) => setPromptResponse(e.target.value)}
                />
              </div>
            )}

            {mode === 'steps' && practice.steps.length > 0 && (
              <div className="rounded-xl bg-white border border-ink-100 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-500">
                  <span className="font-semibold text-lavender-700">
                    Step {stepIndex + 1} of {practice.steps.length}
                  </span>
                  <span className="tabular-nums">
                    {Math.round(((stepIndex + 1) / practice.steps.length) * 100)}%
                  </span>
                </div>
                <p className="text-sm sm:text-base text-ink-900 leading-relaxed font-medium">
                  {practice.steps[stepIndex]}
                </p>
                {stepIndex + 1 < practice.steps.length && (
                  <button
                    type="button"
                    onClick={() => setStepIndex((i) => i + 1)}
                    className="btn-secondary text-xs"
                  >
                    Next step
                    <ArrowRight size={14} />
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={handleFinish}
                className="btn-primary w-full sm:w-auto"
              >
                <CheckCircle2 size={15} />
                Finish practice
              </button>
              <button
                type="button"
                onClick={() => handleStopOrSkip('stopped')}
                className="btn-secondary w-full sm:w-auto"
              >
                <Square size={14} />
                Stop or skip
              </button>
            </div>
          </div>
        )}

        {status === 'stopped' && (
          <div className="rounded-xl bg-white border border-ink-100 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-ink-600">
              Paused or skipped — that is always okay. You can restart anytime or move on.
            </p>
            <button
              type="button"
              onClick={handleStart}
              className="btn-secondary text-xs shrink-0"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'finished' && (
          <div className="rounded-xl bg-sage-50 border border-sage-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-sage-800 font-medium">
              <CheckCircle2 size={17} className="shrink-0" />
              <span>Practice complete — log it below if you want to keep track.</span>
            </div>
            <button
              type="button"
              onClick={handleStart}
              className="btn-ghost text-xs !text-sage-800 shrink-0"
            >
              Repeat exercise
            </button>
          </div>
        )}
      </div>

      {/* Repeatable Practice Logging */}
      <div className="pt-3 border-t border-ink-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-600">
            Log that you practised
          </p>
          <span className="text-xs text-ink-500">
            Each log adds a new entry · check-in optional
          </span>
        </div>

        {/* When selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-ink-500 mr-1">When:</span>
          {WHEN_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setWhenLabel(option)}
              className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                whenLabel === option
                  ? 'bg-lavender-600 text-white border-lavender-600'
                  : 'bg-white text-ink-600 border-ink-200 hover:border-lavender-300'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Optional non-sensitive check-in */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-ink-500 mr-1">Check-in (optional):</span>
          {CHECK_IN_OPTIONS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setCheckIn((prev) => (prev === tag ? '' : tag))}
              className={`min-h-[36px] rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                checkIn === tag
                  ? 'bg-sage-600 text-white border-sage-600'
                  : 'bg-white text-ink-600 border-ink-200 hover:border-sage-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Optional short non-sensitive note + Log button */}
        <div className="space-y-1.5">
          <label
            htmlFor={`practice-note-${practice.id}`}
            className="label text-xs"
          >
            {practice.completion_log_prompt ||
              'Optional non-sensitive note (no private details needed):'}
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id={`practice-note-${practice.id}`}
              className="input flex-1"
              placeholder="Optional brief note (e.g. tried before reading)…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <button
              type="button"
              onClick={handleLogSubmit}
              className="btn-primary shrink-0"
            >
              {practiceLogs.length > 0 ? 'Log another practice' : 'Log practice'}
            </button>
          </div>
        </div>

        {justLoggedCount > 0 && (
          <div className="rounded-xl bg-sage-50 border border-sage-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-sage-800">
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 size={15} className="shrink-0" />
              Saved to your progress ({practiceLogs.length}{' '}
              {practiceLogs.length === 1 ? 'entry' : 'entries'} for {practice.name}).
            </span>
            <button
              type="button"
              onClick={() =>
                onNavigateToProgress
                  ? onNavigateToProgress()
                  : navigate('progress')
              }
              className="font-semibold text-lavender-700 underline underline-offset-2"
            >
              View in Progress
            </button>
          </div>
        )}
      </div>

      {/* Recent entries for this practice */}
      {practiceLogs.length > 0 && (
        <div className="pt-2 space-y-1.5">
          <p className="text-xs font-medium text-ink-500">
            Logged attempts ({practiceLogs.length})
          </p>
          {practiceLogs.slice(0, compact ? 2 : 5).map((entry) => {
            const dt = new Date(entry.created_at);
            return (
              <div
                key={entry.id}
                className="rounded-lg bg-ink-50 px-3 py-2 text-xs text-ink-700 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="min-w-0 flex-1">
                  <span className="font-medium text-ink-800">
                    {entry.when_label || 'Logged'}
                  </span>
                  {entry.check_in && (
                    <span className="text-sage-700"> · {entry.check_in}</span>
                  )}
                  {entry.note && (
                    <span className="text-ink-600"> — {entry.note}</span>
                  )}
                </div>
                <span className="text-ink-400 shrink-0 tabular-nums">
                  {dt.toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                  })}{' '}
                  ·{' '}
                  {dt.toLocaleTimeString(undefined, {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
