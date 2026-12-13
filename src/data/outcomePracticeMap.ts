import type { OutcomeMapping, Practice } from '../types';

export const INITIAL_OUTCOME_MAPPINGS: Record<string, OutcomeMapping> = {
  exam_freeze_spiral: {
    outcomeKey: 'exam_freeze_spiral',
    outcomeLabel: 'Exam stress & comparison spiral',
    activityContext: 'Exam Night Reset',
    practiceId: '55555555-5555-4555-8555-555555555555',
    reason:
      'A 2-minute calming-breath reset helps quiet the rush before you choose your next study step.',
  },
  exam_cram_overload: {
    outcomeKey: 'exam_cram_overload',
    outcomeLabel: 'Cramming & overload',
    activityContext: 'Exam Night Reset',
    practiceId: '77777777-7777-4777-8777-777777777777',
    reason:
      'Writing one honest, low-pressure line about what matters right now helps narrow overload into one small step.',
  },
  exam_steady_breath: {
    outcomeKey: 'exam_steady_breath',
    outcomeLabel: 'Paused & grounded reset',
    activityContext: 'Exam Night Reset',
    practiceId: '55555555-5555-4555-8555-555555555555',
    reason:
      'Repeat the Calming-Breath Reset (4-4-6) whenever exam tension rises so a brief pause feels familiar.',
  },
  phone_autopilot_scroll: {
    outcomeKey: 'phone_autopilot_scroll',
    outcomeLabel: 'Automatic reach for the phone',
    activityContext: 'The Phone Check Loop',
    practiceId: '66666666-6666-4666-8666-666666666666',
    reason:
      'A 30-second Phone-Use Intention Pause puts one small question between the urge to unlock and mindless scrolling.',
  },
  phone_intention_pause: {
    outcomeKey: 'phone_intention_pause',
    outcomeLabel: 'Paused with a clear intention',
    activityContext: 'The Phone Check Loop',
    practiceId: '66666666-6666-4666-8666-666666666666',
    reason:
      'Naming why you are picking up the phone keeps breaks intentional instead of accidental.',
  },
  phone_nearby_pull: {
    outcomeKey: 'phone_nearby_pull',
    outcomeLabel: 'Nearby screen pulling attention',
    activityContext: 'The Phone Check Loop',
    practiceId: '33333333-3333-4333-8333-333333333333',
    reason:
      'Digital Distraction Reset changes your desk setup so willpower does not have to fight every notification.',
  },
  phone_distance_boundary: {
    outcomeKey: 'phone_distance_boundary',
    outcomeLabel: 'Protected focus boundary',
    activityContext: 'The Phone Check Loop',
    practiceId: '33333333-3333-4333-8333-333333333333',
    reason:
      'Keeping physical distance during a study block makes staying on task much simpler.',
  },
  phone_latenight_loop: {
    outcomeKey: 'phone_latenight_loop',
    outcomeLabel: 'Late-night scrolling loop',
    activityContext: 'The Phone Check Loop',
    practiceId: '66666666-6666-4666-8666-666666666666',
    reason:
      'Setting a clear stopping intention helps you notice when scrolling is filling tiredness rather than resting.',
  },
  phone_wind_down_pause: {
    outcomeKey: 'phone_wind_down_pause',
    outcomeLabel: 'Restful wind-down choice',
    activityContext: 'The Phone Check Loop',
    practiceId: '55555555-5555-4555-8555-555555555555',
    reason:
      'Pairing a charger across the room with four slow breaths helps signal the end of the day.',
  },
  procrastination_tomorrow_trap: {
    outcomeKey: 'procrastination_tomorrow_trap',
    outcomeLabel: 'Postponing until tomorrow',
    activityContext: 'The Procrastination Loop',
    practiceId: '22222222-2222-4222-8222-222222222222',
    reason:
      'The Five-Minute Start Practice lowers the bar so you can begin tonight without needing to finish the whole assignment.',
  },
  procrastination_tiny_start: {
    outcomeKey: 'procrastination_tiny_start',
    outcomeLabel: 'Tiny three-bullet start',
    activityContext: 'The Procrastination Loop',
    practiceId: '22222222-2222-4222-8222-222222222222',
    reason:
      'Lock in that momentum with the Five-Minute Start Practice whenever a blank page feels intimidating.',
  },
  procrastination_avoidance_loop: {
    outcomeKey: 'procrastination_avoidance_loop',
    outcomeLabel: 'Avoidance & heavier anxiety',
    activityContext: 'The Procrastination Loop',
    practiceId: '22222222-2222-4222-8222-222222222222',
    reason:
      'A five-minute timer lets you start gently with full permission to stop after five minutes.',
  },
  procrastination_momentum_shift: {
    outcomeKey: 'procrastination_momentum_shift',
    outcomeLabel: 'Momentum from a 5-minute start',
    activityContext: 'The Procrastination Loop',
    practiceId: '11111111-1111-4111-8111-111111111111',
    reason:
      'Build on that first five minutes with one focused 25-Minute Focus Practice block.',
  },
  procrastination_pressure_sprint: {
    outcomeKey: 'procrastination_pressure_sprint',
    outcomeLabel: 'Last-minute sprint',
    activityContext: 'The Procrastination Loop',
    practiceId: '44444444-4444-4444-8444-444444444444',
    reason:
      'Use the Daily Habit Tracker to spot when last-minute sprints keep repeating.',
  },
  procrastination_calm_finish: {
    outcomeKey: 'procrastination_calm_finish',
    outcomeLabel: 'Calm, focused finish',
    activityContext: 'The Procrastination Loop',
    practiceId: '11111111-1111-4111-8111-111111111111',
    reason:
      'Repeat 25-Minute Focus Practice blocks to make calmer finishes your normal routine.',
  },
  distraction_removed: {
    outcomeKey: 'distraction_removed',
    outcomeLabel: 'Removed distraction proactively',
    activityContext: 'Distraction vs Deep Work',
    practiceId: '33333333-3333-4333-8333-333333333333',
    reason:
      'Make removing friction a quick pre-study habit with the Digital Distraction Reset.',
  },
  distraction_noticed: {
    outcomeKey: 'distraction_noticed',
    outcomeLabel: 'Noticed the pull and returned',
    activityContext: 'Distraction vs Deep Work',
    practiceId: '11111111-1111-4111-8111-111111111111',
    reason:
      'Pairing awareness with a 25-minute timer strengthens your ability to notice urges without acting on them.',
  },
  distraction_gave_in: {
    outcomeKey: 'distraction_gave_in',
    outcomeLabel: 'Gave in to phone or room distraction',
    activityContext: 'Distraction vs Deep Work',
    practiceId: '33333333-3333-4333-8333-333333333333',
    reason:
      'Digital Distraction Reset changes your physical setup so willpower does not have to do all the work.',
  },
  quiz_habit_pattern: {
    outcomeKey: 'quiz_habit_pattern',
    outcomeLabel: 'Daily habit insight',
    activityContext: 'Understanding Your Daily Habits',
    practiceId: '44444444-4444-4444-8444-444444444444',
    reason:
      'Use the Daily Habit Tracker to test one small habit cue in your real week.',
  },
  game_focus_streak: {
    outcomeKey: 'game_focus_streak',
    outcomeLabel: '7-day focus challenge',
    activityContext: 'The 7-Day Focus Challenge',
    practiceId: '11111111-1111-4111-8111-111111111111',
    reason:
      'Keep your focus practice steady with a daily 25-Minute Focus Practice block.',
  },
};

export function resolvePracticeForOutcome(
  outcomeKey: string | undefined,
  outcomeMappings: Record<string, OutcomeMapping>,
  practices: Practice[],
  directPracticeId?: string | null,
  fallbackPracticeId?: string | null
): { practice: Practice | null; mapping: OutcomeMapping | null } {
  const mapping = outcomeKey ? (outcomeMappings[outcomeKey] ?? null) : null;
  const targetId = mapping?.practiceId || directPracticeId || fallbackPracticeId || null;
  const practice = (targetId ? practices.find((p) => p.id === targetId) : null) ?? practices[0] ?? null;
  return { practice, mapping };
}
