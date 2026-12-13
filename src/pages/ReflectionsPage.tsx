import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, NotebookPen, Trash2, X } from 'lucide-react';
import { EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

export function ReflectionsPage() {
  const { journal, activities, addJournalEntry, deleteJournalEntry, navigate } =
    useApp();

  const [showForm, setShowForm] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [body, setBody] = useState('');
  const [linkedActivityId, setLinkedActivityId] = useState('');
  const [error, setError] = useState<string | null>(null);

  const published = useMemo(
    () => activities.filter((a) => a.published),
    [activities]
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!body.trim()) {
      setError('Please write a brief note before saving.');
      return;
    }
    addJournalEntry({
      activity_id: linkedActivityId || null,
      prompt: prompt.trim(),
      body: body.trim(),
    });
    setShowForm(false);
    setPrompt('');
    setBody('');
    setLinkedActivityId('');
    setError(null);
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
            Reflection & Journal
          </h1>
          <p className="mt-1 text-sm sm:text-base text-ink-500">
            Private notes stored only on this device. No sensitive details required.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="btn-primary"
        >
          <NotebookPen size={16} />
          New entry
        </button>
      </div>

      <div className="rounded-xl bg-mist-50 border border-mist-100 p-4 text-xs sm:text-sm text-ink-600 leading-relaxed">
        A gentle reminder: journaling captures how you think and notice patterns in the
        moment — it is a self-discovery tool for reflection, not scientific proof of
        habit change or medical advice.
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-ink-900">
              New journal entry
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-ghost !px-2.5"
              aria-label="Close new entry form"
            >
              <X size={17} />
            </button>
          </div>

          <div>
            <label className="label" htmlFor="journal-activity">
              Link to an activity (optional)
            </label>
            <select
              id="journal-activity"
              className="input"
              value={linkedActivityId}
              onChange={(e) => setLinkedActivityId(e.target.value)}
            >
              <option value="">No linked activity</option>
              {published.map((act) => (
                <option key={act.id} value={act.id}>
                  {act.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="journal-prompt">
              Prompt (optional)
            </label>
            <input
              id="journal-prompt"
              className="input"
              placeholder="e.g. What made me pause before cramming tonight?"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div>
            <label className="label" htmlFor="journal-body">
              Your note (keep it non-sensitive)
            </label>
            <textarea
              id="journal-body"
              className="input min-h-[110px]"
              placeholder="Write a brief, non-sensitive reflection…"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn-primary">
              Save entry
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {journal.length === 0 ? (
        <EmptyState
          icon={<NotebookPen size={22} />}
          title="Your journal is empty — for now"
          hint="Make a choice inside an activity to answer a moment-of-choice reflection prompt, or write a free entry above."
          action={
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('library')}
            >
              Explore activities <ArrowRight size={15} />
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {journal.map((entry) => {
            const linked = activities.find((a) => a.id === entry.activity_id);
            const dt = new Date(entry.created_at);
            return (
              <article key={entry.id} className="card p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-ink-400">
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
                    </p>
                    {entry.choice_context && (
                      <p className="mt-1 text-xs font-medium text-mist-700">
                        {entry.choice_context}
                      </p>
                    )}
                    {entry.prompt && (
                      <p className="mt-1.5 text-sm font-medium text-lavender-700">
                        {entry.prompt}
                      </p>
                    )}
                    {linked && (
                      <button
                        type="button"
                        onClick={() => navigate('activity', linked.id)}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-mist-600 hover:text-mist-800"
                      >
                        from “{linked.title}” <ArrowRight size={12} />
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteJournalEntry(entry.id)}
                    className="btn-ghost !px-2.5 !min-h-[36px] text-ink-400 hover:text-red-600"
                    aria-label="Delete journal entry"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <p className="text-sm sm:text-base text-ink-800 leading-relaxed whitespace-pre-line">
                  {entry.body}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
