import { Info, Repeat } from 'lucide-react';
import { PracticeGuidedCard } from '../components/PracticeGuidedCard';
import { EmptyState } from '../components/ui';
import { useApp } from '../context/AppContext';

export function PracticesPage() {
  const { practices, navigate } = useApp();

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-ink-900">
            My Practices
          </h1>
          <p className="mt-1 text-sm sm:text-base text-ink-500">
            Short, repeatable self-discovery practices you can start, pause, skip,
            or log anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('progress')}
          className="btn-secondary text-xs sm:text-sm"
        >
          View progress log
        </button>
      </div>

      <div className="rounded-xl bg-mist-50 border border-mist-100 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-ink-600 leading-relaxed">
        <Info size={16} className="text-mist-600 shrink-0 mt-0.5" />
        <span>
          These practices are everyday self-discovery activities and study skills —
          they are not therapy, diagnosis, or medical advice. You can skip or stop
          any exercise whenever you want.
        </span>
      </div>

      {practices.length === 0 ? (
        <EmptyState
          icon={<Repeat size={22} />}
          title="No practices available yet"
          hint="An admin can create practices in the Admin Dashboard."
        />
      ) : (
        <div className="space-y-5">
          {practices.map((practice) => (
            <section key={practice.id}>
              <PracticeGuidedCard practice={practice} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
