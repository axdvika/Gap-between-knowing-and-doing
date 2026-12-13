import type { Activity, Practice } from '../types';

const SEED_TIMESTAMP = '2026-12-01T09:00:00.000Z';

export const INITIAL_PRACTICES: Practice[] = [
  {
    id: '55555555-5555-4555-8555-555555555555',
    name: 'Calming-Breath Reset (4-4-6)',
    purpose:
      'Slow down a racing mind in two minutes so you can pick one small next step before studying or an exam.',
    description:
      'A brief breathing pause for moments of exam worry or fear of failure. An everyday self-discovery activity, not therapy or medical advice.',
    steps: [
      'Sit comfortably with both feet on the floor and drop your shoulders.',
      'Inhale gently through your nose for 4 seconds.',
      'Hold softly for 4 seconds without straining.',
      'Exhale slowly for 6 seconds.',
      'Repeat for up to 4 slow cycles, or stop whenever you feel ready.',
    ],
    when_to_use:
      'Use when exam worry spikes, when your mind blanks on a question, or before starting a difficult study session.',
    completion_log_prompt: 'Optional check-in: how did your focus or pace feel right after?',
    follow_up_prompts: [
      'What one tiny study step feels manageable right now?',
      'Did pausing for a breath change how urgent the worry felt?',
    ],
    exercise_mode: 'breath',
    has_breath_timer: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '66666666-6666-4666-8666-666666666666',
    name: 'Phone-Use Intention Pause',
    purpose:
      'Notice automatic phone pickups before unlocking so you choose whether to use your phone on purpose.',
    description:
      'A 30-second phone-use intention check-in. Helps turn autopilot scrolling into a conscious choice — a self-discovery activity, not therapy or medical advice.',
    steps: [
      'Before unlocking or scrolling, pause with your thumb off the screen.',
      'Name in plain words what you are picking up the phone for right now.',
      'Choose a clear boundary (for example: one message, or a 5-minute break).',
      'When that single thing is done, set the phone down and return to what you were doing.',
    ],
    when_to_use:
      'Use when you reach for your phone mid-study without meaning to, or late at night when you want to wind down.',
    completion_log_prompt: 'Optional check-in: what helped you pause or stick to your intention?',
    follow_up_prompts: [
      'Was your phone pickup purposeful or out of habit?',
      'What small cue could remind you to pause next time?',
    ],
    exercise_mode: 'phone-intention',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '77777777-7777-4777-8777-777777777777',
    name: 'One-Line Reset Journalling Prompt',
    purpose:
      'Step back from perfectionism or fear of failure by putting one simple, non-sensitive line on paper.',
    description:
      'A brief journalling prompt pause to untangle stuck thoughts without writing anything private. A self-discovery activity, not therapy or medical advice.',
    steps: [
      'Pick one short prompt that fits this moment.',
      'Write a single honest sentence about your next study step — keep it simple and non-sensitive.',
      'Read it once and choose one tiny action (or skip writing and simply pause).',
    ],
    when_to_use:
      'Use when fear of making mistakes keeps you staring at a blank page or trying to cram everything at once.',
    completion_log_prompt: 'Optional check-in: what small next step felt clearer after pausing?',
    follow_up_prompts: [
      'What is the smallest piece of this topic I can look at for 5 minutes?',
      'What would "good enough for tonight" look like?',
    ],
    exercise_mode: 'journalling',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'Digital Distraction Reset',
    purpose:
      'Reduce phone and notification pull by adjusting your study space so focus takes less effort.',
    description:
      'A short setup routine that clears phone clutter before you begin. An everyday self-discovery habit, not therapy or medical advice.',
    steps: [
      'Turn off non-human notifications for your next study block.',
      'Place your phone out of immediate arm’s reach (bag, drawer, or across the room).',
      'Pick one specific time later to check messages.',
      'Start your study block within 60 seconds.',
    ],
    when_to_use:
      'Use before study sessions when your phone keeps pulling at your attention on the desk.',
    completion_log_prompt: 'Optional check-in: what change to your space helped most?',
    follow_up_prompts: ['Where did you keep your phone during the session?'],
    exercise_mode: 'steps',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Five-Minute Start Practice',
    purpose:
      'Lower the barrier to beginning an intimidating assignment by giving yourself permission to stop after five minutes.',
    description:
      'Commit to trying one avoided task for just five minutes. An everyday self-discovery activity, not therapy or medical advice.',
    steps: [
      'Pick the single task you have been putting off.',
      'Tell yourself you only have to try it for 5 minutes — you can stop after.',
      'Open just the page or file you need.',
      'Start a 5-minute timer, then decide freely whether to continue or stop.',
    ],
    when_to_use:
      'Use when fear of getting it wrong or overwhelm keeps you from taking the first step.',
    completion_log_prompt: 'Optional check-in: did starting for 5 minutes feel easier than expected?',
    follow_up_prompts: ['Did you keep going after five minutes, or pause cleanly?'],
    exercise_mode: 'steps',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: '25-Minute Focus Practice',
    purpose:
      'Build steady attention in one short, single-task study block followed by a real break.',
    description:
      'Work in one undistracted 25-minute block, then take a 5-minute break. An everyday study habit, not medical advice.',
    steps: [
      'Choose one specific task (e.g. read pages 40–55, not "study everything").',
      'Set your phone aside or on Do Not Disturb.',
      'Work only on that task for 25 minutes.',
      'Take a 5-minute break away from your screen when done.',
    ],
    when_to_use:
      'Use when reading or assignments feel scattered and you keep switching tabs.',
    completion_log_prompt: 'Optional check-in: how steady did your attention feel?',
    follow_up_prompts: ['What helped protect your 25-minute block?'],
    exercise_mode: 'steps',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: '44444444-4444-4444-8444-444444444444',
    name: 'Daily Habit Tracker',
    purpose:
      'Notice your real everyday patterns with a simple yes/no check instead of guessing.',
    description:
      'Track one small study or screen habit with a light daily log. A self-discovery exercise, not medical advice.',
    steps: [
      'Choose one small habit to observe (e.g. phone across the room during study).',
      'Mark whether you tried it today — no streak pressure.',
      'Note one brief clue about what helped or got in the way.',
    ],
    when_to_use:
      'Use when you want a gentle, realistic picture of what helps your routine over several days.',
    completion_log_prompt: 'Optional check-in: what shaped your habit most today?',
    follow_up_prompts: ['What one small cue made the habit easier or harder?'],
    exercise_mode: 'steps',
    has_breath_timer: false,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000005',
    title: 'Exam Night Reset',
    journey_topic: 'Fear of failure & exam anxiety',
    stage: 'Experience',
    type: 'story',
    description:
      'Simulated journey on fear of failure and exam anxiety. Make choices in high-pressure study moments, reflect on what drove them, and try a suggested calming or journalling practice.',
    instructions:
      'Read each brief scene and tap what you would do in that moment. Right after each choice, pause for a short reflection before seeing a suggested practice you can try or skip. This is a simulated self-discovery example, not therapy or medical advice.',
    choices: [
      {
        scene: 'Two nights before the exam · 9:15 pm',
        text: 'You open your syllabus and spot four chapters you barely recognize. Your chest tightens and a thought hits: "Everyone else is already miles ahead of me."',
        options: [
          {
            label: 'Check the class group chat to see how stressed everyone else is.',
            outcome:
              'Seeing everyone else panic raises the pressure, and 20 minutes vanish before you read a single line.',
            outcomeKey: 'exam_freeze_spiral',
            practiceId: '55555555-5555-4555-8555-555555555555',
            reflectionQuestions: [
              'What made checking the group chat feel like the instinct in that moment?',
              'When worry or comparison spikes, what could help you pause first?',
            ],
          },
          {
            label: 'Try to cram all four chapters from page one right now without stopping.',
            outcome:
              'You skim fast for 15 minutes, absorb almost nothing, and feel even heavier than before.',
            outcomeKey: 'exam_cram_overload',
            practiceId: '77777777-7777-4777-8777-777777777777',
            reflectionQuestions: [
              'What pushed you toward trying to cover everything at once?',
              'What could help you pick one small, specific starting topic instead?',
            ],
          },
          {
            label: 'Pause for a quick breath reset, then write down just three key topics to cover tonight.',
            outcome:
              'Slowing down for two minutes quiets the noise. Narrowing a wall of work into three topics makes starting feel possible.',
            outcomeKey: 'exam_steady_breath',
            practiceId: '55555555-5555-4555-8555-555555555555',
            reflectionQuestions: [
              'What helped you slow down for two minutes before diving into your notes?',
              'Where else this week could a short pause change how you begin?',
            ],
          },
        ],
      },
      {
        scene: 'Stuck on a practice question · 10:10 pm',
        text: 'Halfway through a practice problem your mind goes blank. A familiar fear of failure pops up: "If I freeze like this during the exam, I am sunk."',
        options: [
          {
            label: 'Close the notebook and scroll in bed so you do not have to feel stuck.',
            outcome:
              'The frustration fades for a few minutes, but the unfinished problem keeps nagging in the background.',
            outcomeKey: 'procrastination_avoidance_loop',
            practiceId: '22222222-2222-4222-8222-222222222222',
            reflectionQuestions: [
              'What feeling were you hoping to step away from when you closed the notebook?',
              'What tiny, low-pressure action could help you stay near the problem next time?',
            ],
          },
          {
            label: 'Take four slow breaths, then jot down just one line of what you do know.',
            outcome:
              'Putting one line on paper breaks the freeze. You still have gaps to check, but fear of getting it wrong is no longer running the show.',
            outcomeKey: 'exam_cram_overload',
            practiceId: '77777777-7777-4777-8777-777777777777',
            reflectionQuestions: [
              'What made writing just one line feel easier than forcing the full answer?',
              'What short reminder could you tell yourself the next time your mind blanks?',
            ],
          },
        ],
      },
      {
        scene: 'Exam morning · 25 minutes before start',
        text: 'Outside the exam hall, friends are firing rapid-fire questions at each other about obscure formulas. Your heart rate picks up.',
        options: [
          {
            label: 'Jump into the rapid-fire quizzing so you do not miss anything.',
            outcome:
              'Hearing unfamiliar details minutes before walking in spikes tension and clouds what you already studied.',
            outcomeKey: 'exam_cram_overload',
            practiceId: '77777777-7777-4777-8777-777777777777',
            reflectionQuestions: [
              'What made joining the last-minute quiz feel hard to resist?',
              'What boundary could help protect your focus in the last 20 minutes before your next exam?',
            ],
          },
          {
            label: 'Step slightly aside, do four slow 4-4-6 breaths, and trust the work you put in.',
            outcome:
              'Your breathing slows and your attention settles. You walk into the room steady instead of scattered.',
            outcomeKey: 'exam_steady_breath',
            practiceId: '55555555-5555-4555-8555-555555555555',
            reflectionQuestions: [
              'What helped you choose a quiet reset instead of last-minute quizzing?',
              'How might you build this brief pre-exam reset into your routine next time?',
            ],
          },
        ],
      },
    ],
    reflection_questions: [
      'Looking back at your choices in this simulated exam scenario, what triggered fear of failure or tension most quickly?',
      'Which moment-of-choice pause felt realistic for you to try before your next test?',
    ],
    outcome_tags: ['exam-anxiety', 'fear-of-failure', 'stress-reset'],
    practice_id: '55555555-5555-4555-8555-555555555555',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000006',
    title: 'The Phone Check Loop',
    journey_topic: 'Phone usage',
    stage: 'Experience',
    type: 'story',
    description:
      'Simulated journey on everyday phone usage. Notice what nudges automatic phone pickups, reflect on what influenced your choice, and try a practical pause or intention-setting practice.',
    instructions:
      'Read each brief scene and tap what you would likely do in that moment. Right after each choice, reflect on what pulled you toward it before seeing a suggested phone-use practice you can try, log, or skip. This is a simulated self-discovery example, not real participant data or medical advice.',
    choices: [
      {
        scene: 'Afternoon study block · 3:40 pm',
        text: 'You finish one dense paragraph of reading. Before you even notice, your hand picks up your phone from the desk and your thumb hovers over the screen.',
        options: [
          {
            label: 'Open social feeds for "just two minutes" to give your brain a break.',
            outcome:
              'Two minutes quietly stretches to eighteen. You return to the paragraph feeling slightly foggy rather than rested.',
            outcomeKey: 'phone_autopilot_scroll',
            practiceId: '66666666-6666-4666-8666-666666666666',
            reflectionQuestions: [
              'What influenced you to unlock the phone right after finishing that paragraph?',
              'Was your mind looking for a real break, or just avoiding the next difficult line?',
            ],
          },
          {
            label: 'Pause for 10 seconds with the screen locked and name what you actually need.',
            outcome:
              'You realise you just needed a sip of water and a stretch. You set the phone back down without opening a single app.',
            outcomeKey: 'phone_intention_pause',
            practiceId: '66666666-6666-4666-8666-666666666666',
            reflectionQuestions: [
              'What helped you pause before unlocking the screen?',
              'How could a quick intention check help during your next study block?',
            ],
          },
        ],
      },
      {
        scene: 'Evening desk setup · 7:15 pm',
        text: 'Your phone sits face-up beside your laptop. Every few minutes the screen lights up with group-chat previews while you try to outline an assignment.',
        options: [
          {
            label: 'Flip it face-down next to your keyboard so you can still check it quickly.',
            outcome:
              'Even face-down, part of your attention keeps wondering who messaged, breaking your flow every few minutes.',
            outcomeKey: 'phone_nearby_pull',
            practiceId: '33333333-3333-4333-8333-333333333333',
            reflectionQuestions: [
              'What made keeping the phone within arm’s reach feel necessary?',
              'What small change to your desk could make checking less automatic?',
            ],
          },
          {
            label: 'Put the phone inside your bag across the room and pick one time later to check.',
            outcome:
              'Once it is out of sight, the urge fades after five minutes and your outline moves noticeably faster.',
            outcomeKey: 'phone_distance_boundary',
            practiceId: '33333333-3333-4333-8333-333333333333',
            reflectionQuestions: [
              'What made putting the phone across the room doable in that moment?',
              'Which study task would benefit most from a 25-minute phone-away block?',
            ],
          },
        ],
      },
      {
        scene: 'Late night · 11:45 pm',
        text: 'You planned to sleep by 11:30, yet you are still scrolling short clips in bed. Your eyes are tired, but stopping feels strangely restless.',
        options: [
          {
            label: 'Keep watching "one last clip" until you feel sleepy enough to drop the phone.',
            outcome:
              'Half an hour slips by past midnight. The bright feed keeps your brain alert even though your body is tired.',
            outcomeKey: 'phone_latenight_loop',
            practiceId: '66666666-6666-4666-8666-666666666666',
            reflectionQuestions: [
              'What made it harder to put the phone down once you were already tired?',
              'What simple wind-down intention could you set before getting into bed?',
            ],
          },
          {
            label: 'Plug the phone in across the room, set an intention to stop for the night, and take four slow breaths.',
            outcome:
              'Stepping away from the screen feels brief and clear. Without the feed in hand, your mind settles within minutes.',
            outcomeKey: 'phone_wind_down_pause',
            practiceId: '55555555-5555-4555-8555-555555555555',
            reflectionQuestions: [
              'What helped you decide that the night’s scrolling was done?',
              'Where could you place your charger tonight to make stopping easier?',
            ],
          },
        ],
      },
    ],
    reflection_questions: [
      'Across this simulated phone-usage scenario, what influenced your phone choices most (boredom, notifications, tiredness, or habit)?',
      'Which brief pause or boundary feels small enough to test once this week?',
    ],
    outcome_tags: ['phone-usage', 'digital-wellbeing', 'focus'],
    practice_id: '66666666-6666-4666-8666-666666666666',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000002',
    title: 'The Procrastination Loop',
    stage: 'Reflect',
    type: 'story',
    description:
      'You are Sam, a second-year student with a marketing report due Friday. Walk through a realistic scenario, make the choices Sam makes, and watch the procrastination loop form — then find the exit.',
    instructions:
      'Read each scene of Sam’s story and choose what Sam does next. After every choice, pause for a short reflection and see the practice linked to that outcome before continuing. There are no perfect answers — the point is to see how each small choice either tightens or loosens the procrastination loop. This is a simulated example.',
    choices: [
      {
        scene: 'Sunday evening',
        text: 'The report was assigned last Monday. It is worth 30% of your grade and due Friday at noon. Right now you are in bed with your laptop open to a blank document titled "marketing_report_final_v1". A group chat pings: someone shared memes.',
        options: [
          {
            label: 'Tell yourself you will start "properly" tomorrow morning, and close the laptop.',
            outcome:
              'Classic tomorrow-trap: the plan feels productive, but no work happened and tomorrow now carries extra pressure.',
            outcomeKey: 'procrastination_tomorrow_trap',
            practiceId: '22222222-2222-4222-8222-222222222222',
            reflectionQuestions: [
              'What made waiting until tomorrow feel like the safer choice?',
              'What tiny step could have lowered the barrier tonight?',
            ],
          },
          {
            label: 'Write three bullet points of what the report needs, then stop for the night.',
            outcome:
              'A tiny start. Uncomfortable, but the task is no longer a blank page — your brain now has a handhold.',
            outcomeKey: 'procrastination_tiny_start',
            practiceId: '22222222-2222-4222-8222-222222222222',
            reflectionQuestions: [
              'What made a three-bullet start feel possible right now?',
              'Where else could stopping after three bullets help you get started?',
            ],
          },
        ],
      },
      {
        scene: 'Wednesday, 8 pm',
        text: 'It is Wednesday. You have opened the document four times today and read the assignment brief twice. You know a lot about the report. You have written one sentence.',
        options: [
          {
            label: 'Watch one episode to reset, you cannot work like this.',
            outcome:
              'The relief is real, but the deadline anxiety grows. Avoidance is now the habit and the task feels heavier each hour.',
            outcomeKey: 'procrastination_avoidance_loop',
            practiceId: '22222222-2222-4222-8222-222222222222',
            reflectionQuestions: [
              'What feeling were you hoping the episode would help you avoid?',
              'What could help you notice avoidance before hitting play?',
            ],
          },
          {
            label: 'Do the Five-Minute Start: just outline section one for 5 minutes.',
            outcome:
              'Five minutes in, the outline exists and you keep going for 40 minutes. Starting was the barrier, not the work.',
            outcomeKey: 'procrastination_momentum_shift',
            practiceId: '11111111-1111-4111-8111-111111111111',
            reflectionQuestions: [
              'What changed once the first five minutes were behind you?',
              'How could you remind yourself of that next time you feel stuck?',
            ],
          },
        ],
      },
      {
        scene: 'Friday, 10 am',
        text: 'Two hours left. You have a draft. A friend invites you to lunch before the noon deadline.',
        options: [
          {
            label: 'Go to lunch, you work better under pressure anyway.',
            outcome:
              'You submit with 15 minutes to spare after a stressful sprint. It worked this time — but notice what it cost in stress and sleep.',
            outcomeKey: 'procrastination_pressure_sprint',
            practiceId: '44444444-4444-4444-8444-444444444444',
            reflectionQuestions: [
              'What did the pressure help you do, and what did it cost you?',
              'What would finishing two hours earlier make possible?',
            ],
          },
          {
            label: 'Suggest lunch after the deadline; spend 90 focused minutes finishing and reviewing.',
            outcome:
              'A calmer finish and a quick review pass. Deadline met without the adrenaline tax.',
            outcomeKey: 'procrastination_calm_finish',
            practiceId: '11111111-1111-4111-8111-111111111111',
            reflectionQuestions: [
              'Which part of creating a calmer finish could you repeat next time?',
              'What helped you protect those last 90 minutes?',
            ],
          },
        ],
      },
    ],
    reflection_questions: [
      'At which moment in Sam’s story did you recognise yourself most?',
      'What is the real cost of the "I work better under pressure" belief for you?',
      'What is the smallest possible first step for a task you are avoiding right now?',
    ],
    outcome_tags: ['procrastination', 'motivation', 'self-awareness'],
    practice_id: '22222222-2222-4222-8222-222222222222',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000003',
    title: 'Distraction vs Deep Work',
    stage: 'Experience',
    type: 'simulation',
    description:
      'A study-environment simulator. Choose a study setting, face realistic distraction events, and pick your response — then compare the focus cost of each combination.',
    instructions:
      'Pick a study environment, then respond to distraction events as they appear. Each choice affects your simulated focus level. After your responses, pause for a short reflection before seeing the mapped practice. Responses are simulated estimates for reflection, not measurements of your real behaviour. This is a simulated example.',
    choices: [
      {
        setting: 'The library desk',
        distractions: [
          'A friend sits down across from you and starts chatting',
          "Someone's phone plays a video on loop",
          'A notification banner appears on your laptop',
        ],
        deep_work_potential: 'High — few distractions by default, but social pull is strong.',
      },
      {
        setting: 'Your dorm room',
        distractions: [
          'Your bed is two steps away',
          'A roommate is watching videos with the volume up',
          'Your phone lights up with 6 messages',
        ],
        deep_work_potential: 'Low by default — comfort and people pull at you constantly.',
      },
      {
        setting: 'A coffee shop',
        distractions: [
          'Background music with lyrics',
          'A long queue at the counter tempts a break',
          'Unreliable Wi-Fi tempts app-switching',
        ],
        deep_work_potential:
          'Medium — steady noise you can adapt to, but many micro-invitations to stop.',
      },
    ],
    reflection_questions: [
      'Which environment gave you the best simulated focus, and why?',
      'Which distraction response was hardest to choose, even though it was the smart one?',
      'What is one physical change you could make to your real study space this week?',
    ],
    outcome_tags: ['digital-wellbeing', 'focus', 'study-habits'],
    practice_id: '33333333-3333-4333-8333-333333333333',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000004',
    title: 'Understanding Your Daily Habits',
    stage: 'Learn',
    type: 'quiz',
    description:
      'A five-question quiz about the science of everyday student habits — time, attention, phone use and sleep. See what you know and pick up one idea to test this week.',
    instructions:
      'Answer the five questions. Each question has one best answer and a short explanation appears after you respond. Your score is for your own reflection only. This is a simulated example.',
    choices: [
      {
        question:
          'You have 3 hours free and a lot to study. What does research on planning suggest you do first?',
        options: [
          { label: 'Decide in advance exactly which task each hour is for', isCorrect: true },
          { label: 'Start with whatever feels most interesting in the moment', isCorrect: false },
          { label: 'Make a long list of everything you could possibly do', isCorrect: false },
          { label: 'Wait until you feel more motivated', isCorrect: false },
        ],
        explanation:
          'Implementation intentions — deciding when and where each task happens — reliably beat to-do lists and waiting for motivation.',
      },
      {
        question: 'Which study strategy is generally the most effective for long-term learning?',
        options: [
          { label: 'Re-reading your notes until they feel familiar', isCorrect: false },
          { label: 'Highlighting the important parts in colour', isCorrect: false },
          { label: 'Testing yourself on the material (retrieval practice)', isCorrect: true },
          { label: 'Studying one subject for many hours in a row', isCorrect: false },
        ],
        explanation:
          'Retrieval practice (self-testing) feels harder but produces much stronger memory than passive re-reading or highlighting.',
      },
      {
        question: 'You keep checking your phone while studying. Which change is most likely to help?',
        options: [
          { label: 'Promise yourself to use more willpower next time', isCorrect: false },
          { label: 'Put the phone in another room or a drawer during study blocks', isCorrect: true },
          { label: 'Keep it face-down on the desk but on silent', isCorrect: false },
          { label: 'Switch to studying on the phone instead', isCorrect: false },
        ],
        explanation:
          'Physical distance beats willpower: research shows the mere presence of a nearby phone reduces available attention, even when you ignore it.',
      },
      {
        question: 'The night before an exam, which is the better use of your time?',
        options: [
          { label: 'Review key concepts, then stop and sleep 7-8 hours', isCorrect: true },
          { label: 'Stay up all night to cover everything one more time', isCorrect: false },
          { label: 'Learn brand-new topics you skipped during the semester', isCorrect: false },
          { label: 'Drink coffee at midnight to double your study hours', isCorrect: false },
        ],
        explanation:
          'Sleep consolidates memory; an all-nighter trades the best memory-building tool you have for a few extra hours of tired reading.',
      },
      {
        question: 'You want to build a daily study habit. Which approach fits how habits actually form?',
        options: [
          { label: 'Commit to 3 hours every day from tomorrow, forever', isCorrect: false },
          {
            label: 'Attach 20 minutes of study to an existing daily moment (e.g. right after lunch)',
            isCorrect: true,
          },
          { label: 'Wait until your schedule magically becomes less busy', isCorrect: false },
          { label: 'Only study when you feel inspired', isCorrect: false },
        ],
        explanation:
          'Habit stacking — anchoring a small new habit to something you already do every day — is far more reliable than big resolutions.',
      },
    ],
    reflection_questions: [
      'Which explanation surprised you the most?',
      'Which idea from the quiz could you test in your own routine this week?',
      'Where does your time actually go on a typical day — and is that where you want it to go?',
    ],
    outcome_tags: ['time-management', 'study-habits', 'digital-wellbeing'],
    practice_id: '44444444-4444-4444-8444-444444444444',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
  {
    id: 'aaaaaaaa-0000-4000-8000-000000000001',
    title: 'The 7-Day Focus Challenge',
    stage: 'Apply',
    type: 'game',
    description:
      'A week-long game where each day you complete one small focus mission and earn points. Build your concentration like a muscle — one rep at a time.',
    instructions:
      'Read each day’s mission and rate honestly whether you completed it (Done / Partially / Not yet). You earn 10 points for Done, 5 for Partially. There is no failing score — the goal is to notice your pattern across the week. This is a simulated example you can replay.',
    choices: [
      {
        day: 1,
        title: 'The Clean Desk Mission',
        points: 10,
        description:
          'Clear your study surface completely before your next session. Everything you do not need goes into a drawer.',
      },
      {
        day: 2,
        title: 'The Phone Exile',
        points: 10,
        description:
          'Put your phone in another room for one 25-minute study block. Yes, actually another room.',
      },
      {
        day: 3,
        title: 'One-Tab Tuesday',
        points: 10,
        description:
          'Study with only the tabs you need open. Every extra tab is a door your attention can escape through.',
      },
      {
        day: 4,
        title: 'The Timer Duel',
        points: 10,
        description:
          'Set a 25-minute timer and race it: how much of one task can you finish before it rings?',
      },
      {
        day: 5,
        title: 'The Distraction Ledger',
        points: 10,
        description:
          'Every time you feel the urge to check something, jot a tally on paper instead of acting on it. Count your tallies at the end.',
      },
      {
        day: 6,
        title: 'The Warm-Up Ritual',
        points: 10,
        description:
          'Before studying, do the same 3-step ritual (water, desk clear, timer set). Same order, every time.',
      },
      {
        day: 7,
        title: 'The Boss Level',
        points: 15,
        description:
          'Two 25-minute deep focus blocks back to back with one break between. Your final challenge of the week.',
      },
    ],
    reflection_questions: [
      'Which day’s mission was hardest, and what does that tell you about your attention?',
      'After a focused session, what did you notice about the quality of your work?',
      'What one change from this week will you keep for next week?',
    ],
    outcome_tags: ['focus', 'study-habits', 'self-awareness'],
    practice_id: '11111111-1111-4111-8111-111111111111',
    published: true,
    is_sample: true,
    created_at: SEED_TIMESTAMP,
    updated_at: SEED_TIMESTAMP,
  },
];
