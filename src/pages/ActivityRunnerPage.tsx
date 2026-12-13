import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Repeat,
} from 'lucide-react';
import { GameActivity } from '../components/activities/GameActivity';
import { QuizActivity } from '../components/activities/QuizActivity';
import { SimulationActivity } from '../components/activities/SimulationActivity';
import { StoryActivity } from '../components/activities/StoryActivity';
import { PracticeGuidedCard } from '../components/PracticeGuidedCard';
import {
  ACTIVITY_ICONS,
  ActivityTypeTag,
  EmptyState,
  SampleTag,
} from '../components/ui';
import { useApp } from '../context/AppContext';
import type { ActivitySummary } from '../types';

export function ActivityRunnerPage({ activityId }: { activityId?: string }) {
  const {
    activities,
    practices,
    recordCompletion,
    addJournalEntry,
    navigate,
  } = useApp();

  const activity = activities.find((a) => a.id === activityId);
  const [phase, setPhase] = useState<'run' | 'reflect' | 'done'>('run');
  const [summary, setSummary] = useState<ActivitySummary | null>(null);
  const [reflectionAnswers, setReflectionAnswers] = useState<string[]>([]);

  if (!activity) {
    return (
      <EmptyState
        icon={<Compass size={22} />}
        title="Activity not found"
        hint="This activity may have been removed or unpublished."
        action={
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('library')}
          >
            Back to Activity Library
          </button>
        }
      />
    );
  }

  const TypeIcon = ACTIVITY_ICONS[activity.type];
  const closingPrompts =
    activity.reflection_questions.length > 0
      ? activity.reflection_questions
      : ['What is one thing you are taking away from this?'];

  const matchedPractice =
    practices.find(
      (p) => p.id === (summary?.recommendedPracticeId ?? activity.practice_id)
    ) ?? null;

  function handleActivityComplete(result: ActivitySummary) {
    recordCompletion(activity!.id, result);
    setSummary(result);
    setReflectionAnswers(closingPrompts.map(() => ''));
    setPhase('reflect');
  }

  function handleFinishReflections(skipSaving = false) {
    if (!skipSaving) {
      closingPrompts.forEach((prompt, idx) => {
        const body = (reflectionAnswers[idx] ?? '').trim();
        if (body) {
          addJournalEntry({
            activity_id: activity!.id,
            prompt,
            body,
          });
        }
      });
    }
    setPhase('done');
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <button
          type="button"
          onClick={() => navigate('library')}
          className="btn-ghost !pl-0 mb-2"
        >
          <ArrowLeft size={15} />
          Back to library
        </button>

        <div className="card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600">
                <TypeIcon size={18} />
              </span>
              <ActivityTypeTag type={activity.type} />
              <span className="text-xs text-ink-500">
                Stage: <strong className="text-ink-700">{activity.stage}</strong>
              </span>
              {activity.journey_topic && (
                <span className="text-xs text-ink-500">
                  · {activity.journey_topic}
                </span>
              )}
            </div>
            {activity.is_sample && <SampleTag />}
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-ink-900">
            {activity.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-ink-600 leading-relaxed">
            {activity.description}
          </p>

          {activity.instructions && phase === 'run' && (
            <div className="mt-4 rounded-xl bg-sand-50 border border-sand-100 p-4 text-xs sm:text-sm text-ink-700 leading-relaxed">
              <span className="font-semibold text-sand-700">How it works: </span>
              {activity.instructions}
            </div>
          )}
        </div>
      </div>

      {phase === 'run' && (
        <>
          {activity.type === 'story' && (
            <StoryActivity activity={activity} onFinish={handleActivityComplete} />
          )}
          {activity.type === 'simulation' && (
            <SimulationActivity
              activity={activity}
              onFinish={handleActivityComplete}
            />
          )}
          {activity.type === 'game' && (
            <GameActivity activity={activity} onFinish={handleActivityComplete} />
          )}
          {activity.type === 'quiz' && (
            <QuizActivity activity={activity} onFinish={handleActivityComplete} />
          )}
        </>
      )}

      {phase === 'reflect' && (
        <div className="space-y-5">
          {summary?.kind === 'story' && summary.path && summary.path.length > 0 && (
            <div className="card p-5 sm:p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
                Your choices carried through this simulated journey
              </p>
              <div className="space-y-2.5">
                {summary.path.map((entry, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-ink-100 bg-ink-50/50 p-3.5 text-sm"
                  >
                    <p className="text-xs font-medium text-ink-500">
                      {entry.scene}
                    </p>
                    <p className="font-medium text-ink-900 mt-0.5">
                      Chose: “{entry.choice}”
                    </p>
                    {entry.suggestedPracticeName && (
                      <p className="text-xs text-sage-700 mt-1">
                        Suggested practice: {entry.suggestedPracticeName}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {summary?.kind === 'quiz' && (
            <div className="card p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
                Quiz complete
              </p>
              <p className="mt-1 text-lg font-semibold text-ink-900 tabular-nums">
                You answered {summary.score} of {summary.total} as research suggests.
              </p>
            </div>
          )}

          {summary?.kind === 'game' && (
            <div className="card p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
                Challenge logged
              </p>
              <p className="mt-1 text-lg font-semibold text-ink-900 tabular-nums">
                Self-reported score: {summary.score} pts
              </p>
            </div>
          )}

          {summary?.kind === 'simulation' && (
            <div className="card p-5 sm:p-6 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
                Simulation summary · {summary.setting}
              </p>
              <ul className="space-y-2 text-sm text-ink-700">
                {summary.log?.map((entry, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-ink-100 p-3 bg-ink-50/40"
                  >
                    <p className="font-medium text-ink-900">{entry.response}</p>
                    <p className="text-xs text-ink-500 mt-0.5">{entry.impact}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card p-5 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
                Reflect
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-ink-900">
                Make it personal (optional)
              </h2>
              <p className="mt-1.5 text-sm text-ink-500">
                Any non-sensitive notes go to your private device journal. Empty ones
                are skipped — no private explanations required.
              </p>
            </div>

            <div className="space-y-4">
              {closingPrompts.map((prompt, idx) => (
                <div key={idx}>
                  <label className="label" htmlFor={`final-rq-${idx}`}>
                    {prompt}
                  </label>
                  <textarea
                    id={`final-rq-${idx}`}
                    className="input min-h-[84px] resize-y"
                    placeholder="Optional short note…"
                    value={reflectionAnswers[idx] ?? ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setReflectionAnswers((prev) =>
                        prev.map((a, i) => (i === idx ? val : a))
                      );
                    }}
                  />
                </div>
              ))}
            </div>

            {matchedPractice && (
              <div className="rounded-xl bg-sage-50 border border-sage-100 p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                  Suggested next practice
                </p>
                <div className="rounded-xl bg-white border border-sage-100 p-4">
                  <PracticeGuidedCard
                    practice={matchedPractice}
                    compact
                    contextNote={`Matched after completing "${activity.title}"`}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleFinishReflections(false)}
                className="btn-primary w-full sm:w-auto"
              >
                Save reflections & finish
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleFinishReflections(true)}
                className="btn-secondary w-full sm:w-auto"
              >
                Skip closing reflection
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div className="card p-6 sm:p-8 text-center space-y-4">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
            <CheckCircle2 size={24} />
          </span>
          <h2 className="text-2xl font-semibold text-ink-900">Nice work</h2>
          <p className="text-sm text-ink-600 max-w-md mx-auto leading-relaxed">
            Your simulated journey attempt and any reflections or practice logs are
            saved on this device. You can try the matched practice again anytime or
            check your progress log.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => navigate('progress')}
              className="btn-primary w-full sm:w-auto"
            >
              <BarChart3 size={16} />
              View Progress
            </button>
            <button
              type="button"
              onClick={() => navigate('practices')}
              className="btn-secondary w-full sm:w-auto"
            >
              <Repeat size={16} />
              Go to My Practices
            </button>
            <button
              type="button"
              onClick={() => {
                setPhase('run');
                setSummary(null);
              }}
              className="btn-ghost w-full sm:w-auto"
            >
              Try another path
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
