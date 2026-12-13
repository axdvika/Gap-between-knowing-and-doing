import { useMemo } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  CircleCheck,
  Compass,
  Library,
  NotebookPen,
  Repeat,
  Smartphone,
  Wind,
} from 'lucide-react';
import {
  ACTIVITY_ICONS,
  ActivityTypeTag,
  EmptyState,
  PATHWAY_STAGES,
  SampleTag,
  SectionHeader,
  StatCard,
} from '../components/ui';
import { useApp } from '../context/AppContext';

export function DashboardPage() {
  const {
    activities,
    practices,
    completions,
    journal,
    logs,
    nickname,
    navigate,
  } = useApp();

  const published = useMemo(
    () => activities.filter((a) => a.published),
    [activities]
  );

  const triedActivityIds = useMemo(
    () => new Set(completions.map((c) => c.activity_id)),
    [completions]
  );

  const untriedActivities = useMemo(
    () => published.filter((a) => !triedActivityIds.has(a.id)),
    [published, triedActivityIds]
  );

  const activeDaysCount = useMemo(() => {
    const days = new Set<string>();
    completions.forEach((c) => days.add(c.completed_at.slice(0, 10)));
    logs.forEach((l) => days.add(l.created_at.slice(0, 10)));
    journal.forEach((j) => days.add(j.created_at.slice(0, 10)));
    return days.size;
  }, [completions, logs, journal]);

  const examJourney = published.find(
    (a) => a.id === 'aaaaaaaa-0000-4000-8000-000000000005'
  );
  const phoneJourney = published.find(
    (a) => a.id === 'aaaaaaaa-0000-4000-8000-000000000006'
  );

  const featuredList = untriedActivities.length > 0 ? untriedActivities : published;

  return (
    <div className="space-y-9">
      {/* Hero */}
      <section className="card p-6 sm:p-8 bg-gradient-to-br from-white via-white to-lavender-50/70">
        <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
          INSPIREMinds · Student Space
        </p>
        <h1 className="mt-2 text-2xl sm:text-4xl font-semibold text-ink-900">
          {nickname
            ? `Welcome back, ${nickname}`
            : 'Your space to learn, reflect, and grow'}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-ink-600 max-w-2xl leading-relaxed">
          Your space to explore simulated student moments, reflect on what works in
          real situations, and practise one small self-discovery step at a time.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              navigate(
                'activity',
                examJourney?.id ??
                  published[0]?.id ??
                  'aaaaaaaa-0000-4000-8000-000000000005'
              )
            }
            className="btn-primary"
          >
            Try {examJourney?.title ?? 'Exam Night Reset'}
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={() => navigate('library')}
            className="btn-secondary"
          >
            Explore library
          </button>
        </div>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          icon={<Compass size={20} />}
          value={published.length}
          label="Activities in library"
          accent="bg-lavender-100 text-lavender-700"
        />
        <StatCard
          icon={<CircleCheck size={20} />}
          value={completions.length}
          label="Activity attempts"
          accent="bg-mist-100 text-mist-700"
        />
        <StatCard
          icon={<Repeat size={20} />}
          value={logs.length}
          label="Practice logs"
          accent="bg-sage-100 text-sage-700"
        />
        <StatCard
          icon={<CalendarCheck2 size={20} />}
          value={activeDaysCount}
          label="Days with a log"
          accent="bg-sand-100 text-sand-700"
        />
      </section>

      {/* Two Simulated Example Journeys */}
      {(examJourney || phoneJourney) && (
        <section>
          <SectionHeader
            title="Two simulated journeys"
            subtitle="Example paths from discovery and reflection to a suggested self-discovery practice and progress log."
          />
          <div className="grid md:grid-cols-2 gap-4">
            {examJourney && (
              <button
                type="button"
                onClick={() => navigate('activity', examJourney.id)}
                className="card p-5 sm:p-6 text-left hover:shadow-lift hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600">
                      <Wind size={19} />
                    </span>
                    <SampleTag />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-lavender-600">
                    Journey 1 · Fear of failure & exam anxiety
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink-900">
                    {examJourney.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                    {examJourney.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-ink-100 flex items-center justify-between gap-2 text-xs text-lavender-700 font-medium">
                  <span>Discovery → Reflection → Practice & log</span>
                  <ArrowRight size={15} className="shrink-0" />
                </div>
              </button>
            )}

            {phoneJourney && (
              <button
                type="button"
                onClick={() => navigate('activity', phoneJourney.id)}
                className="card p-5 sm:p-6 text-left hover:shadow-lift hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist-100 text-mist-700">
                      <Smartphone size={19} />
                    </span>
                    <SampleTag />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-mist-700">
                    Journey 2 · Phone usage
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink-900">
                    {phoneJourney.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                    {phoneJourney.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-ink-100 flex items-center justify-between gap-2 text-xs text-lavender-700 font-medium">
                  <span>Discovery → Reflection → Practice & log</span>
                  <ArrowRight size={15} className="shrink-0" />
                </div>
              </button>
            )}
          </div>
        </section>
      )}

      {/* Five-stage pathway */}
      <section>
        <SectionHeader
          title="Your five-stage pathway"
          subtitle="Every activity fits a stage — move through them at your own pace."
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('pathway')}
            >
              Open pathway <ArrowRight size={15} />
            </button>
          }
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PATHWAY_STAGES.map((stage, idx) => (
            <button
              key={stage.key}
              type="button"
              onClick={() => navigate('pathway')}
              className="card p-4 text-left hover:shadow-lift hover:-translate-y-0.5 transition-all"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lavender-600 text-white text-xs font-semibold tabular-nums">
                {idx + 1}
              </span>
              <p className="mt-3 font-medium text-ink-900">{stage.key}</p>
              <p className="text-xs text-ink-500 mt-0.5">{stage.subtitle}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Activity library preview */}
      <section>
        <SectionHeader
          title={
            untriedActivities.length > 0
              ? "Pick up where you haven't been yet"
              : 'Replay an activity'
          }
          subtitle="Fresh activities from your library."
          action={
            <button
              type="button"
              className="btn-ghost"
              onClick={() => navigate('library')}
            >
              Browse all <ArrowRight size={15} />
            </button>
          }
        />
        {featuredList.length === 0 ? (
          <EmptyState
            icon={<Library size={22} />}
            title="No published activities yet"
            hint="An admin can add and publish activities from the Admin dashboard."
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredList.slice(0, 6).map((act) => {
              const Icon = ACTIVITY_ICONS[act.type];
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => navigate('activity', act.id)}
                  className="card p-5 text-left hover:shadow-lift hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-50 text-lavender-600">
                        <Icon size={19} />
                      </span>
                      {act.is_sample && <SampleTag />}
                    </div>
                    <h3 className="mt-3 font-semibold text-ink-900">{act.title}</h3>
                    <p className="mt-1 text-sm text-ink-500 line-clamp-2 leading-relaxed">
                      {act.description}
                    </p>
                  </div>
                  <div className="mt-3.5 flex items-center gap-2 flex-wrap">
                    <ActivityTypeTag type={act.type} />
                    {act.outcome_tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="tag bg-mist-50 text-mist-700 border border-mist-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Bottom quick links */}
      <section className="grid md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => navigate('practices')}
          className="card p-6 text-left hover:shadow-lift transition-shadow"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage-100 text-sage-700">
              <Repeat size={19} />
            </span>
            <div>
              <h3 className="font-semibold text-ink-900">My Practices</h3>
              <p className="text-sm text-ink-500">
                {practices.length} practices · {logs.length} logged attempts
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('reflections')}
          className="card p-6 text-left hover:shadow-lift transition-shadow"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist-100 text-mist-700">
              <NotebookPen size={19} />
            </span>
            <div>
              <h3 className="font-semibold text-ink-900">Reflection & Journal</h3>
              <p className="text-sm text-ink-500">
                {journal.length} saved entries · private to your device
              </p>
            </div>
          </div>
        </button>
      </section>
    </div>
  );
}
