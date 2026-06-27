// ============================================================
// WORKOUT DATA — 3-Month Hybrid Training Manual
// Source: Complete manual data, no invention
// ============================================================

export const PHASES = [
  {
    id: 1,
    name: "Foundation Building",
    weeks: [1, 2, 3, 4],
    deloadWeek: 4,
    rpe: "7–8",
    objective: "Establish movement quality and body awareness before loading heavily.",
    objectives: [
      "Establish movement quality and body awareness before loading heavily",
      "Build daily handstand wall practice — target 60 sec cumulative hold per session",
      "Develop L-sit hold from 10 seconds to 20+ seconds unbroken",
      "Increase pull-ups from 7 to 10–12 strict full-range repetitions",
      "Prime overhead pressing strength as the base for shoulder development",
      "Activate the upper chest through consistent incline pressing and cable isolation",
      "Build a bulletproof core that supports both gym lifts and calisthenics skills",
      "Develop grip strength and wrist conditioning for handstand and bar work"
    ],
    benchmarks: [
      { metric: "Strict Pull-ups", start: "7 reps", target: "10–12 strict reps" },
      { metric: "Strict Push-ups", start: "25 reps", target: "30–35 reps" },
      { metric: "Handstand (Wall-facing)", start: "2–3 sec free", target: "20–30 sec wall hold, controlled breath" },
      { metric: "L-sit Hold", start: "10 seconds", target: "20–25 seconds" },
      { metric: "Dead Hang", start: "Unknown", target: "60 seconds" },
      { metric: "Overhead Press (Barbell)", start: "Assess Week 1", target: "+5 kg on working weight" },
      { metric: "Incline Barbell Press", start: "Assess Week 1", target: "+5–7.5 kg on working weight" },
      { metric: "Core RKC Plank", start: "Unknown", target: "45–60 sec with quality" }
    ]
  },
  {
    id: 2,
    name: "Strength & Skill Acceleration",
    weeks: [5, 6, 7, 8],
    deloadWeek: 8,
    rpe: "8–9",
    objective: "Load increases across all main lifts — this is the primary hypertrophy block.",
    objectives: [
      "Load increases across all main lifts — primary hypertrophy block",
      "Transition from wall handstand to freestanding balance practice",
      "Reach 15+ strict pull-ups; begin explosive (kipping/chest-to-bar) training",
      "Begin HSPU progressions: pike push-up to decline pike push-up to wall HSPU",
      "L-sit hold reaches 30+ seconds; begin L-sit to tuck lever transitions",
      "Shoulder volume increases — add rear delt and lateral raise frequency",
      "Upper chest emphasis: weighted incline work becomes primary movement",
      "Core strength visibly improves — dragon flag negatives introduced"
    ],
    benchmarks: [
      { metric: "Strict Pull-ups", start: "10–12 reps", target: "14–16 reps" },
      { metric: "Weighted Pull-ups", start: "Bodyweight only", target: "BW + 5–10 kg x 5–6 reps" },
      { metric: "Freestanding Handstand", start: "N/A", target: "5–10 sec consistent balance" },
      { metric: "L-sit Hold", start: "20–25 sec", target: "30–35 seconds" },
      { metric: "Pike Push-up (Decline)", start: "8–10 reps", target: "12–15 reps full ROM" },
      { metric: "Wall HSPU", start: "N/A", target: "First 3–5 reps" },
      { metric: "Overhead Press Base", start: "+5kg", target: "Additional +5 kg (total +10 from start)" },
      { metric: "Explosive Pull-up", start: "N/A", target: "5 reps controlled" }
    ]
  },
  {
    id: 3,
    name: "Peak Performance & Aesthetic Finish",
    weeks: [9, 10, 11, 12],
    deloadWeek: 12,
    rpe: "8–9, peaking 9–9.5",
    objective: "Consolidate all strength gains — final push on compound lift maxes.",
    objectives: [
      "Consolidate all strength gains — final push on compound lift maxes",
      "Hold freestanding handstand for 20–30+ seconds consistently",
      "Achieve first muscle-up (or get within 1–2 training sessions)",
      "Wall HSPU progresses to 8–10 reps; negative HSPU from full overhead",
      "Physique at its best — lean muscle visible, shoulder caps pronounced",
      "Core: front lever tuck hold and advanced dragon flag work begins",
      "Weighted pull-up strength solidified for long-term muscle-up foundation",
      "Program foundations set for next 3-month cycle (Front Lever, Planche entry)"
    ],
    benchmarks: [
      { metric: "Strict Pull-ups", start: "14–16 reps", target: "18–20 reps OR weighted" },
      { metric: "Muscle-up", start: "Not yet", target: "First muscle-up (bar)" },
      { metric: "Freestanding Handstand", start: "5–10 sec", target: "20–30+ seconds" },
      { metric: "Wall HSPU", start: "3–5 reps", target: "8–10 reps full ROM" },
      { metric: "L-sit", start: "30–35 sec", target: "40+ sec; tuck lever entry" },
      { metric: "Overhead Press", start: "Base +10kg", target: "Base +15–17.5 kg total" },
      { metric: "Incline Press", start: "Base", target: "Visible upper chest separation" },
      { metric: "Body Composition", start: "Starting point", target: "Visible ab outline, shoulder caps prominent" }
    ]
  }
];

export const WEEK_TYPES = {
  NORMAL: 'normal',
  DELOAD: 'deload'
};

export const getWeekType = (weekNum) => {
  if ([4, 8, 12].includes(weekNum)) return WEEK_TYPES.DELOAD;
  return WEEK_TYPES.NORMAL;
};

export const getPhaseForWeek = (weekNum) => {
  if (weekNum <= 4) return 1;
  if (weekNum <= 8) return 2;
  return 3;
};

// ============================================================
// DAILY WORKOUT DATA
// ============================================================

export const DAYS = [
  {
    id: 'monday',
    label: 'Monday',
    shortLabel: 'MON',
    sessionName: 'Push A',
    focus: 'Upper Chest, Shoulders, Triceps',
    location: 'Gym',
    icon: '🏋️',
    warmup: {
      duration: '12–15 min',
      exercises: [
        { id: 'w1', name: 'Light cardio (rowing / treadmill)', detail: '5 minutes, moderate pace', purpose: 'Elevate heart rate, warm tissue' },
        { id: 'w2', name: 'Arm circles (forward + backward)', detail: '15 reps each direction', purpose: 'Shoulder joint lubrication' },
        { id: 'w3', name: 'Band pull-aparts', detail: '2 × 20 reps', purpose: 'Rear delt activation, shoulder prep' },
        { id: 'w4', name: 'Wall slides', detail: '2 × 10 reps, slow', purpose: 'Scapular mobility, shoulder alignment' },
        { id: 'w5', name: 'Pike push-up warmup', detail: '2 × 8 reps', purpose: 'Prime pressing muscles without load' },
        { id: 'w6', name: 'Cat-cow + thoracic rotation', detail: '10 reps each', purpose: 'Thoracic spine mobility for pressing' },
        { id: 'w7', name: 'Wrist circles + wrist stretches', detail: '60 seconds', purpose: 'Wrist prep for all pushing' }
      ]
    },
    mainWorkout: [
      {
        group: 'A',
        exercises: [
          {
            id: 'mon_a1',
            label: 'A1',
            name: 'Incline Barbell Bench Press',
            detail: '30–45° incline',
            tag: 'PRIMARY UPPER CHEST BUILDER',
            sets: 4, repsMin: 6, repsMax: 8,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 8, rir: 2,
            progression: 'Hit 8 reps on all 4 sets at same weight → add 2.5 kg next week',
            phase2: 'Add 1 additional working set (5 sets). Introduce Incline DB Flyes as superset.',
            phase3: 'Becomes primary heavy movement (4×4–6 with peak weight).'
          },
          {
            id: 'mon_a2',
            label: 'A2',
            name: 'Overhead Barbell Press',
            detail: 'Standing strict',
            tag: 'PRIMARY SHOULDER BUILDER',
            sets: 4, repsMin: 6, repsMax: 8,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 8, rir: 2,
            progression: 'Hit 8 reps on all 4 sets → add 2.5 kg next session',
            phase2: 'Continue heavy loading. Increase to RPE 8–9.',
            phase3: 'Competition-style 5×3–5.'
          }
        ]
      },
      {
        group: 'B',
        exercises: [
          {
            id: 'mon_b1',
            label: 'B1',
            name: 'Cable Upper-Chest Fly',
            detail: 'Low cable, incline angle',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7, rir: 3,
            progression: 'Hit 15 reps with control → increase by 2.5 kg',
            phase2: 'Superset with Incline DB Flyes. Minimal rest.',
            phase3: 'Superset B1/B2 with minimal rest.'
          },
          {
            id: 'mon_b2',
            label: 'B2',
            name: 'Lateral Dumbbell Raise',
            detail: 'Strict, no swinging',
            sets: 4, repsMin: 12, repsMax: 15,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7, rir: 3,
            progression: 'Hit 15 reps clean → move up 2 kg each side',
            phase2: 'Increase to 5 sets.',
            phase3: 'Cable lateral raises replace DB raises on alternate weeks for constant tension.'
          }
        ]
      },
      {
        group: 'C',
        exercises: [
          {
            id: 'mon_c1',
            label: 'C1',
            name: 'Close-Grip Bench Press or Bar Dips',
            sets: 3, repsMin: 8, repsMax: 10,
            tempo: '3-0-2-1', rest: '2 min',
            rpe: 8, rir: 2,
            progression: 'Hit 10 reps → add weight (dips: add 2.5 kg)',
            phase2: 'RPE increases to 8–9.',
            phase3: 'Maintain as tricep compound.'
          },
          {
            id: 'mon_c2',
            label: 'C2',
            name: 'Front Dumbbell Raise',
            detail: 'Alternate arms, controlled',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7, rir: 3,
            progression: 'Hit 12 clean reps each side → next DB weight',
            phase2: 'Add seated Arnold Press as 5th shoulder movement.',
            phase3: 'Continue with higher intensity.'
          }
        ]
      },
      {
        group: 'D',
        exercises: [
          {
            id: 'mon_d1',
            label: 'D1',
            name: 'Tricep Rope Pushdown',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '2-0-2-1', rest: '75 sec',
            rpe: 7, rir: 3,
            progression: 'Hit 15 → increase stack by 2.5 kg'
          },
          {
            id: 'mon_d2',
            label: 'D2',
            name: 'Overhead DB Tricep Extension',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-0-2-1', rest: '75 sec',
            rpe: 7, rir: 3,
            progression: 'Hit 12 → add 2 kg'
          }
        ]
      }
    ],
    cooldown: [
      'Chest doorway stretch × 60 sec each side',
      'Overhead tricep stretch × 30 sec',
      'Cross-body shoulder stretch × 30 sec',
      "Child's pose × 60 sec",
      'Wrist extensor stretch × 30 sec each wrist'
    ]
  },
  {
    id: 'tuesday',
    label: 'Tuesday',
    shortLabel: 'TUE',
    sessionName: 'Pull A',
    focus: 'Back, Biceps, Pull-up Strength',
    location: 'Gym + Outdoor',
    icon: '💪',
    warmup: {
      duration: '10–12 min',
      exercises: [
        { id: 'w1', name: 'Dead hang from pull-up bar', detail: '2 × 30 seconds', purpose: 'Decompress spine, grip activation' },
        { id: 'w2', name: 'Scapular pull-ups', detail: '2 × 10 reps slow', purpose: 'Activate lower traps and serratus' },
        { id: 'w3', name: 'Band-assisted pull-up or negative hang', detail: '2 × 5 reps, 5 sec negative', purpose: 'Prime lat tissue before loading' },
        { id: 'w4', name: 'Thoracic cat-cow on floor', detail: '10 reps controlled', purpose: 'Open thoracic spine for rows' },
        { id: 'w5', name: 'Face pulls with band/cable (light)', detail: '2 × 15 reps', purpose: 'Warm up rotator cuff' },
        { id: 'w6', name: 'Bicep curls (very light)', detail: '1 × 15 reps', purpose: 'Elbow joint preparation' }
      ]
    },
    skillWork: {
      label: 'Calisthenics Pull Skill',
      location: 'Outdoors FIRST — before entering gym',
      note: 'Do this BEFORE entering the gym. Begin at outdoor pull-up bar while fresh.',
      exercises: [
        {
          id: 's1', label: 'S1',
          name: 'Strict Pull-ups',
          detail: '5 × near-max (leave 1–2 in tank)',
          rest: '3 min',
          notes: 'Full hang to chin over bar. No kipping. Count every session.'
        },
        {
          id: 's2', label: 'S2',
          name: 'Dead Hang',
          detail: '3 × max time',
          rest: '90 sec',
          notes: 'Build to 60-second hang by end Phase 1.'
        },
        {
          id: 's3', label: 'S3',
          name: 'Scapular Pull-ups',
          detail: '3 × 10 slow',
          rest: '60 sec',
          notes: 'Protract/retract only. Foundation for back width.'
        }
      ]
    },
    mainWorkout: [
      {
        group: 'A',
        exercises: [
          {
            id: 'tue_a1',
            label: 'A1',
            name: 'Weighted Pull-up or Lat Pulldown',
            detail: 'Phase 1: Lat Pulldown if <10 BW pull-ups',
            sets: 4, repsMin: 6, repsMax: 8,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 8,
            progression: 'Hit 8 on all sets → +2.5 kg',
            phase2: 'Replace Lat Pulldown with Weighted Pull-ups (BW + 5 kg). Add Chest-to-Bar Pull-up attempt sets.',
            phase3: 'Full weighted pull-up focus. Add explosive pull-up sets.'
          },
          {
            id: 'tue_a2',
            label: 'A2',
            name: 'Barbell Bent-Over Row',
            detail: 'Overhand, 45° torso',
            sets: 4, repsMin: 6, repsMax: 8,
            tempo: '3-1-2-0', rest: '3 min',
            rpe: 8,
            progression: 'Hit 8 on all sets → +2.5–5 kg',
            phase2: 'Increase Row frequency.',
            phase3: 'Bent-over row peaks.'
          }
        ]
      },
      {
        group: 'B',
        exercises: [
          {
            id: 'tue_b1',
            label: 'B1',
            name: 'Seated Cable Row',
            detail: 'V-bar, full stretch',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-1-2-1', rest: '2 min',
            rpe: 7,
            progression: 'Hit 12 → +5 lb / 2.5 kg'
          },
          {
            id: 'tue_b2',
            label: 'B2',
            name: 'Single-Arm DB Row',
            detail: 'Knee on bench',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-0-2-1', rest: '2 min',
            rpe: 8,
            progression: 'Hit 12 each side → +2 kg'
          }
        ]
      },
      {
        group: 'C',
        exercises: [
          {
            id: 'tue_c1',
            label: 'C1',
            name: 'Face Pull (Cable, rope)',
            detail: 'Rear delt + rotator cuff',
            sets: 4, repsMin: 15, repsMax: 20,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 20 → increase weight'
          },
          {
            id: 'tue_c2',
            label: 'C2',
            name: 'Barbell or DB Curl',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-0-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 12 → +2.5 kg',
            phase2: 'Introduce Bayesian Curls for peak bicep work.',
            phase3: 'Maintain.'
          }
        ]
      },
      {
        group: 'D',
        exercises: [
          {
            id: 'tue_d1',
            label: 'D1',
            name: 'Hammer Curl',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '2-0-2-1', rest: '75 sec',
            rpe: 7,
            progression: 'Hit 12 → +2 kg'
          },
          {
            id: 'tue_d2',
            label: 'D2',
            name: 'Reverse Curl (bar)',
            sets: 2, repsMin: 12, repsMax: 15,
            tempo: '2-0-2-1', rest: '60 sec',
            rpe: 6,
            progression: 'Forearm strength — progress slowly'
          }
        ]
      }
    ],
    cooldown: [
      'Lat stretch (doorway or band) × 60 sec each',
      "Child's pose × 60 sec",
      'Bicep wall stretch × 30 sec each',
      'Thoracic foam roll × 60 sec'
    ]
  },
  {
    id: 'wednesday',
    label: 'Wednesday',
    shortLabel: 'WED',
    sessionName: 'Skill + Core',
    focus: 'Handstand, L-sit, Core Strength',
    location: 'Outdoor / Gym',
    icon: '🤸',
    note: 'Most technically important session of the week. Skill practice requires full neurological freshness. NO heavy gym work this day.',
    warmup: {
      duration: '10 min',
      exercises: [
        { id: 'w1', name: 'Joint rotations (neck → ankles, full body)', detail: '3 minutes', purpose: 'Full body awakening' },
        { id: 'w2', name: 'Hindu push-ups', detail: '2 × 10 reps', purpose: 'Shoulder girdle + thoracic warm-up' },
        { id: 'w3', name: 'Bear crawl (10m forward, 10m back)', detail: '3 sets', purpose: 'Wrist loading prep, shoulder stability' },
        { id: 'w4', name: 'Hollow body hold on floor', detail: '2 × 20 seconds', purpose: 'Core activation for handstand' },
        { id: 'w5', name: 'Wrist circles + wrist push-ups', detail: '90 seconds', purpose: 'Critical wrist prep for handstand loading' },
        { id: 'w6', name: 'Cat-cow + spinal wave', detail: '10 reps', purpose: 'Spine segmental control' }
      ]
    },
    skillBlocks: [
      {
        id: 'handstand',
        label: 'Handstand Skill Block',
        duration: '25–30 min',
        cues: 'Fingers spread wide, push floor away (active shoulders), squeeze glutes and core, point toes, gaze slightly forward. A handstand is an ACTIVE skill — every muscle must be engaged.',
        exercises: [
          {
            id: 'h1', label: 'H1',
            name: 'Wall Handstand (chest to wall)',
            detail: '5–8 × 30 sec holds',
            rest: '45–60 sec',
            notes: 'Active shoulders — push floor away. Focus: straight line, squeeze glutes, pointed toes.'
          },
          {
            id: 'h2', label: 'H2',
            name: 'Kick-up practice to wall',
            detail: '10 kick-ups, 30 sec between',
            rest: '30 sec between',
            notes: 'Learn to find the wall without crashing. Each rep counts. Controlled entry, controlled exit.'
          },
          {
            id: 'h3', label: 'H3',
            name: 'Freestanding kick-up attempts',
            detail: '10–15 attempts',
            rest: '45 sec',
            notes: 'Extend duration. Focus on where eyes look: slightly forward, not at hands.'
          },
          {
            id: 'h4', label: 'H4',
            name: 'Wall walks',
            detail: '3 × 5 walks',
            rest: '2 min',
            notes: 'Push-up position → walk up wall → walk down. Builds inversion comfort. Crucial for HSPU prep.'
          },
          {
            id: 'h5', label: 'H5',
            name: 'Chest-to-wall timed hold (MAX EFFORT)',
            detail: '1 max effort hold',
            rest: 'Full recovery',
            notes: 'Track this number every Wednesday. This is your primary progress metric.'
          }
        ]
      },
      {
        id: 'lsit',
        label: 'L-Sit Skill Block',
        duration: '15 min',
        exercises: [
          {
            id: 'l1', label: 'L1',
            name: 'Tuck L-sit on parallettes',
            detail: '5 × max hold',
            rest: '60 sec',
            notes: 'Build to 20 sec per attempt in Phase 1. Both legs tucked.'
          },
          {
            id: 'l2', label: 'L2',
            name: 'Single-leg extension from tuck',
            detail: '3 × 5 each leg (5 sec hold each)',
            rest: '60 sec',
            notes: 'Trains hip flexor recruitment needed for full L-sit. One leg out, one tucked.'
          },
          {
            id: 'l3', label: 'L3',
            name: 'Full L-sit attempt',
            detail: '5 × max hold',
            rest: '90 sec',
            notes: 'Time every set. Any hold counts. Build the neural pattern. Both legs extended.'
          },
          {
            id: 'l4', label: 'L4',
            name: 'L-sit compression drill',
            detail: '3 × 10 pulses',
            rest: '60 sec',
            notes: 'Hold top position, pulse legs up. Builds hip flexor and core endurance simultaneously.'
          }
        ]
      }
    ],
    mainWorkout: [
      {
        group: 'Core',
        exercises: [
          {
            id: 'wed_c1', label: 'C1',
            name: 'Hollow Body Hold',
            detail: 'Arms overhead, lower back flat',
            sets: 4, repsMin: 20, repsMax: 30,
            tempo: 'Hold', rest: '60 sec',
            rpe: 7,
            progression: 'Progress time each week',
            notes: 'Foundation of handstand and lever work.'
          },
          {
            id: 'wed_c2', label: 'C2',
            name: 'Hanging Knee Raises',
            detail: 'Full hang, controlled',
            sets: 4, repsMin: 12, repsMax: 15,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Phase 2: straight leg raises. Phase 3: toes to bar.'
          },
          {
            id: 'wed_c3', label: 'C3',
            name: 'Ab Wheel Rollout',
            detail: 'From knees in Phase 1',
            sets: 3, repsMin: 8, repsMax: 12,
            tempo: '3-0-2-0', rest: '2 min',
            rpe: 7,
            progression: 'One of the best core exercises. Control the return.'
          },
          {
            id: 'wed_c4', label: 'C4',
            name: 'Side Plank',
            detail: 'Elbow or full arm',
            sets: 3, repsMin: 30, repsMax: 45,
            tempo: 'Hold', rest: '60 sec',
            rpe: 7,
            progression: 'Oblique and anti-lateral stability — key for handstand alignment.',
            notes: '30–45 sec each side'
          },
          {
            id: 'wed_c5', label: 'C5',
            name: 'Dragon Flag Negative',
            detail: 'Bench — lower down only (5-sec lower)',
            sets: 3, repsMin: 3, repsMax: 5,
            tempo: '5-sec lower', rest: '2 min',
            rpe: 8,
            progression: 'Phase 3: full dragon flag. Lower as slowly as possible.'
          },
          {
            id: 'wed_c6', label: 'C6',
            name: 'RKC Plank',
            detail: 'Maximum tension, 10-sec bursts',
            sets: 3, repsMin: 10, repsMax: 20,
            tempo: 'Hold', rest: '60 sec',
            rpe: 8,
            notes: 'Squeeze every muscle. Not a relaxed plank. Far more effective.'
          }
        ]
      }
    ],
    cooldown: [
      'Seated forward fold × 60 sec',
      'Pigeon pose × 60 sec each',
      'Cobra stretch × 30 sec',
      'Wrist flexor stretch × 30 sec each'
    ]
  },
  {
    id: 'thursday',
    label: 'Thursday',
    shortLabel: 'THU',
    sessionName: 'Legs + Abs',
    focus: 'Quads, Hamstrings, Glutes, Core',
    location: 'Gym',
    icon: '🦵',
    warmup: {
      duration: '10–12 min',
      exercises: [
        { id: 'w1', name: 'Stationary bike or row machine', detail: '5 min moderate', purpose: 'Lower body circulation, hip prep' },
        { id: 'w2', name: 'Hip circle mobilisation (lying glute bridge variation)', detail: '2 × 10 each direction', purpose: 'Hip joint lubrication' },
        { id: 'w3', name: 'Bodyweight squat (slow and deep)', detail: '2 × 15 reps', purpose: 'Pattern practice, ankle mobility' },
        { id: 'w4', name: 'Walking lunges', detail: '1 × 20 steps', purpose: 'Hip flexor activation, knee tracking' },
        { id: 'w5', name: 'Leg swings (forward/back + lateral)', detail: '10 each direction per leg', purpose: 'Hamstring and hip flexor prep' },
        { id: 'w6', name: 'Romanian Deadlift (empty bar)', detail: '2 × 10 reps', purpose: 'Hamstring neural prep' }
      ]
    },
    mainWorkout: [
      {
        group: 'A',
        exercises: [
          {
            id: 'thu_a1', label: 'A1',
            name: 'Barbell Back Squat',
            detail: 'Shoulder-width stance, below parallel',
            sets: 4, repsMin: 6, repsMax: 8,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 8,
            progression: 'Hit 8 reps on all sets → +2.5–5 kg next session'
          },
          {
            id: 'thu_a2', label: 'A2',
            name: 'Romanian Deadlift (RDL)',
            detail: 'Bar close to legs, hinge not squat',
            sets: 4, repsMin: 8, repsMax: 10,
            tempo: '3-1-2-0', rest: '3 min',
            rpe: 8,
            progression: 'Hit 10 reps → +2.5–5 kg'
          }
        ]
      },
      {
        group: 'B',
        exercises: [
          {
            id: 'thu_b1', label: 'B1',
            name: 'Leg Press',
            detail: 'Feet hip-width, full depth',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-0-2-1', rest: '2 min',
            rpe: 7,
            progression: 'Hit 12 → increase plate'
          },
          {
            id: 'thu_b2', label: 'B2',
            name: 'Walking Lunges (DB)',
            detail: 'Long stride, torso upright',
            sets: 3, repsMin: 12, repsMax: 12,
            tempo: '2-0-2-0', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 12 each clean → +2 kg each DB'
          }
        ]
      },
      {
        group: 'C',
        exercises: [
          {
            id: 'thu_c1', label: 'C1',
            name: 'Leg Curl (Machine)',
            detail: 'Slow eccentric',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '3-0-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 15 → increase weight'
          },
          {
            id: 'thu_c2', label: 'C2',
            name: 'Leg Extension (Machine)',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '2-0-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 15 → increase weight'
          }
        ]
      },
      {
        group: 'D (Abs)',
        exercises: [
          {
            id: 'thu_d1', label: 'D1',
            name: 'Hanging Leg Raises',
            detail: 'Full hang, control',
            sets: 4, repsMin: 10, repsMax: 15,
            tempo: '2-1-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Hit 15 → Phase 2: add ankle weight'
          },
          {
            id: 'thu_d2', label: 'D2',
            name: 'Cable Crunch',
            detail: 'Kneeling, round spine',
            sets: 3, repsMin: 15, repsMax: 20,
            tempo: '2-1-2-1', rest: '75 sec',
            rpe: 7,
            progression: 'Hit 20 → increase weight'
          },
          {
            id: 'thu_d3', label: 'D3',
            name: 'Standing Calf Raise',
            sets: 4, repsMin: 15, repsMax: 20,
            tempo: '2-0-2-2', rest: '60 sec',
            rpe: 6,
            progression: 'Hit 20 → add weight'
          }
        ]
      }
    ],
    cooldown: [
      'Seated hamstring stretch × 60 sec',
      'Hip flexor lunge stretch × 45 sec each',
      'Pigeon pose × 60 sec each',
      'Quad stretch standing × 30 sec each',
      'Calf stretch on step × 30 sec each'
    ]
  },
  {
    id: 'friday',
    label: 'Friday',
    shortLabel: 'FRI',
    sessionName: 'Push B',
    focus: 'Boulder Shoulders + Calisthenics',
    location: 'Outdoor + Gym',
    icon: '🎯',
    note: 'Highest shoulder volume of the week. Begin outdoors with calisthenics push skill, then move to gym for heavy shoulder work.',
    warmup: {
      duration: '10 min',
      exercises: [
        { id: 'w1', name: 'Same as Monday Push A warmup', detail: 'See Monday warmup protocol', purpose: 'Full shoulder preparation' },
        { id: 'w2', name: 'Pike push-ups (additional)', detail: '2 × 10 reps', purpose: 'Specific shoulder joint warm-up' }
      ]
    },
    skillWork: {
      label: 'Calisthenics Push Skill',
      location: 'Outdoor — 20 minutes',
      exercises: [
        {
          id: 'p1', label: 'P1',
          name: 'Pike Push-up (Floor)',
          detail: '4 × 8–10',
          rest: '90 sec',
          notes: 'Elbows track back (not flared). Lower until head nearly touches. Handstand push-up foundation.'
        },
        {
          id: 'p2', label: 'P2',
          name: 'Decline Pike Push-up',
          detail: '3 × 6–8',
          rest: '2 min',
          notes: 'Feet elevated on bench/bar. More vertical = harder. Phase 2: progress to wall HSPU negatives.'
        },
        {
          id: 'p3', label: 'P3',
          name: 'Dips on Parallel Bars',
          detail: '4 × 8–10',
          rest: '2 min',
          notes: 'Full ROM — below 90°. Lean slightly forward for chest emphasis. Upright = tricep focus.'
        },
        {
          id: 'p4', label: 'P4',
          name: 'Pseudo Planche Push-up',
          detail: '3 × 5–8',
          rest: '2 min',
          notes: 'Hands rotated, lean forward. Builds push strength and shoulder depression needed for planche.'
        }
      ]
    },
    mainWorkout: [
      {
        group: 'A',
        exercises: [
          {
            id: 'fri_a1', label: 'A1',
            name: 'Seated DB Shoulder Press',
            detail: 'Full ROM, neutral grip option',
            sets: 4, repsMin: 8, repsMax: 10,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 8,
            progression: 'Hit 10 on all sets → +2 kg each DB',
            phase2: 'Seated press → Standing military press (more core challenge).',
            phase3: 'Prioritise bilateral overhead press at peak loads.'
          },
          {
            id: 'fri_a2', label: 'A2',
            name: 'Arnold Press',
            detail: 'Rotation through full range',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-1-2-1', rest: '2 min',
            rpe: 7,
            progression: 'Hit 12 → +2 kg each'
          }
        ]
      },
      {
        group: 'B',
        exercises: [
          {
            id: 'fri_b1', label: 'B1',
            name: 'Lateral Raise (Cable)',
            detail: 'Both arms, constant tension',
            sets: 4, repsMin: 15, repsMax: 20,
            tempo: '2-0-2-1', rest: '75 sec',
            rpe: 7,
            progression: 'Hit 20 → +2.5 kg',
            phase2: 'Increase lateral raise volume to 5 sets.',
            phase3: 'Superset cable laterals + rear delt flyes. All shoulder isolation at RPE 8.'
          },
          {
            id: 'fri_b2', label: 'B2',
            name: 'Bent-over Rear Delt Fly (DB)',
            detail: 'Horizontal torso',
            sets: 4, repsMin: 15, repsMax: 20,
            tempo: '2-1-2-1', rest: '75 sec',
            rpe: 7,
            progression: 'Hit 20 → +2 kg',
            phase2: 'Add Cable Y-raise for mid-trap and upper shoulder development.',
            phase3: 'Superset with cable laterals.'
          }
        ]
      },
      {
        group: 'C',
        exercises: [
          {
            id: 'fri_c1', label: 'C1',
            name: 'Cable Lateral Raise (single arm)',
            detail: 'Across body, full abduction',
            sets: 3, repsMin: 15, repsMax: 15,
            tempo: '2-0-2-1', rest: '60 sec',
            rpe: 7,
            progression: 'Constant tension on lateral head — 15 each side'
          },
          {
            id: 'fri_c2', label: 'C2',
            name: 'Face Pull (rope cable)',
            detail: 'External rotation emphasis',
            sets: 4, repsMin: 15, repsMax: 20,
            tempo: '2-1-2-1', rest: '75 sec',
            rpe: 6,
            notes: 'Shoulder health — never skip this'
          }
        ]
      },
      {
        group: 'D',
        exercises: [
          {
            id: 'fri_d1', label: 'D1',
            name: 'Upright Row',
            detail: 'Wide grip, elbows high',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '2-0-2-1', rest: '75 sec',
            rpe: 7,
            progression: 'Hit 15 → +2.5 kg'
          },
          {
            id: 'fri_d2', label: 'D2',
            name: 'Shrugs (DB or bar)',
            sets: 3, repsMin: 15, repsMax: 20,
            tempo: '1-2-1-0', rest: '60 sec',
            rpe: 7,
            notes: 'Upper trap — adds to shoulder cap visual'
          }
        ]
      }
    ],
    cooldown: [
      'Cross-body stretch × 45 sec each',
      'Doorway chest/shoulder stretch × 60 sec',
      'Overhead lat stretch × 45 sec',
      "Child's pose × 60 sec"
    ]
  },
  {
    id: 'saturday',
    label: 'Saturday',
    shortLabel: 'SAT',
    sessionName: 'Pull B',
    focus: 'Explosive Pull + Muscle-Up Prep',
    location: 'Outdoor + Gym',
    icon: '⚡',
    note: 'Direct muscle-up preparation day. Start outdoors on pull-up bars. Explosive pulling strength is built here.',
    warmup: {
      duration: '10 min',
      exercises: [
        { id: 'w1', name: 'Same as Tuesday Pull A warmup', detail: 'See Tuesday warmup protocol', purpose: 'Full pulling preparation' },
        { id: 'w2', name: 'Slow negative pull-ups', detail: '5 reps, 5-sec lowering phase', purpose: 'Prime lat and bicep tissue before explosive work' }
      ]
    },
    skillWork: {
      label: 'Explosive Pull Skill Block',
      location: 'Outdoor — 30 minutes',
      exercises: [
        {
          id: 'e1', label: 'E1',
          name: 'Explosive Pull-up',
          detail: '6 × 3–5',
          rest: '3 min',
          notes: 'Pull as fast as possible from dead hang. Goal is maximum bar speed, not reps. Each rep = maximum intent.'
        },
        {
          id: 'e2', label: 'E2',
          name: 'Chest-to-Bar Pull-up attempt',
          detail: '4 × 3–5',
          rest: '3 min',
          notes: 'Phase 1: aim to get sternum to bar. Phase 2: achieve this consistently. Pull higher than standard chin.'
        },
        {
          id: 'e3', label: 'E3',
          name: 'Negative Muscle-up',
          detail: '4 × 3 reps (5-sec lower)',
          rest: '3 min',
          notes: 'Jump above bar. Lower through the false-grip transition zone SLOWLY. Teaches the movement pattern.'
        },
        {
          id: 'e4', label: 'E4',
          name: 'False Grip Dead Hang',
          detail: '3 × 20 sec',
          rest: '90 sec',
          notes: 'False grip positions wrist above bar for muscle-up transition. Build daily.'
        },
        {
          id: 'e5', label: 'E5',
          name: 'Kipping Swing Practice',
          detail: '3 × 10 swings',
          rest: '90 sec',
          notes: 'Learn the kip rhythm. Phase 2: combine kip + explosive pull for first muscle-up.'
        }
      ]
    },
    mainWorkout: [
      {
        group: 'A',
        exercises: [
          {
            id: 'sat_a1', label: 'A1',
            name: 'Weighted Pull-up or Assisted Pull-up',
            detail: 'Phase 1: Add assistance if needed',
            sets: 4, repsMin: 5, repsMax: 6,
            tempo: '3-1-2-1', rest: '3 min',
            rpe: 9,
            progression: 'Strength set — heavy.',
            phase2: 'Increase to BW+10 kg. Negative muscle-ups increase to 5 reps.',
            phase3: 'Full muscle-up attempt every session. Pull volume stays high.'
          },
          {
            id: 'sat_a2', label: 'A2',
            name: 'Cable Pullover',
            detail: 'Straight arm, full lat stretch',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '3-0-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Builds lat length needed for muscle-up bar path.'
          }
        ]
      },
      {
        group: 'B',
        exercises: [
          {
            id: 'sat_b1', label: 'B1',
            name: 'Chest-Supported Row',
            detail: 'Machine or incline DB row — chest stays on pad/bench',
            sets: 3, repsMin: 10, repsMax: 12,
            tempo: '3-1-2-0', rest: '2 min',
            rpe: 7,
            progression: 'No cheating — chest stays on pad/bench.'
          },
          {
            id: 'sat_b2', label: 'B2',
            name: 'Bayesian Curl',
            detail: 'Cable, behind-body position',
            sets: 3, repsMin: 12, repsMax: 15,
            tempo: '3-0-2-1', rest: '90 sec',
            rpe: 7,
            progression: 'Best bicep peak exercise. Full stretch at bottom.'
          }
        ]
      },
      {
        group: 'C',
        exercises: [
          {
            id: 'sat_c1', label: 'C1',
            name: 'Forearm Wrist Curl + Reverse Curl',
            sets: 3, repsMin: 15, repsMax: 15,
            tempo: '2-0-2-0', rest: '60 sec',
            rpe: 6,
            notes: 'Critical for false grip and bar strength.'
          }
        ]
      }
    ],
    cooldown: [
      'Full hang × 60 sec',
      'Lat stretch × 60 sec each',
      'Bicep wall stretch × 30 sec each',
      'Wrist care: flexor + extensor stretch × 30 sec each'
    ]
  },
  {
    id: 'sunday',
    label: 'Sunday',
    shortLabel: 'SUN',
    sessionName: 'Rest Day',
    focus: 'Recovery',
    location: '—',
    icon: '😴',
    isRest: true,
    note: 'Complete rest. Optional: 20-minute mobility session. Handstand practice continues (10 min minimum).',
    warmup: null,
    mainWorkout: [],
    cooldown: []
  }
];

// ============================================================
// MILESTONES
// ============================================================

export const MILESTONES = [
  { id: 'm1', label: '7 → 10 Pull-ups', week: 4, category: 'strength', description: 'Foundation complete' },
  { id: 'm2', label: '20-sec Wall Handstand', week: 3, category: 'skill', description: 'Active shoulders required' },
  { id: 'm3', label: 'First Freestanding HS Balance (3s)', week: 5, category: 'skill', description: 'Major breakthrough' },
  { id: 'm4', label: '10-sec Freestanding Handstand', week: 7, category: 'skill', description: 'Neural adaptation kicking in' },
  { id: 'm5', label: '20-sec Freestanding Handstand', week: 10, category: 'skill', description: 'Endurance phase begins' },
  { id: 'm6', label: 'First Wall HSPU', week: 7, category: 'skill', description: 'Shoulder strength payoff' },
  { id: 'm7', label: '5 Wall HSPU Strict', week: 10, category: 'skill', description: 'Significant milestone' },
  { id: 'm8', label: 'L-sit 20 Seconds', week: 4, category: 'skill', description: 'Hip flexor endurance' },
  { id: 'm9', label: 'L-sit 30 Seconds', week: 8, category: 'skill', description: 'Advanced core strength' },
  { id: 'm10', label: 'First Explosive Chest-to-Bar Pull', week: 6, category: 'strength', description: 'Key for muscle-up' },
  { id: 'm11', label: 'First Negative Muscle-up (controlled)', week: 5, category: 'skill', description: 'Pattern established' },
  { id: 'm12', label: 'FIRST MUSCLE-UP', week: 10, category: 'goal', description: 'GOAL ACHIEVED' },
  { id: 'm13', label: 'Visible Ab Outline', week: 9, category: 'physique', description: 'Diet + core work synergy' },
  { id: 'm14', label: 'Shoulder Cap Definition', week: 8, category: 'physique', description: '14–16 weekly sets paying off' },
  { id: 'm15', label: 'Upper Chest Separation', week: 10, category: 'physique', description: 'Incline press + cables' }
];

// ============================================================
// DELOAD RULES
// ============================================================

export const DELOAD_RULES = {
  4: { type: 'Volume Deload', description: 'Reduce ALL sets by 40–50%. Keep weight the same. Same exercises.' },
  8: { type: 'Intensity Deload', description: 'Reduce weight by 20%. Keep sets/reps the same. Perfect form focus.' },
  12: { type: 'Peak + Optional Deload', description: 'Test maxes in pull-ups and key lifts. Then deload before next cycle.' }
};

// ============================================================
// SKILL PROGRESSIONS
// ============================================================

export const SKILL_PROGRESSIONS = {
  handstand: {
    name: 'Handstand',
    dailyNote: '15–20 minutes of handstand work EVERY single day — yes, including rest day (reduce to 10 min). Neural adaptation is cumulative.',
    levels: [
      { level: 1, drill: 'Wall handstand (chest to wall)', criteria: 'Hold 30 seconds with controlled breathing and no excessive arch', timeline: 'Weeks 1–2' },
      { level: 2, drill: 'Wall handstand (back to wall)', criteria: 'Hold 30 seconds consistently. Alternate finger pressure left/right.', timeline: 'Weeks 2–3' },
      { level: 3, drill: 'Kick-up to controlled wall touch', criteria: '10 consecutive controlled kick-ups. Each landing soft and intentional.', timeline: 'Weeks 3–4' },
      { level: 4, drill: 'Freestanding kick-up balance', criteria: '5+ consecutive holds of 3–5 seconds without wall in same session', timeline: 'Weeks 4–6' },
      { level: 5, drill: 'Freestanding handstand balance', criteria: 'Consistent 10-second freestanding holds on demand (not lucky attempts)', timeline: 'Weeks 5–7' },
      { level: 6, drill: 'Freestanding handstand endurance', criteria: '20–30 second holds with calm breathing. Repeated across 5+ attempts.', timeline: 'Weeks 6–10' },
      { level: 7, drill: 'Handstand walking (short steps)', criteria: '3+ steps forward consistently (Long-term: 10+ steps)', timeline: 'Weeks 9–12+' },
      { level: 8, drill: 'Extended freestanding hold', criteria: 'Hold 60 seconds with deliberate exit control', timeline: 'Month 4–5+ typically' }
    ]
  },
  hspu: {
    name: 'Handstand Push-up',
    levels: [
      { level: 1, drill: 'Pike Push-up (floor)', criteria: '3 × 15 full ROM reps. Head touches floor each rep.', timeline: 'Phase 1' },
      { level: 2, drill: 'Decline Pike Push-up', criteria: '3 × 12 full ROM reps. Feet elevated 30–60 cm. Controlled throughout.', timeline: 'Phase 1–2' },
      { level: 3, drill: 'High-box Pike Push-up', criteria: '3 × 10 reps. Feet elevated 75+ cm. Full head touch.', timeline: 'Phase 2' },
      { level: 4, drill: 'Wall HSPU Negative', criteria: '5 × 3 reps (10-sec lower). Fully controlled descent.', timeline: 'Phase 2' },
      { level: 5, drill: 'Kipping Wall HSPU', criteria: '3 × 5 reps. Consistent form. Hip drive to assist.', timeline: 'Phase 2–3' },
      { level: 6, drill: 'Strict Wall HSPU', criteria: '3 × 3–5 strict reps. Full ROM from floor to lockout.', timeline: 'Phase 3' },
      { level: 7, drill: 'Strict Wall HSPU Volume', criteria: '3 × 8–10 strict reps. Long-term goal.', timeline: 'Month 4–5' },
      { level: 8, drill: 'Freestanding HSPU', criteria: '1 freestanding HSPU with stable handstand entry', timeline: 'Month 6+' }
    ]
  },
  muscleUp: {
    name: 'Muscle-Up',
    levels: [
      { level: 1, drill: 'Strict pull-up (full ROM)', criteria: '3 × 12+ strict reps. Chin over bar, no kipping.', timeline: 'Phase 1' },
      { level: 2, drill: 'Chest-to-bar pull-up', criteria: '3 × 5–8 reps. Chest touches bar consistently.', timeline: 'Phase 1–2' },
      { level: 3, drill: 'Explosive pull-up', criteria: 'Bar reaches hip level on most explosive reps.', timeline: 'Phase 2' },
      { level: 4, drill: 'False grip dead hang', criteria: 'Comfortable 30+ second false grip dead hang', timeline: 'Phase 1–2 (build daily)' },
      { level: 5, drill: 'Negative muscle-up', criteria: '5 × 3 reps (5-sec lower). Full transition controlled.', timeline: 'Phase 1–2' },
      { level: 6, drill: 'Kipping muscle-up attempt', criteria: 'Complete the transition and lock out once', timeline: 'Phase 2–3' },
      { level: 7, drill: 'First bar muscle-up', criteria: '1 full rep, any technique. Lock out at top.', timeline: 'Phase 2–3 (goal)' },
      { level: 8, drill: 'Strict muscle-up', criteria: '3 × 3 strict muscle-ups. No kip, full control.', timeline: 'Month 4–6' }
    ]
  },
  pullUp: {
    name: 'Pull-up',
    levels: [
      { level: 1, drill: 'Strict pull-up × 7+ reps', criteria: 'Current ability — starting point', timeline: 'Now' },
      { level: 2, drill: 'Strict pull-up × 10–12 reps', criteria: 'All 5 sets of near-max with 1–2 RIR', timeline: 'Week 4' },
      { level: 3, drill: 'Weighted pull-up BW+5 kg × 5 reps', criteria: 'Full ROM, 3 working sets', timeline: 'Week 6–8' },
      { level: 4, drill: 'Strict pull-up × 15+ reps', criteria: 'After deload from weighted work', timeline: 'Week 8' },
      { level: 5, drill: 'Chest-to-bar pull-up × 5 reps', criteria: 'Chest reaches bar consistently', timeline: 'Week 6–10' },
      { level: 6, drill: 'Weighted pull-up BW+10–15 kg × 5', criteria: '3 working sets, full ROM', timeline: 'Week 10–12' },
      { level: 7, drill: 'Explosive pull-up (hips to bar)', criteria: '5 consecutive, controlled descent', timeline: 'Week 8–12' },
      { level: 8, drill: 'Weighted pull-up BW+20+ kg', criteria: '1 rep max — long-term strength indicator', timeline: 'Month 4+' }
    ]
  },
  lsit: {
    name: 'L-Sit',
    levels: [
      { level: 1, drill: 'Tuck L-sit on parallettes', criteria: '3 × 15+ second holds. Hips elevated throughout.', timeline: 'Phase 1 Week 1–2' },
      { level: 2, drill: 'One-leg extended tuck', criteria: '3 × 10 second holds each side. Hips stay elevated.', timeline: 'Phase 1 Week 2–3' },
      { level: 3, drill: 'Full L-sit (both legs extended)', criteria: '3 × 10+ second holds. Full leg lock, toes pointed.', timeline: 'Phase 1 Week 3–4' },
      { level: 4, drill: 'L-sit endurance', criteria: '3 × 20–25 second holds with consistent hip height', timeline: 'Phase 1–2' },
      { level: 5, drill: 'L-sit to tuck lever transition', criteria: 'Enter and hold 3 seconds (tuck lever introduction)', timeline: 'Phase 2–3' },
      { level: 6, drill: 'V-sit attempt', criteria: 'Brief V-sit shape for 3–5 seconds. Legs above horizontal.', timeline: 'Phase 3+' },
      { level: 7, drill: 'L-sit 30+ seconds unbroken', criteria: 'Endurance milestone — advanced', timeline: 'Month 3+' }
    ]
  }
};

// ============================================================
// GOLDEN RULES
// ============================================================

export const GOLDEN_RULES = [
  "NEVER skip the warmup — injury prevention is performance preservation.",
  "Skill work (handstand, L-sit) is ALWAYS done fresh — before heavy training.",
  "Log every session. Numbers that are not tracked do not progress.",
  "Handstand practice every single day — including rest day (10 min minimum).",
  "Deload weeks are mandatory. They are where gains are built, not lost.",
  "Form breaks before weight adds — if form deteriorates, drop weight.",
  "Sleep 7–9 hours. More than any supplement, sleep builds muscle.",
  "Hit protein targets every day (1.8–2.2g/kg = 140–170g for you).",
  "When you hit a milestone, celebrate it — then immediately focus on the next one.",
  "Trust the program. Consistency over 3 months beats intensity over 3 weeks."
];

export const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
