import { useState } from 'react';
import { BookOpen, GraduationCap, Heart, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function OnboardingPage() {
  const { nickname, startJourney } = useApp();
  const [nameInput, setNameInput] = useState(nickname);

  return (
    <div className="min-h-screen bg-sand-50 flex flex-col justify-between">
      <header className="mx-auto w-full max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-600 text-white shadow-sm">
            <GraduationCap size={19} />
          </span>
          <span className="font-display font-semibold text-lg text-ink-900 tracking-tight">
            INSPIREMinds
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lavender-100 text-lavender-700 px-4 py-1.5 text-sm font-medium">
              <Sparkles size={15} />
              INSPIREMinds
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.15] text-ink-900">
              Learn. Reflect. <span className="text-lavender-600">Grow.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-ink-600 leading-relaxed">
              Small, science-backed activities that help college students beat
              procrastination, navigate exam pressure, focus deeper and build habits
              that actually stick — five minutes at a time.
            </p>
            <ul className="mt-7 space-y-3 text-ink-700 text-sm sm:text-base">
              {[
                {
                  icon: <Zap size={17} className="text-lavender-500" />,
                  text: 'Choice-based discovery stories, simulations, games and quizzes on real student struggles',
                },
                {
                  icon: <BookOpen size={17} className="text-mist-500" />,
                  text: 'Moment-of-choice reflection prompts and a private journal',
                },
                {
                  icon: <Heart size={17} className="text-sage-500" />,
                  text: 'Everyday self-discovery practices matched to your choices, with your own progress log',
                },
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-ink-100 shadow-sm">
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 sm:p-9">
            <h2 className="text-xl font-semibold text-ink-900">Welcome in</h2>
            <p className="mt-1.5 text-sm text-ink-500 leading-relaxed">
              Add a nickname (optional) or continue as a guest. No sign-up, no email, no
              sensitive information — just a friendly name for your progress.
            </p>
            <label className="label mt-6" htmlFor="nickname">
              Nickname (optional)
            </label>
            <input
              id="nickname"
              className="input"
              placeholder="e.g. Maya, or leave blank"
              value={nameInput}
              maxLength={30}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') startJourney(nameInput);
              }}
            />
            <button
              type="button"
              className="btn-primary w-full mt-5 py-3 text-base"
              onClick={() => startJourney(nameInput)}
            >
              Start my journey
            </button>
            <button
              type="button"
              className="btn-ghost w-full mt-2"
              onClick={() => startJourney('')}
            >
              Continue as guest
            </button>
          </div>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-6 text-center text-xs text-ink-400">
        INSPIREMinds · Everyday self-discovery & habit-building reflection for college
        students — not therapy or medical advice.
      </footer>
    </div>
  );
}
