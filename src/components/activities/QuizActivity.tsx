import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Activity, ActivitySummary, QuizQuestion } from '../../types';

export function QuizActivity({
  activity,
  onFinish,
  saving = false,
}: {
  activity: Activity;
  onFinish: (summary: ActivitySummary) => void;
  saving?: boolean;
}) {
  const questions = activity.choices as QuizQuestion[];
  const [qIdx, setQIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const current = questions[qIdx];
  if (!current) return null;

  const answered = selectedIdx !== null;

  function handlePick(idx: number) {
    if (answered) return;
    setSelectedIdx(idx);
    if (current.options[idx]?.isCorrect) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNext() {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      onFinish({
        kind: 'quiz',
        score: correctCount,
        total: questions.length,
      });
    }
  }

  return (
    <div className="card p-5 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
        Question {qIdx + 1} of {questions.length}
      </p>
      <h2 className="mt-2 text-lg sm:text-xl font-semibold text-ink-900 leading-snug">
        {current.question}
      </h2>

      <div className="mt-5 space-y-2.5">
        {current.options.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          const isRight = opt.isCorrect;
          return (
            <button
              key={idx}
              type="button"
              disabled={answered}
              onClick={() => handlePick(idx)}
              className={`w-full min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm transition-colors flex items-center justify-between gap-2 ${
                answered
                  ? isRight
                    ? 'border-sage-400 bg-sage-50 text-sage-900'
                    : isPicked
                      ? 'border-red-300 bg-red-50 text-red-900'
                      : 'border-ink-100 text-ink-400'
                  : isPicked
                    ? 'border-lavender-400 bg-lavender-50 text-lavender-900'
                    : 'border-ink-200 hover:border-lavender-300 hover:bg-lavender-50/50 text-ink-800'
              }`}
            >
              <span>{opt.label}</span>
              {answered && isRight && (
                <CheckCircle2 size={16} className="text-sage-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {answered && current.explanation && (
        <div className="mt-4 rounded-xl bg-sand-50 border border-sand-100 p-4 text-sm text-ink-700 leading-relaxed">
          <span className="font-medium text-sand-700">Why: </span>
          {current.explanation}
        </div>
      )}

      <button
        type="button"
        className="btn-primary mt-6 w-full sm:w-auto"
        disabled={!answered || saving}
        onClick={handleNext}
      >
        {qIdx + 1 < questions.length ? 'Next question' : 'Finish quiz'}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
