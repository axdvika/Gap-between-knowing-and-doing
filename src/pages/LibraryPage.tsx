import { useMemo, useState } from 'react';
import { Library, Search } from 'lucide-react';
import {
  ACTIVITY_ICONS,
  ActivityTypeTag,
  EmptyState,
  SampleTag,
} from '../components/ui';
import { useApp } from '../context/AppContext';
import type { ActivityType } from '../types';

const TYPE_FILTERS: Array<{ key: 'all' | ActivityType; label: string }> = [
  { key: 'all', label: 'All types' },
  { key: 'story', label: 'Discovery stories' },
  { key: 'simulation', label: 'Simulations' },
  { key: 'game', label: 'Games' },
  { key: 'quiz', label: 'Quizzes' },
];

export function LibraryPage() {
  const { activities, completions, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | ActivityType>('all');
  const [topicFilter, setTopicFilter] = useState('all');

  const published = useMemo(
    () => activities.filter((a) => a.published),
    [activities]
  );

  const triedIds = useMemo(
    () => new Set(completions.map((c) => c.activity_id)),
    [completions]
  );

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    published.forEach((a) => a.outcome_tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [published]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return published.filter((act) => {
      if (typeFilter !== 'all' && act.type !== typeFilter) return false;
      if (topicFilter !== 'all' && !act.outcome_tags.includes(topicFilter))
        return false;
      if (!q) return true;
      return (
        act.title.toLowerCase().includes(q) ||
        act.description.toLowerCase().includes(q) ||
        (act.journey_topic?.toLowerCase().includes(q) ?? false) ||
        act.outcome_tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [published, query, typeFilter, topicFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
          Activity Library
        </h1>
        <p className="mt-1 text-sm sm:text-base text-ink-500">
          Games, scenarios, simulations and quizzes — all built around real college
          life.
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
          />
          <input
            className="input !pl-10"
            placeholder="Search activities, topics, or tags…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {TYPE_FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTypeFilter(item.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors min-h-[36px] ${
                  typeFilter === item.key
                    ? 'bg-lavender-600 text-white border-lavender-600'
                    : 'bg-white text-ink-600 border-ink-200 hover:border-lavender-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="input !w-auto text-xs py-1.5"
          >
            <option value="all">All topics</option>
            {allTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Library size={22} />}
          title="No activities match your filters"
          hint="Try clearing your search or switching back to all types."
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setQuery('');
                setTypeFilter('all');
                setTopicFilter('all');
              }}
            >
              Reset filters
            </button>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((act) => {
            const Icon = ACTIVITY_ICONS[act.type];
            const tried = triedIds.has(act.id);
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
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      {tried && (
                        <span className="tag bg-sage-100 text-sage-700">Tried</span>
                      )}
                      {act.is_sample && <SampleTag />}
                    </div>
                  </div>
                  {act.journey_topic && (
                    <p className="mt-3 text-xs font-semibold text-lavender-600">
                      {act.journey_topic}
                    </p>
                  )}
                  <h2
                    className={`${
                      act.journey_topic ? 'mt-1' : 'mt-3'
                    } text-lg font-semibold text-ink-900`}
                  >
                    {act.title}
                  </h2>
                  <p className="mt-1 text-sm text-ink-500 line-clamp-3 leading-relaxed">
                    {act.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-ink-100 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <ActivityTypeTag type={act.type} />
                    <span className="text-xs text-ink-400">· {act.stage}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
