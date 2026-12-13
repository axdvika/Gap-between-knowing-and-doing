import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Info,
  Library,
  Link2,
  Pencil,
  Plus,
  Repeat,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { PATHWAY_STAGES } from '../components/ui';
import { useApp } from '../context/AppContext';
import type { Activity, ActivityType, PathwayStageKey, Practice, StoryScene } from '../types';

export function AdminPage() {
  const {
    activities,
    practices,
    outcomeMappings,
    saveActivity,
    deleteActivity,
    savePractice,
    deletePractice,
    updateOutcomeMapping,
    resetSampleData,
    navigate,
  } = useApp();

  const [tab, setTab] = useState<'activities' | 'practices' | 'mappings'>(
    'activities'
  );
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [editingPractice, setEditingPractice] = useState<Practice | null>(null);

  function handleNewActivity() {
    const now = new Date().toISOString();
    const initialScenes: StoryScene[] = [
      {
        scene: 'Scene 1',
        text: 'Describe a short, realistic student moment here.',
        options: [
          {
            label: 'First choice option',
            outcome: 'What happens right after this choice.',
            outcomeKey: 'exam_steady_breath',
            practiceId: practices[0]?.id ?? '',
            reflectionQuestions: [
              'What made you choose that option in this moment?',
              'What could help you choose differently next time?',
            ],
          },
          {
            label: 'Second choice option',
            outcome: 'What happens right after this second choice.',
            outcomeKey: 'procrastination_tiny_start',
            practiceId: practices[1]?.id ?? practices[0]?.id ?? '',
            reflectionQuestions: [
              'What influenced this choice?',
              'What small step feels doable next?',
            ],
          },
        ],
      },
    ];

    setEditingActivity({
      id: `act-${Date.now()}`,
      title: '',
      stage: 'Experience',
      type: 'story',
      description: '',
      instructions:
        'Read the short scenario and tap your choice. Pause to reflect on what influenced your choice before seeing a matched practice.',
      choices: initialScenes,
      reflection_questions: [
        'What is one takeaway you can test in your routine this week?',
      ],
      outcome_tags: ['study-habits'],
      practice_id: practices[0]?.id ?? null,
      published: true,
      is_sample: false,
      created_at: now,
      updated_at: now,
    });
  }

  function handleNewPractice() {
    const now = new Date().toISOString();
    setEditingPractice({
      id: `prac-${Date.now()}`,
      name: '',
      purpose: 'A brief, repeatable self-discovery practice.',
      description: '',
      steps: [
        'Step 1: Keep it simple and under 5 minutes.',
        'Step 2: Notice how your focus feels afterward.',
      ],
      when_to_use: 'Use when you want a gentle, repeatable study reset.',
      completion_log_prompt: 'Optional check-in: what did you notice afterward?',
      has_breath_timer: false,
      exercise_mode: 'steps',
      is_sample: false,
      created_at: now,
      updated_at: now,
    });
  }

  if (editingActivity) {
    return (
      <ActivityEditor
        activity={editingActivity}
        practices={practices}
        outcomeKeys={Object.keys(outcomeMappings)}
        onSave={(saved) => {
          saveActivity({ ...saved, updated_at: new Date().toISOString() });
          setEditingActivity(null);
        }}
        onCancel={() => setEditingActivity(null)}
      />
    );
  }

  if (editingPractice) {
    return (
      <PracticeEditor
        practice={editingPractice}
        onSave={(saved) => {
          savePractice({ ...saved, updated_at: new Date().toISOString() });
          setEditingPractice(null);
        }}
        onCancel={() => setEditingPractice(null)}
      />
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            className="btn-ghost !pl-0 mb-1"
            onClick={() => navigate('dashboard')}
          >
            <ArrowLeft size={15} />
            Participant view
          </button>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Create and manage the activities, practices, and outcome-to-practice
            mappings shown in the participant interface.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetSampleData}
            className="btn-secondary text-xs"
          >
            <RotateCcw size={14} />
            Reset sample data
          </button>
          {tab !== 'mappings' && (
            <button
              type="button"
              className="btn-primary"
              onClick={tab === 'activities' ? handleNewActivity : handleNewPractice}
            >
              <Plus size={16} />
              New {tab === 'activities' ? 'activity' : 'practice'}
            </button>
          )}
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl bg-mist-50 border border-mist-100 p-4">
        <Info size={16} className="text-mist-600 mt-0.5 shrink-0" />
        <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
          Anything you save here updates the participant library and outcome routing
          immediately — drafts stay hidden until published.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('activities')}
          className={`btn text-xs sm:text-sm px-4 py-2 border ${
            tab === 'activities'
              ? 'bg-lavender-600 text-white border-lavender-600'
              : 'bg-white text-ink-700 border-ink-200'
          }`}
        >
          <Library size={15} />
          Activities ({activities.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('practices')}
          className={`btn text-xs sm:text-sm px-4 py-2 border ${
            tab === 'practices'
              ? 'bg-lavender-600 text-white border-lavender-600'
              : 'bg-white text-ink-700 border-ink-200'
          }`}
        >
          <Repeat size={15} />
          Practices ({practices.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('mappings')}
          className={`btn text-xs sm:text-sm px-4 py-2 border ${
            tab === 'mappings'
              ? 'bg-lavender-600 text-white border-lavender-600'
              : 'bg-white text-ink-700 border-ink-200'
          }`}
        >
          <Link2 size={15} />
          Outcome Mapping ({Object.keys(outcomeMappings).length})
        </button>
      </div>

      {tab === 'activities' && (
        <div className="space-y-3">
          {activities.map((act) => (
            <div
              key={act.id}
              className="card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-semibold text-ink-900">{act.title}</h2>
                  <span
                    className={`tag ${
                      act.published
                        ? 'bg-sage-100 text-sage-800'
                        : 'bg-ink-100 text-ink-600'
                    }`}
                  >
                    {act.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-ink-500">
                  {act.type} · Stage: {act.stage}
                </p>
                <p className="text-sm text-ink-600 line-clamp-2">
                  {act.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() =>
                    saveActivity({ ...act, published: !act.published })
                  }
                  className="btn-secondary text-xs"
                >
                  {act.published ? 'Unpublish' : 'Publish'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingActivity(act)}
                  className="btn-secondary text-xs"
                >
                  <Pencil size={14} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteActivity(act.id)}
                  className="btn-ghost !px-2.5 text-red-600 hover:bg-red-50"
                  aria-label={`Delete ${act.title}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'practices' && (
        <div className="space-y-3">
          {practices.map((prac) => (
            <div
              key={prac.id}
              className="card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <h2 className="font-semibold text-ink-900">{prac.name}</h2>
                <p className="text-sm text-ink-600 line-clamp-2">
                  {prac.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingPractice(prac)}
                  className="btn-secondary text-xs"
                >
                  <Pencil size={14} /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => deletePractice(prac.id)}
                  className="btn-ghost !px-2.5 text-red-600 hover:bg-red-50"
                  aria-label={`Delete ${prac.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'mappings' && (
        <div className="space-y-3">
          <div className="card p-4 sm:p-5 bg-sand-50/70">
            <p className="text-sm text-ink-700 leading-relaxed">
              Every activity outcome routes to a matching everyday practice using
              the declarative config in{' '}
              <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-ink-200">
                src/data/outcomePracticeMap.ts
              </code>
              . You can also reassign any mapping below.
            </p>
          </div>
          {Object.values(outcomeMappings).map((mapping) => (
            <div
              key={mapping.outcomeKey}
              className="card p-4 sm:p-5 grid sm:grid-cols-2 gap-4 items-center"
            >
              <div>
                <p className="text-xs font-medium text-ink-400">
                  {mapping.activityContext} ·{' '}
                  <code className="text-lavender-700">{mapping.outcomeKey}</code>
                </p>
                <p className="font-semibold text-ink-900 mt-0.5">
                  {mapping.outcomeLabel}
                </p>
                <p className="text-xs text-ink-600 mt-1">{mapping.reason}</p>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor={`map-${mapping.outcomeKey}`}
                  className="label text-xs"
                >
                  Mapped practice
                </label>
                <select
                  id={`map-${mapping.outcomeKey}`}
                  className="input text-sm"
                  value={mapping.practiceId}
                  onChange={(e) =>
                    updateOutcomeMapping({
                      ...mapping,
                      practiceId: e.target.value,
                    })
                  }
                >
                  {practices.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ActivityEditor({
  activity,
  practices,
  outcomeKeys,
  onSave,
  onCancel,
}: {
  activity: Activity;
  practices: Practice[];
  outcomeKeys: string[];
  onSave: (activity: Activity) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Activity>(activity);
  const [tagsText, setTagsText] = useState(activity.outcome_tags.join(', '));
  const [rqsText, setRqsText] = useState(
    activity.reflection_questions.join('\n')
  );

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return;
    onSave({
      ...draft,
      title: draft.title.trim(),
      outcome_tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      reflection_questions: rqsText
        .split('\n')
        .map((q) => q.trim())
        .filter(Boolean),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-ink-900">
          {activity.title ? `Edit: ${activity.title}` : 'New activity'}
        </h1>
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
      </div>

      <div className="card p-5 sm:p-6 space-y-4">
        <div>
          <label className="label" htmlFor="act-title">
            Title
          </label>
          <input
            id="act-title"
            className="input"
            required
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label" htmlFor="act-stage">
              Pathway stage
            </label>
            <select
              id="act-stage"
              className="input"
              value={draft.stage}
              onChange={(e) =>
                setDraft({ ...draft, stage: e.target.value as PathwayStageKey })
              }
            >
              {PATHWAY_STAGES.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.key}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="act-type">
              Activity type
            </label>
            <select
              id="act-type"
              className="input"
              value={draft.type}
              onChange={(e) =>
                setDraft({ ...draft, type: e.target.value as ActivityType })
              }
            >
              <option value="story">Discovery story</option>
              <option value="simulation">Simulation</option>
              <option value="game">Game</option>
              <option value="quiz">Quiz</option>
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="act-desc">
            Description
          </label>
          <textarea
            id="act-desc"
            className="input min-h-[76px]"
            value={draft.description}
            onChange={(e) =>
              setDraft({ ...draft, description: e.target.value })
            }
          />
        </div>

        <div>
          <label className="label" htmlFor="act-inst">
            Instructions
          </label>
          <textarea
            id="act-inst"
            className="input min-h-[76px]"
            value={draft.instructions}
            onChange={(e) =>
              setDraft({ ...draft, instructions: e.target.value })
            }
          />
        </div>
      </div>

      {draft.type === 'story' && (
        <div className="card p-5 sm:p-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
            Discovery scenes, moment-of-choice reflections & outcome keys
          </p>
          {(draft.choices as StoryScene[]).map((scene, sIdx) => (
            <div
              key={sIdx}
              className="rounded-xl border border-ink-200 p-4 space-y-3"
            >
              <input
                className="input text-sm font-medium"
                value={scene.scene}
                placeholder="Scene heading"
                onChange={(e) => {
                  const next = [...(draft.choices as StoryScene[])];
                  next[sIdx] = { ...scene, scene: e.target.value };
                  setDraft({ ...draft, choices: next });
                }}
              />
              <textarea
                className="input text-sm min-h-[72px]"
                value={scene.text}
                placeholder="Scenario text"
                onChange={(e) => {
                  const next = [...(draft.choices as StoryScene[])];
                  next[sIdx] = { ...scene, text: e.target.value };
                  setDraft({ ...draft, choices: next });
                }}
              />
              <div className="space-y-2.5 pl-2 border-l-2 border-lavender-200">
                {scene.options.map((opt, oIdx) => (
                  <div
                    key={oIdx}
                    className="rounded-lg bg-ink-50 p-3 space-y-2 text-xs"
                  >
                    <input
                      className="input text-xs"
                      value={opt.label}
                      placeholder="Choice button label"
                      onChange={(e) => {
                        const next = [...(draft.choices as StoryScene[])];
                        const opts = [...scene.options];
                        opts[oIdx] = { ...opt, label: e.target.value };
                        next[sIdx] = { ...scene, options: opts };
                        setDraft({ ...draft, choices: next });
                      }}
                    />
                    <input
                      className="input text-xs"
                      value={opt.outcome}
                      placeholder="What happened (outcome text)"
                      onChange={(e) => {
                        const next = [...(draft.choices as StoryScene[])];
                        const opts = [...scene.options];
                        opts[oIdx] = { ...opt, outcome: e.target.value };
                        next[sIdx] = { ...scene, options: opts };
                        setDraft({ ...draft, choices: next });
                      }}
                    />
                    <input
                      className="input text-xs"
                      value={(opt.reflectionQuestions ?? []).join(' | ')}
                      placeholder="Reflection questions separated by |"
                      onChange={(e) => {
                        const next = [...(draft.choices as StoryScene[])];
                        const opts = [...scene.options];
                        opts[oIdx] = {
                          ...opt,
                          reflectionQuestions: e.target.value
                            .split('|')
                            .map((q) => q.trim())
                            .filter(Boolean),
                        };
                        next[sIdx] = { ...scene, options: opts };
                        setDraft({ ...draft, choices: next });
                      }}
                    />
                    <select
                      className="input text-xs"
                      value={opt.outcomeKey ?? ''}
                      onChange={(e) => {
                        const next = [...(draft.choices as StoryScene[])];
                        const opts = [...scene.options];
                        opts[oIdx] = { ...opt, outcomeKey: e.target.value };
                        next[sIdx] = { ...scene, options: opts };
                        setDraft({ ...draft, choices: next });
                      }}
                    >
                      <option value="">Default activity practice</option>
                      {outcomeKeys.map((key) => (
                        <option key={key} value={key}>
                          Outcome key: {key}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card p-5 sm:p-6 space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-lavender-600">
          Tags, matching practice & publishing
        </p>
        <div>
          <label className="label" htmlFor="act-tags">
            Outcome tags (comma separated)
          </label>
          <input
            id="act-tags"
            className="input"
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="act-practice">
            Fallback matching practice (optional)
          </label>
          <select
            id="act-practice"
            className="input"
            value={draft.practice_id ?? ''}
            onChange={(e) =>
              setDraft({ ...draft, practice_id: e.target.value || null })
            }
          >
            <option value="">No linked practice</option>
            {practices.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="act-rqs">
            Closing reflection questions (one per line)
          </label>
          <textarea
            id="act-rqs"
            className="input min-h-[84px]"
            value={rqsText}
            onChange={(e) => setRqsText(e.target.value)}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-800 cursor-pointer">
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(e) =>
              setDraft({ ...draft, published: e.target.checked })
            }
            className="h-4 w-4 accent-lavender-600"
          />
          Published in participant library
        </label>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button type="submit" className="btn-primary">
          Save activity
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}

function PracticeEditor({
  practice,
  onSave,
  onCancel,
}: {
  practice: Practice;
  onSave: (practice: Practice) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Practice>(practice);
  const [stepsText, setStepsText] = useState(practice.steps.join('\n'));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) return;
    onSave({
      ...draft,
      name: draft.name.trim(),
      steps: stepsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-ink-900">
          {practice.name ? `Edit: ${practice.name}` : 'New practice'}
        </h1>
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
      </div>

      <div className="card p-5 sm:p-6 space-y-4">
        <div>
          <label className="label" htmlFor="prac-name">
            Name
          </label>
          <input
            id="prac-name"
            className="input"
            required
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="prac-purpose">
            Purpose
          </label>
          <input
            id="prac-purpose"
            className="input"
            value={draft.purpose ?? ''}
            onChange={(e) => setDraft({ ...draft, purpose: e.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="prac-desc">
            Description
          </label>
          <textarea
            id="prac-desc"
            className="input min-h-[76px]"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="prac-when">
            When to use
          </label>
          <textarea
            id="prac-when"
            className="input min-h-[68px]"
            value={draft.when_to_use}
            onChange={(e) => setDraft({ ...draft, when_to_use: e.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="prac-steps">
            Steps (one per line)
          </label>
          <textarea
            id="prac-steps"
            className="input min-h-[110px]"
            value={stepsText}
            onChange={(e) => setStepsText(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="prac-prompt">
            Completion log prompt
          </label>
          <input
            id="prac-prompt"
            className="input"
            value={draft.completion_log_prompt}
            onChange={(e) =>
              setDraft({ ...draft, completion_log_prompt: e.target.value })
            }
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-ink-800 cursor-pointer">
          <input
            type="checkbox"
            checked={!!draft.has_breath_timer}
            onChange={(e) =>
              setDraft({
                ...draft,
                has_breath_timer: e.target.checked,
                exercise_mode: e.target.checked ? 'breath' : 'steps',
              })
            }
            className="h-4 w-4 accent-lavender-600"
          />
          Include interactive 4-4-6 calming-breath guide
        </label>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button type="submit" className="btn-primary">
          Save practice
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
}
