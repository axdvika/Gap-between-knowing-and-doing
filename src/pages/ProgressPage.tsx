import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CircleCheck,
  Info,
  NotebookPen,
  Repeat,
} from 'lucide-react';
import { EmptyState, StatCard } from '../components/ui';
import { useApp } from '../context/AppContext';

export function ProgressPage() {
  const { activities, practices, completions, journal, logs, navigate } = useApp();
  const [practiceFilter, setPracticeFilter] = useState<string>('all');

  const published = useMemo(
    () => activities.filter((a) => a.published),
    [activities]
  );

  const triedActivityIds = useMemo(
    () => new Set(completions.map((c) => c.activity_id)),
    [completions]
  );

  const activeDaysSet = useMemo(() => {
    const days = new Set<string>();
    completions.forEach((c) => days.add(c.completed_at.slice(0, 10)));
    logs.forEach((l) => days.add(l.created_at.slice(0, 10)));
    journal.forEach((j) => days.add(j.created_at.slice(0, 10)));
    return days;
  }, [completions, logs, journal]);

  const last14Days = useMemo(() => {
    const result: Array<{ date: string; active: boolean }> = [];
    const today = new Date();
    for (let offset = 13; offset >= 0; offset--) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      const iso = d.toISOString().slice(0, 10);
      result.push({ date: iso, active: activeDaysSet.has(iso) });
    }
    return result;
  }, [activeDaysSet]);

  const practicesSummary = useMemo(() => {
    return practices.map((p) => {
      const entries = logs.filter((l) => l.practice_id === p.id);
      return {
        practice: p,
        count: entries.length,
        latest: entries[0] ?? null,
      };
    });
  }, [practices, logs]);

  const filteredLogs = useMemo(() => {
    if (practiceFilter === 'all') return logs;
    return logs.filter((l) => l.practice_id === practiceFilter);
  }, [logs, practiceFilter]);

  const hasAnyProgress =
    completions.length > 0 || logs.length > 0 || journal.length > 0;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
            Progress Dashboard
          </h1>
          <p className="mt-1 text-sm sm:text-base text-ink-500">
            A self-reported view of practices tried, repeat logs over time, and
            simulated journeys explored.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('practices')}
          className="btn-secondary text-xs sm:text-sm"
        >
          <Repeat size={15} />
          Log a practice
        </button>
      </div>

      <div className="rounded-xl bg-mist-50 border border-mist-100 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-ink-600 leading-relaxed">
        <Info size={16} className="text-mist-600 shrink-0 mt-0.5" />
        <span>
          Self-reported demo record: this view shows which practices you tried and
          when. A short run or log count is only a snapshot for self-reflection —
          not proof of lasting behaviour change or a health claim.
        </span>
      </div>

      {!hasAnyProgress ? (
        <EmptyState
          icon={<BarChart3 size={22} />}
          title="No progress yet"
          hint="Complete a simulated journey or log a practice from My Practices, and your practices tried and log dates will appear here."
          action={
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                type="button"
                className="btn-primary w-full sm:w-auto"
                onClick={() => navigate('library')}
              >
                Browse Activity Library
              </button>
              <button
                type="button"
                className="btn-secondary w-full sm:w-auto"
                onClick={() => navigate('practices')}
              >
                Open My Practices
              </button>
            </div>
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <StatCard
              icon={<CircleCheck size={20} />}
              value={`${triedActivityIds.size}/${published.length}`}
              label="Activities tried"
              accent="bg-lavender-100 text-lavender-700"
            />
            <StatCard
              icon={<Repeat size={20} />}
              value={logs.length}
              label="Practice logs"
              accent="bg-sage-100 text-sage-700"
            />
            <StatCard
              icon={<NotebookPen size={20} />}
              value={journal.length}
              label="Journal entries"
              accent="bg-mist-100 text-mist-700"
            />
            <StatCard
              icon={<Calendar size={20} />}
              value={activeDaysSet.size}
              label="Days with a log"
              accent="bg-sand-100 text-sand-700"
            />
          </div>

          {/* Practices Tried Breakdown */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-ink-900">
                  Practices tried
                </h2>
                <p className="text-xs sm:text-sm text-ink-500 mt-0.5">
                  Counts how many times each self-discovery practice has been logged.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('practices')}
                className="btn-ghost text-xs !px-2.5"
              >
                Open practices <ArrowRight size={14} />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {practicesSummary.map(({ practice, count, latest }) => (
                <div
                  key={practice.id}
                  className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                    count > 0
                      ? 'border-sage-200 bg-sage-50/40'
                      : 'border-ink-100 bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900 text-sm sm:text-base truncate">
                      {practice.name}
                    </p>
                    <p className="text-xs text-ink-500 mt-0.5">
                      {latest
                        ? `Last logged: ${new Date(latest.created_at).toLocaleDateString(
                            undefined,
                            { month: 'short', day: 'numeric' }
                          )}`
                        : 'Not logged yet'}
                    </p>
                  </div>
                  <span
                    className={`tag shrink-0 tabular-nums ${
                      count > 0
                        ? 'bg-sage-100 text-sage-800 border border-sage-200'
                        : 'bg-ink-50 text-ink-500 border border-ink-100'
                    }`}
                  >
                    {count} {count === 1 ? 'log' : 'logs'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Repeatable Practice Log History Over Time */}
          <section className="card p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-ink-900">
                  Practice logs over time
                </h2>
                <p className="text-xs sm:text-sm text-ink-500 mt-0.5">
                  Every practice attempt appears separately with its date and optional
                  check-in.
                </p>
              </div>

              {logs.length > 0 && (
                <select
                  aria-label="Filter logs by practice"
                  className="input !w-full sm:!w-auto text-xs py-1.5"
                  value={practiceFilter}
                  onChange={(e) => setPracticeFilter(e.target.value)}
                >
                  <option value="all">All practices ({logs.length})</option>
                  {practices.map((p) => {
                    const count = logs.filter((l) => l.practice_id === p.id).length;
                    return (
                      <option key={p.id} value={p.id}>
                        {p.name} ({count})
                      </option>
                    );
                  })}
                </select>
              )}
            </div>

            {filteredLogs.length === 0 ? (
              <div className="rounded-xl border border-ink-100 bg-ink-50/40 p-5 text-center space-y-2">
                <p className="text-sm text-ink-600">
                  No practice logs recorded{practiceFilter !== 'all' ? ' for this practice' : ''} yet.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('practices')}
                  className="btn-secondary text-xs"
                >
                  Try & log a practice
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredLogs.map((entry) => {
                  const matched = practices.find((p) => p.id === entry.practice_id);
                  const displayName =
                    matched?.name || entry.practice_name || 'Practice';
                  const dt = new Date(entry.created_at);
                  return (
                    <div
                      key={entry.id}
                      className="rounded-xl border border-ink-100 bg-white p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-ink-900 text-sm">
                            {displayName}
                          </span>
                          {entry.check_in && (
                            <span className="text-xs font-medium text-sage-700">
                              · {entry.check_in}
                            </span>
                          )}
                        </div>
                        {entry.note && (
                          <p className="text-xs text-ink-600 leading-relaxed break-words">
                            {entry.note}
                          </p>
                        )}
                      </div>
                      <div className="text-xs text-ink-500 shrink-0 tabular-nums sm:text-right">
                        <span>
                          {dt.toLocaleDateString(undefined, {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                          })}{' '}
                          ·{' '}
                          {dt.toLocaleTimeString(undefined, {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        {entry.when_label && entry.when_label !== 'Just now' && (
                          <span className="block text-[11px] text-ink-400">
                            {entry.when_label}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* 14-Day Log Snapshot */}
          <section className="card p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink-900">
              <Calendar size={18} className="text-lavender-600" />
              Days logged — last 14 days
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              A day highlights when you complete an activity, log a practice, or write
              a reflection.
            </p>
            <div className="mt-4 flex gap-2 flex-wrap">
              {last14Days.map((day) => (
                <div
                  key={day.date}
                  title={day.date}
                  className={`h-9 w-9 rounded-lg border flex items-center justify-center text-[11px] font-medium tabular-nums transition-colors ${
                    day.active
                      ? 'bg-lavender-600 border-lavender-600 text-white'
                      : 'bg-ink-50 border-ink-100 text-ink-400'
                  }`}
                >
                  {day.date.slice(8)}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-400">
              Self-reported log — a short run shows recent activity on the demo, not
              proof of lasting change.
            </p>
          </section>

          {/* Recent Activity Attempts */}
          {completions.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-ink-900">
                Recent activity attempts
              </h2>
              <div className="space-y-3">
                {completions.slice(0, 8).map((comp) => {
                  const act = activities.find((a) => a.id === comp.activity_id);
                  return (
                    <div
                      key={comp.id}
                      className="card p-4 sm:p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <button
                          type="button"
                          onClick={() => act && navigate('activity', act.id)}
                          className="font-semibold text-ink-900 hover:text-lavender-700 text-left"
                        >
                          {act?.title ?? 'Activity'}
                        </button>
                        <span className="text-xs text-ink-400 tabular-nums">
                          {new Date(comp.completed_at).toLocaleDateString()}
                        </span>
                      </div>
                      {comp.summary.path && comp.summary.path.length > 0 && (
                        <ul className="space-y-1 text-xs text-ink-600">
                          {comp.summary.path.map((step, idx) => (
                            <li key={idx}>
                              <span className="font-medium text-ink-700">
                                {step.scene}:
                              </span>{' '}
                              {step.choice}
                              {step.suggestedPracticeName
                                ? ` → ${step.suggestedPracticeName}`
                                : ''}
                            </li>
                          ))}
                        </ul>
                      )}
                      {comp.summary.kind === 'quiz' && (
                        <p className="text-xs text-ink-600 tabular-nums">
                          Quiz check: {comp.summary.score}/{comp.summary.total}
                        </p>
                      )}
                      {comp.summary.kind === 'game' && (
                        <p className="text-xs text-ink-600 tabular-nums">
                          Challenge points: {comp.summary.score} pts
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
