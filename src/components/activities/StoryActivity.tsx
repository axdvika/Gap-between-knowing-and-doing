import { Fragment, useState } from 'react';
import { ArrowRight, Compass, NotebookPen, Repeat } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { resolvePracticeForOutcome } from '../../data/outcomePracticeMap';
import type {
  Activity,
  ActivitySummary,
  StoryOption,
  StoryPathEntry,
  StoryScene,
} from '../../types';
import { PracticeGuidedCard } from '../PracticeGuidedCard';

type SceneStep = 'choose' | 'reflect' | 'practice';

export function StoryActivity({
  activity,
  onFinish,
  saving = false,
}: {
  activity: Activity;
  onFinish: (summary: ActivitySummary) => void;
  saving?: boolean;
}) {
  const { outcomeMappings, practices, addJournalEntry, navigate } = useApp();
  const scenes = activity.choices as StoryScene[];

  const [sceneIndex, setSceneIndex] = useState(0);
  const [step, setStep] = useState<SceneStep>('choose');
  const [selectedOption, setSelectedOption] = useState<StoryOption | null>(null);
  const [answers, setAnswers] = useState<string[]>(['', '']);
  const [pathHistory, setPathHistory] = useState<StoryPathEntry[]>([]);

  const currentScene = scenes[sceneIndex];
  if (!currentScene) return null;

  const prevStep = pathHistory[pathHistory.length - 1] ?? null;
  const reflectionPrompts =
    selectedOption?.reflectionQuestions && selectedOption.reflectionQuestions.length > 0
      ? selectedOption.reflectionQuestions
      : [
          'What influenced you to choose that option in this moment?',
          'What could help you pause or choose differently next time?',
        ];

  const { practice: matchedPractice, mapping: matchedMapping } =
    resolvePracticeForOutcome(
      selectedOption?.outcomeKey,
      outcomeMappings,
      practices,
      selectedOption?.practiceId,
      activity.practice_id
    );

  function handleSelectOption(option: StoryOption) {
    setSelectedOption(option);
    const count =
      option.reflectionQuestions && option.reflectionQuestions.length > 0
        ? option.reflectionQuestions.length
        : 2;
    setAnswers(Array.from({ length: count }, () => ''));
    setStep('reflect');
  }

  function handleSaveReflectionAndShowPractice(skipSaving = false) {
    if (!selectedOption) return;
    if (!skipSaving) {
      reflectionPrompts.forEach((prompt, idx) => {
        const body = (answers[idx] ?? '').trim();
        if (body) {
          addJournalEntry({
            activity_id: activity.id,
            prompt,
            body,
            choice_context: `${currentScene.scene} · Chose: "${selectedOption.label}"`,
          });
        }
      });
    }
    setStep('practice');
  }

  function handleAdvanceScene() {
    if (!selectedOption) return;
    const entry: StoryPathEntry = {
      scene: currentScene.scene,
      choice: selectedOption.label,
      outcome: selectedOption.outcome,
      outcomeKey: selectedOption.outcomeKey,
      reflectionNotes: answers.map((a) => a.trim()).filter(Boolean),
      suggestedPracticeId: matchedPractice?.id,
      suggestedPracticeName: matchedPractice?.name,
    };
    const nextHistory = [...pathHistory, entry];
    const nextIdx =
      typeof selectedOption.nextSceneIndex === 'number' &&
      selectedOption.nextSceneIndex >= 0 &&
      selectedOption.nextSceneIndex < scenes.length
        ? selectedOption.nextSceneIndex
        : sceneIndex + 1;

    if (nextIdx < scenes.length) {
      setPathHistory(nextHistory);
      setSceneIndex(nextIdx);
      setSelectedOption(null);
      setStep('choose');
    } else {
      onFinish({
        kind: 'story',
        path: nextHistory,
        recommendedPracticeId: matchedPractice?.id,
      });
    }
  }

  const breadcrumbs: Array<{ key: SceneStep; label: string }> = [
    { key: 'choose', label: '1. Choice' },
    { key: 'reflect', label: '2. Reflect' },
    { key: 'practice', label: '3. Practice' },
  ];

  const activeBreadcrumbIdx = breadcrumbs.findIndex((b) => b.key === step);

  return (
    <div className="card p-5 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
          Scene {sceneIndex + 1} of {scenes.length} · {currentScene.scene}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {breadcrumbs.map((crumb, idx) => {
            const isCurrent = step === crumb.key;
            const isPast = idx < activeBreadcrumbIdx;
            return (
              <Fragment key={crumb.key}>
                <span
                  className={`font-medium whitespace-nowrap ${
                    isCurrent
                      ? 'text-lavender-700 underline underline-offset-4'
                      : isPast
                        ? 'text-sage-700'
                        : 'text-ink-400'
                  }`}
                >
                  {crumb.label}
                </span>
                {idx < breadcrumbs.length - 1 && (
                  <span className="text-ink-300" aria-hidden="true">
                    /
                  </span>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>

      {prevStep && (
        <div className="rounded-xl bg-mist-50 border border-mist-100 px-4 py-3 text-xs sm:text-sm text-ink-700 flex items-start gap-2.5">
          <Compass size={16} className="text-mist-600 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <span className="font-medium text-mist-800">
              Carried from {prevStep.scene}:
            </span>{' '}
            <span>{prevStep.choice}</span>
          </div>
        </div>
      )}

      {step === 'choose' && (
        <div className="space-y-5">
          <p className="text-base sm:text-lg text-ink-800 leading-relaxed">
            {currentScene.text}
          </p>
          <div>
            <p className="text-xs font-medium text-ink-500 mb-2.5">
              Tap what you would do in this moment:
            </p>
            <div className="space-y-2.5">
              {currentScene.options.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className="w-full min-h-[48px] rounded-xl border border-ink-200 bg-white px-4 py-3 text-left text-sm sm:text-base text-ink-800 hover:border-lavender-400 hover:bg-lavender-50/50 transition-colors flex items-center justify-between gap-3"
                >
                  <span className="leading-snug">{option.label}</span>
                  <ArrowRight size={16} className="text-ink-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 'reflect' && selectedOption && (
        <div className="space-y-5">
          <div className="rounded-xl bg-lavender-50 border border-lavender-100 p-4 text-sm text-ink-800 space-y-1">
            <p className="font-medium text-lavender-800">
              You chose: “{selectedOption.label}”
            </p>
            <p className="leading-relaxed">{selectedOption.outcome}</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sand-700">
              <NotebookPen size={14} />
              <span>Moment-of-choice reflection (optional · non-sensitive)</span>
            </div>
            {reflectionPrompts.map((prompt, idx) => (
              <div key={idx} className="space-y-1.5">
                <label
                  htmlFor={`moment-rq-${sceneIndex}-${idx}`}
                  className="label text-sm text-ink-800"
                >
                  {prompt}
                </label>
                <textarea
                  id={`moment-rq-${sceneIndex}-${idx}`}
                  className="input min-h-[76px] resize-y"
                  placeholder="Jot a quick non-sensitive thought (optional)…"
                  value={answers[idx] ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    setAnswers((prev) => prev.map((a, i) => (i === idx ? val : a)));
                  }}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleSaveReflectionAndShowPractice(false)}
              className="btn-primary w-full sm:w-auto"
            >
              See suggested practice
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleSaveReflectionAndShowPractice(true)}
              className="btn-secondary w-full sm:w-auto"
            >
              Skip reflection
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedOption(null);
                setStep('choose');
              }}
              className="btn-ghost w-full sm:w-auto"
            >
              Change choice
            </button>
          </div>
        </div>
      )}

      {step === 'practice' && selectedOption && (
        <div className="space-y-5">
          <div className="rounded-xl bg-sage-50 border border-sage-200 p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
                  <Repeat size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sage-700">
                    Suggested practice matched to your choice
                  </p>
                  <h3 className="text-lg font-semibold text-sage-900">
                    {matchedPractice ? matchedPractice.name : 'Everyday Focus Practice'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate('practices')}
                className="text-xs font-medium text-lavender-700 underline underline-offset-2 shrink-0"
              >
                Open in My Practices
              </button>
            </div>

            {matchedMapping?.reason && (
              <p className="text-sm text-sage-900 leading-relaxed">
                {matchedMapping.reason}
              </p>
            )}

            {matchedPractice && (
              <div className="rounded-xl bg-white border border-sage-100 p-4">
                <PracticeGuidedCard
                  practice={matchedPractice}
                  compact
                  contextNote={`Tried during "${currentScene.scene}" (${activity.title})`}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={handleAdvanceScene}
              className="btn-primary w-full sm:w-auto"
            >
              {sceneIndex + 1 < scenes.length
                ? 'Continue to next scene'
                : 'Finish journey & see summary'}
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate('progress')}
              className="btn-ghost w-full sm:w-auto"
            >
              View my progress
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
