import { useState } from 'react';
import { ArrowRight, FlaskConical, NotebookPen, Repeat } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { resolvePracticeForOutcome } from '../../data/outcomePracticeMap';
import type { Activity, ActivitySummary, SimulationEnvironment } from '../../types';

const SIMULATION_RESPONSES = [
  {
    label: 'Remove the distraction and keep working',
    impact: 'Focus held. Small effort now, steadier deep work later.',
    delta: 0,
    outcomeKey: 'distraction_removed',
    reflectionQuestion: 'What made removing the distraction feel doable right then?',
  },
  {
    label: 'Notice it, note it, and let it pass',
    impact: 'Attention wobbled briefly, then recovered. Strongest sustainable habit.',
    delta: -5,
    outcomeKey: 'distraction_noticed',
    reflectionQuestion: 'What helped you notice the urge without immediately acting on it?',
  },
  {
    label: 'Give in for a moment',
    impact: 'Focus dipped. It happens — the simulation shows the cost, not a verdict.',
    delta: -20,
    outcomeKey: 'distraction_gave_in',
    reflectionQuestion:
      'What made giving in feel appealing in that moment, and what could help next time?',
  },
];

export function SimulationActivity({
  activity,
  onFinish,
  saving = false,
}: {
  activity: Activity;
  onFinish: (summary: ActivitySummary) => void;
  saving?: boolean;
}) {
  const { outcomeMappings, practices, addJournalEntry } = useApp();
  const environments = activity.choices as SimulationEnvironment[];

  const [selectedEnv, setSelectedEnv] = useState<SimulationEnvironment | null>(null);
  const [eventIdx, setEventIdx] = useState(0);
  const [focusLevel, setFocusLevel] = useState(100);
  const [log, setLog] = useState<
    Array<{ distraction: string; response: string; impact: string; outcomeKey: string }>
  >([]);
  const [pendingFeedback, setPendingFeedback] = useState<{
    impact: string;
    reflectionQuestion: string;
    outcomeKey: string;
    responseLabel: string;
  } | null>(null);
  const [reflectionText, setReflectionText] = useState('');

  if (!selectedEnv) {
    return (
      <div className="card p-5 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lavender-600">
          <FlaskConical size={15} />
          <span>Choose your study environment</span>
        </div>
        <p className="text-sm sm:text-base text-ink-600">
          Each place faces you with different distractions. Tap one to start:
        </p>
        <div className="grid sm:grid-cols-3 gap-3">
          {environments.map((env) => (
            <button
              key={env.setting}
              type="button"
              onClick={() => {
                setSelectedEnv(env);
                setEventIdx(0);
                setFocusLevel(100);
                setLog([]);
              }}
              className="rounded-2xl border border-ink-200 bg-white p-4 text-left hover:border-lavender-400 hover:bg-lavender-50/40 transition-all flex flex-col justify-between min-h-[120px]"
            >
              <p className="font-semibold text-ink-900">{env.setting}</p>
              <p className="mt-2 text-xs text-ink-500 leading-relaxed">
                {env.deep_work_potential}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const totalEvents = selectedEnv.distractions.length;
  const currentDistraction = selectedEnv.distractions[eventIdx];
  const isComplete = eventIdx >= totalEvents && !pendingFeedback;

  function handleResponse(idx: number) {
    const chosen = SIMULATION_RESPONSES[idx];
    const nextFocus = Math.max(20, Math.min(100, focusLevel + chosen.delta));
    setFocusLevel(nextFocus);
    setLog((prev) => [
      ...prev,
      {
        distraction: currentDistraction,
        response: chosen.label,
        impact: chosen.impact,
        outcomeKey: chosen.outcomeKey,
      },
    ]);
    setReflectionText('');
    setPendingFeedback({
      impact: chosen.impact,
      reflectionQuestion: chosen.reflectionQuestion,
      outcomeKey: chosen.outcomeKey,
      responseLabel: chosen.label,
    });
  }

  function handleContinue() {
    if (pendingFeedback && reflectionText.trim()) {
      addJournalEntry({
        activity_id: activity.id,
        prompt: pendingFeedback.reflectionQuestion,
        body: reflectionText.trim(),
        choice_context: `${selectedEnv?.setting} · ${pendingFeedback.responseLabel}`,
      });
    }
    setPendingFeedback(null);
    setEventIdx((i) => i + 1);
  }

  const finalOutcomeKey =
    log.find((item) => item.outcomeKey === 'distraction_gave_in')?.outcomeKey ??
    log[log.length - 1]?.outcomeKey ??
    'distraction_noticed';

  const { practice: matchedPractice, mapping: matchedMapping } =
    resolvePracticeForOutcome(
      finalOutcomeKey,
      outcomeMappings,
      practices,
      null,
      activity.practice_id
    );

  return (
    <div className="card p-5 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
            {selectedEnv.setting}
          </p>
          <p className="text-xs text-ink-500 mt-0.5 tabular-nums">
            Simulated focus level:{' '}
            <strong className="text-ink-900">{focusLevel}%</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSelectedEnv(null)}
          className="btn-ghost text-xs"
        >
          Change setting
        </button>
      </div>

      <div className="h-2.5 w-full rounded-full bg-ink-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-lavender-600 transition-all duration-300"
          style={{ width: `${focusLevel}%` }}
        />
      </div>

      {!isComplete && !pendingFeedback && currentDistraction && (
        <div className="space-y-4">
          <div className="rounded-xl bg-sand-50 border border-sand-100 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand-600 mb-1.5">
              Distraction {eventIdx + 1} of {totalEvents}
            </p>
            <p className="text-ink-900 leading-relaxed font-medium">
              {currentDistraction}
            </p>
          </div>
          <div className="space-y-2.5">
            {SIMULATION_RESPONSES.map((resp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleResponse(idx)}
                className="w-full min-h-[48px] rounded-xl border border-ink-200 bg-white px-4 py-3 text-left text-sm text-ink-800 hover:border-lavender-400 hover:bg-lavender-50/50 transition-colors flex items-center justify-between gap-2"
              >
                <span>{resp.label}</span>
                <ArrowRight size={15} className="text-ink-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {pendingFeedback && (
        <div className="space-y-4">
          <div className="rounded-xl bg-lavender-50 border border-lavender-100 p-4 text-sm text-ink-800">
            <p className="font-medium text-lavender-800">
              You chose: {pendingFeedback.responseLabel}
            </p>
            <p className="mt-1">{pendingFeedback.impact}</p>
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="sim-moment-reflection"
              className="label flex items-center gap-2"
            >
              <NotebookPen size={14} className="text-sand-600" />
              <span>{pendingFeedback.reflectionQuestion}</span>
            </label>
            <textarea
              id="sim-moment-reflection"
              className="input min-h-[72px]"
              placeholder="Optional quick note…"
              value={reflectionText}
              onChange={(e) => setReflectionText(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="btn-primary w-full sm:w-auto"
          >
            {eventIdx + 1 < totalEvents
              ? 'Next distraction event'
              : 'See matched practice & summary'}
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      {isComplete && (
        <div className="space-y-4">
          {matchedPractice && (
            <div className="rounded-xl bg-sage-50 border border-sage-200 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sage-700">
                <Repeat size={14} />
                <span>Matched practice for your session</span>
              </div>
              <p className="font-semibold text-sage-900">{matchedPractice.name}</p>
              {matchedMapping?.reason && (
                <p className="text-sm text-sage-900">{matchedMapping.reason}</p>
              )}
            </div>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() =>
              onFinish({
                kind: 'simulation',
                setting: selectedEnv.setting,
                log,
                recommendedPracticeId: matchedPractice?.id,
              })
            }
            className="btn-primary w-full sm:w-auto"
          >
            See summary
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
