import { useState } from 'react';
import { Target } from 'lucide-react';
import type { Activity, ActivitySummary, GameDay } from '../../types';

export function GameActivity({
  activity,
  onFinish,
  saving = false,
}: {
  activity: Activity;
  onFinish: (summary: ActivitySummary) => void;
  saving?: boolean;
}) {
  const days = activity.choices as GameDay[];
  const [ratings, setRatings] = useState<
    Record<number, 'done' | 'partial' | 'notyet'>
  >({});

  const ratedCount = days.filter((d, idx) => !!ratings[d.day ?? idx + 1]).length;
  const totalPoints = days.reduce((sum, d, idx) => {
    const r = ratings[d.day ?? idx + 1];
    const pts = d.points ?? 10;
    if (r === 'done') return sum + pts;
    if (r === 'partial') return sum + Math.round(pts / 2);
    return sum;
  }, 0);

  const allRated = ratedCount === days.length;

  return (
    <div className="card p-5 sm:p-8">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
          7-day challenge board
        </p>
        <span className="tag bg-lavender-100 text-lavender-700 tabular-nums">
          <Target size={12} className="mr-1" />
          {totalPoints} pts
        </span>
      </div>

      <div className="mt-5 space-y-3">
        {days.map((item, idx) => {
          const dayNum = item.day ?? idx + 1;
          const current = ratings[dayNum];
          return (
            <div
              key={dayNum}
              className={`rounded-xl border p-4 transition-colors ${
                current
                  ? 'border-lavender-200 bg-lavender-50/40'
                  : 'border-ink-100 bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-lavender-600">
                    Day {dayNum}
                  </p>
                  <p className="font-medium text-ink-900">{item.title}</p>
                  {item.description && (
                    <p className="mt-1 text-sm text-ink-600 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
                {current && (
                  <span className="tag bg-white border border-lavender-200 text-lavender-700 shrink-0">
                    {current === 'done'
                      ? 'Done'
                      : current === 'partial'
                        ? 'Partially'
                        : 'Not yet'}
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {(
                  [
                    ['done', 'Done'],
                    ['partial', 'Partially'],
                    ['notyet', 'Not yet'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() =>
                      setRatings((prev) => ({ ...prev, [dayNum]: val }))
                    }
                    className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                      current === val
                        ? 'bg-lavender-600 text-white border-lavender-600'
                        : 'bg-white text-ink-600 border-ink-200 hover:border-lavender-300'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className="btn-primary mt-6 w-full sm:w-auto"
        disabled={!allRated || saving}
        onClick={() =>
          onFinish({
            kind: 'game',
            score: totalPoints,
            ratings,
          })
        }
      >
        {saving ? 'Saving…' : `Finish challenge · ${totalPoints} pts`}
      </button>

      {!allRated && (
        <p className="mt-2 text-xs text-ink-400">
          Rate every day to finish — honesty beats a high score.
        </p>
      )}
    </div>
  );
}
