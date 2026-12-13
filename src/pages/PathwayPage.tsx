import { useMemo } from 'react';
import { ArrowRight, NotebookPen } from 'lucide-react';
import {
  ACTIVITY_ICONS,
  ActivityTypeTag,
  PATHWAY_STAGES,
  SampleTag,
  SectionHeader,
} from '../components/ui';
import { useApp } from '../context/AppContext';

export function PathwayPage() {
  const { activities, completions, journal, navigate } = useApp();

  const published = useMemo(
    () => activities.filter((a) => a.published),
    [activities]
  );

  const triedIds = useMemo(
    () => new Set(completions.map((c) => c.activity_id)),
    [completions]
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
          The Growth Pathway
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-500">
          Five simple stages to learn an idea, try a real choice, reflect in the
          moment, apply a practice, and notice how you grow.
        </p>
      </div>

      <div className="space-y-5">
        {PATHWAY_STAGES.map((stage, idx) => {
          const stageActivities = published.filter((a) => a.stage === stage.key);
          const isReflectOrGrow =
            stage.key === 'Reflect' || stage.key === 'Grow';

          return (
            <section key={stage.key} className="card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lavender-600 text-white text-xs font-semibold tabular-nums mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-semibold text-ink-900">
                      {stage.key} ·{' '}
                      <span className="font-normal text-ink-500">
                        {stage.subtitle}
                      </span>
                    </h2>
                    <p className="mt-1 text-sm text-ink-600 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </div>

              {stageActivities.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {stageActivities.map((act) => {
                    const Icon = ACTIVITY_ICONS[act.type];
                    const tried = triedIds.has(act.id);
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => navigate('activity', act.id)}
                        className="group rounded-xl border border-ink-100 bg-white p-4 text-left hover:border-lavender-300 hover:shadow-card transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lavender-50 text-lavender-600">
                            <Icon size={17} />
                          </span>
                          <div className="flex items-center gap-1.5">
                            {tried && (
                              <span className="tag bg-sage-100 text-sage-700">
                                Tried
                              </span>
                            )}
                            {act.is_sample && <SampleTag />}
                          </div>
                        </div>
                        <p className="mt-2.5 font-medium text-ink-900 group-hover:text-lavender-700 transition-colors">
                          {act.title}
                        </p>
                        <div className="mt-2">
                          <ActivityTypeTag type={act.type} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : isReflectOrGrow ? (
                <button
                  type="button"
                  onClick={() =>
                    navigate(stage.key === 'Reflect' ? 'reflections' : 'progress')
                  }
                  className="w-full rounded-xl border border-sage-200 bg-sage-50/60 p-4 flex items-center justify-between gap-3 text-left hover:border-sage-400 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sage-100 text-sage-700">
                      <NotebookPen size={17} />
                    </span>
                    <div>
                      <p className="font-medium text-ink-900">
                        {stage.key === 'Reflect'
                          ? 'Open your journal'
                          : 'See your progress'}
                      </p>
                      <p className="text-sm text-ink-500">
                        {completions.length} activity attempts · {journal.length}{' '}
                        journal entries
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={17} className="text-sage-600 shrink-0" />
                </button>
              ) : (
                <p className="text-sm text-ink-400 italic">
                  No published activities in this stage yet.
                </p>
              )}
            </section>
          );
        })}
      </div>

      <SectionHeader
        title="Why a pathway?"
        subtitle="Habits change through a cycle, not a single insight — each stage feeds the next."
      />
    </div>
  );
}
