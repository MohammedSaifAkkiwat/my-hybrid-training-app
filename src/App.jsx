import { useState, useEffect, useCallback, useRef, useReducer } from "react";
import {
  PHASES, DAYS, MILESTONES, DELOAD_RULES, SKILL_PROGRESSIONS,
  GOLDEN_RULES, DAY_ORDER, getPhaseForWeek, getWeekType, WEEK_TYPES
} from "./data/workoutData.js";

// ============================================================
// LOCAL STORAGE HELPERS
// ============================================================
const STORAGE_KEY = "hybrid_training_v1";
const load = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
};
const save = (data) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
};

// ============================================================
// TIMER HOOK
// ============================================================
function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const start = useCallback((s = 0) => {
    setSeconds(s);
    setRunning(true);
  }, []);

  const stop = useCallback(() => {
    setRunning(false);
    clearInterval(intervalRef.current);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    clearInterval(intervalRef.current);
    setSeconds(0);
  }, []);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) { setRunning(false); return 0; }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  return { seconds, running, start, stop, reset };
}

// ============================================================
// FORMAT HELPERS
// ============================================================
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const parseRestSeconds = (rest) => {
  if (!rest) return 90;
  const m = rest.match(/(\d+)\s*min/);
  const s = rest.match(/(\d+)\s*sec/);
  return (m ? parseInt(m[1]) * 60 : 0) + (s ? parseInt(s[1]) : 0) || 90;
};

// ============================================================
// COMPONENTS
// ============================================================

function RPEBadge({ rpe }) {
  const color = rpe >= 9 ? "#ef4444" : rpe >= 8 ? "#f97316" : "#22c55e";
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}44`, borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700, letterSpacing: "0.05em" }}>
      RPE {rpe}
    </span>
  );
}

function TempoDisplay({ tempo }) {
  if (!tempo || tempo === "Hold") return <span style={{ color: "#888", fontSize: 12 }}>Hold</span>;
  const parts = tempo.split("-");
  const labels = ["E", "P", "C", "P"];
  return (
    <span style={{ display: "inline-flex", gap: 2, alignItems: "center" }}>
      {parts.map((p, i) => (
        <span key={i} style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 13, lineHeight: 1 }}>{p}</span>
          <span style={{ color: "#666", fontSize: 9, lineHeight: 1 }}>{labels[i]}</span>
        </span>
      ))}
    </span>
  );
}

function RestTimer({ defaultSeconds, onClose }) {
  const [totalSeconds, setTotalSeconds] = useState(defaultSeconds);
  const [seconds, setSeconds] = useState(defaultSeconds);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const startTimer = (s) => {
    clearInterval(intervalRef.current);
    setTotalSeconds(s);
    setSeconds(s);
    setRunning(true);
  };

  // Auto-start on mount
  useEffect(() => {
    startTimer(defaultSeconds);
    return () => clearInterval(intervalRef.current);
  }, []); // eslint-disable-line

  // Tick whenever running becomes true
  useEffect(() => {
    if (!running) return;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, totalSeconds]);

  const circumference = 2 * Math.PI * 54;
  const progress = totalSeconds > 0 ? (totalSeconds - seconds) / totalSeconds : 1;
  const isDone = seconds === 0;
  const isLow = !isDone && seconds <= 10;

  return (
    <div
      onClick={isDone ? onClose : undefined}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, flexDirection: "column", gap: 24 }}
    >
      <div style={{ color: "#888", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase" }}>Rest Timer</div>

      <div style={{ position: "relative", width: 140, height: 140 }}>
        <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
          <circle cx="70" cy="70" r="54" fill="none" stroke="#1a1a1a" strokeWidth="7" />
          <circle
            cx="70" cy="70" r="54" fill="none"
            stroke={isDone ? "#22c55e" : isLow ? "#ef4444" : "#6366f1"}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.9s linear, stroke 0.3s" }}
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <span style={{
            fontSize: isDone ? 28 : 36, fontWeight: 800,
            color: isDone ? "#22c55e" : isLow ? "#ef4444" : "#fff",
            fontVariantNumeric: "tabular-nums"
          }}>
            {isDone ? "GO!" : fmtTime(seconds)}
          </span>
          {!isDone && <span style={{ color: "#555", fontSize: 11 }}>remaining</span>}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        {[30, 60, 90, 120, 180].map(s => (
          <button key={s}
            onClick={(e) => { e.stopPropagation(); startTimer(s); }}
            style={{
              background: totalSeconds === s && running ? "#6366f122" : "#1a1a1a",
              border: `1px solid ${totalSeconds === s && running ? "#6366f1" : "#333"}`,
              color: totalSeconds === s && running ? "#818cf8" : "#888",
              borderRadius: 10, padding: "8px 12px", fontSize: 13, cursor: "pointer", fontWeight: 600
            }}>
            {s < 60 ? `${s}s` : `${s / 60}m`}
          </button>
        ))}
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        style={{ background: "#6366f1", border: "none", color: "#fff", borderRadius: 14, padding: "16px 48px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
        {isDone ? "Start Next Set" : "Skip Rest"}
      </button>

      {!isDone && <div style={{ color: "#444", fontSize: 12 }}>tap anywhere when done to dismiss</div>}
    </div>
  );
}

function ExerciseCard({ ex, setLogs, onLogSet, isDeload }) {
  const [expanded, setExpanded] = useState(false);
  const [showTimer, setShowTimer] = useState(false);
  const logs = setLogs || [];
  const totalSets = isDeload ? Math.max(2, Math.ceil((ex.sets || 3) * 0.6)) : (ex.sets || 3);
  const completedSets = logs.length;
  const isComplete = completedSets >= totalSets;

  return (
    <div style={{
      background: isComplete ? "#0f2318" : "#111",
      border: `1px solid ${isComplete ? "#166534" : "#222"}`,
      borderRadius: 16, overflow: "hidden", marginBottom: 8
    }}>
      <div style={{ padding: "16px", cursor: "pointer" }} onClick={() => setExpanded(e => !e)}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ background: "#6366f122", color: "#818cf8", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 700 }}>{ex.label}</span>
              {ex.tag && <span style={{ background: "#f59e0b22", color: "#f59e0b", borderRadius: 6, padding: "2px 8px", fontSize: 10, fontWeight: 700 }}>{ex.tag}</span>}
              {isComplete && <span style={{ color: "#22c55e", fontSize: 13 }}>✓ Done</span>}
            </div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1.3 }}>{ex.name}</div>
            {ex.detail && <div style={{ color: "#666", fontSize: 12, marginTop: 2 }}>{ex.detail}</div>}
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>
              {totalSets}<span style={{ color: "#666", fontWeight: 400, fontSize: 14 }}> × </span>
              {ex.repsMin === ex.repsMax ? ex.repsMin : `${ex.repsMin}–${ex.repsMax}`}
            </div>
            <div style={{ color: "#666", fontSize: 11, marginTop: 2 }}>sets × reps</div>
          </div>
        </div>

        {/* Set progress dots */}
        <div style={{ display: "flex", gap: 6, marginTop: 12, alignItems: "center" }}>
          {Array.from({ length: totalSets }).map((_, i) => (
            <div key={i} style={{
              width: 28, height: 28, borderRadius: 8,
              background: i < completedSets ? "#22c55e" : "#1a1a1a",
              border: `1px solid ${i < completedSets ? "#22c55e" : "#333"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: i < completedSets ? "#fff" : "#555", fontSize: 11, fontWeight: 700
            }}>
              {i < completedSets ? "✓" : i + 1}
            </div>
          ))}
          <span style={{ color: "#555", fontSize: 12, marginLeft: 4 }}>{completedSets}/{totalSets}</span>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div style={{ borderTop: "1px solid #1a1a1a", padding: "16px", background: "#0a0a0a" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "#111", borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <div style={{ color: "#666", fontSize: 10, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>Tempo</div>
              <TempoDisplay tempo={ex.tempo} />
            </div>
            <div style={{ background: "#111", borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <div style={{ color: "#666", fontSize: 10, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>Rest</div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{ex.rest || "90 sec"}</div>
            </div>
            <div style={{ background: "#111", borderRadius: 10, padding: "10px", textAlign: "center" }}>
              <div style={{ color: "#666", fontSize: 10, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em" }}>RPE</div>
              {ex.rpe && <RPEBadge rpe={ex.rpe} />}
            </div>
          </div>

          {ex.progression && (
            <div style={{ background: "#1a1a0a", border: "1px solid #333", borderRadius: 10, padding: "12px", marginBottom: 12 }}>
              <div style={{ color: "#f59e0b", fontSize: 10, fontWeight: 700, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>↑ Progression</div>
              <div style={{ color: "#fcd34d", fontSize: 13 }}>{ex.progression}</div>
            </div>
          )}

          {ex.notes && (
            <div style={{ color: "#888", fontSize: 12, lineHeight: 1.5, marginBottom: 12 }}>{ex.notes}</div>
          )}

          <div style={{ display: "flex", gap: 10 }}>
            {!isComplete && completedSets < totalSets && (
              <button onClick={() => { onLogSet(ex.id); }}
                style={{ flex: 1, background: "#6366f1", border: "none", color: "#fff", borderRadius: 12, padding: "14px", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                Log Set {completedSets + 1}
              </button>
            )}
            <button onClick={() => setShowTimer(true)}
              style={{ background: "#1a1a2e", border: "1px solid #333", color: "#818cf8", borderRadius: 12, padding: "14px", fontSize: 13, fontWeight: 600, cursor: "pointer", minWidth: 90 }}>
              ⏱ Rest
            </button>
          </div>

          {isComplete && (
            <button onClick={() => onLogSet(ex.id, true)}
              style={{ marginTop: 8, background: "transparent", border: "1px solid #333", color: "#666", borderRadius: 12, padding: "10px", fontSize: 12, cursor: "pointer", width: "100%" }}>
              Undo last set
            </button>
          )}
        </div>
      )}

      {showTimer && <RestTimer defaultSeconds={parseRestSeconds(ex.rest)} onClose={() => setShowTimer(false)} />}
    </div>
  );
}

function WarmupFlow({ warmup, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const exercises = warmup?.exercises || [];

  if (!exercises.length) return null;

  const current = exercises[currentStep];
  const isLast = currentStep === exercises.length - 1;

  return (
    <div style={{ padding: "20px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <div style={{ color: "#6366f1", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Warmup</div>
          <div style={{ color: "#888", fontSize: 12 }}>{warmup.duration}</div>
        </div>
        <div style={{ color: "#666", fontSize: 13 }}>{currentStep + 1} / {exercises.length}</div>
      </div>

      {/* Progress bar */}
      <div style={{ background: "#1a1a1a", borderRadius: 4, height: 4, marginBottom: 24 }}>
        <div style={{ background: "#6366f1", height: "100%", borderRadius: 4, width: `${((currentStep) / exercises.length) * 100}%`, transition: "width 0.3s" }} />
      </div>

      {/* Current exercise */}
      <div style={{ background: "#111", border: "1px solid #222", borderRadius: 20, padding: "28px 24px", marginBottom: 20, textAlign: "center" }}>
        <div style={{ color: "#6366f1", fontSize: 40, marginBottom: 12 }}>
          {currentStep === 0 ? "🔥" : currentStep === exercises.length - 1 ? "✅" : "💪"}
        </div>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 8, lineHeight: 1.2 }}>{current.name}</div>
        <div style={{ color: "#818cf8", fontWeight: 700, fontSize: 18, marginBottom: 12 }}>{current.detail}</div>
        {current.purpose && (
          <div style={{ color: "#555", fontSize: 13 }}>{current.purpose}</div>
        )}
      </div>

      {/* All steps mini */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, overflowX: "auto", paddingBottom: 4 }}>
        {exercises.map((e, i) => (
          <button key={e.id} onClick={() => setCurrentStep(i)}
            style={{ flexShrink: 0, background: i === currentStep ? "#6366f1" : i < currentStep ? "#166534" : "#1a1a1a",
              border: "none", borderRadius: 8, padding: "6px 10px", color: i === currentStep ? "#fff" : i < currentStep ? "#86efac" : "#555",
              fontSize: 11, cursor: "pointer", fontWeight: i === currentStep ? 700 : 400, minWidth: 32 }}>
            {i < currentStep ? "✓" : i + 1}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        {currentStep > 0 && (
          <button onClick={() => setCurrentStep(s => s - 1)}
            style={{ background: "#1a1a1a", border: "1px solid #333", color: "#fff", borderRadius: 14, padding: "16px", flex: 0, fontSize: 18, cursor: "pointer", width: 56 }}>
            ←
          </button>
        )}
        <button onClick={() => {
          if (isLast) onComplete();
          else setCurrentStep(s => s + 1);
        }}
          style={{ flex: 1, background: isLast ? "#22c55e" : "#6366f1", border: "none", color: "#fff", borderRadius: 14, padding: "16px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
          {isLast ? "✓ Warmup Complete" : "Next →"}
        </button>
      </div>
    </div>
  );
}

function SkillBlock({ block, onComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const exs = block.exercises || [];
  const current = exs[currentIdx];
  const [showTimer, setShowTimer] = useState(false);

  return (
    <div style={{ background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ background: "#0d1b2e", padding: "16px", borderBottom: "1px solid #1e3a5f" }}>
        <div style={{ color: "#60a5fa", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{block.label}</div>
        {block.duration && <div style={{ color: "#4a6fa5", fontSize: 12, marginTop: 2 }}>{block.duration}</div>}
        {block.location && <div style={{ color: "#f59e0b", fontSize: 12, marginTop: 4, fontWeight: 600 }}>📍 {block.location}</div>}
        {block.note && <div style={{ color: "#666", fontSize: 12, marginTop: 6, fontStyle: "italic" }}>{block.note}</div>}
        {block.cues && (
          <div style={{ background: "#0d1b2e", border: "1px solid #1e3a5f", borderRadius: 8, padding: "10px", marginTop: 10 }}>
            <div style={{ color: "#60a5fa", fontSize: 10, fontWeight: 700, marginBottom: 4 }}>KEY CUES</div>
            <div style={{ color: "#93bbef", fontSize: 12, lineHeight: 1.5 }}>{block.cues}</div>
          </div>
        )}
      </div>

      <div style={{ padding: "16px" }}>
        {exs.map((ex, i) => (
          <div key={ex.id} style={{
            background: i === currentIdx ? "#0d1b2e" : "#0a0a0a",
            border: `1px solid ${i === currentIdx ? "#3b82f6" : "#1a1a1a"}`,
            borderRadius: 12, padding: "14px", marginBottom: 8,
            cursor: "pointer", transition: "all 0.2s"
          }} onClick={() => setCurrentIdx(i)}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span style={{ background: "#3b82f622", color: "#60a5fa", borderRadius: 6, padding: "2px 7px", fontSize: 10, fontWeight: 700 }}>{ex.label}</span>
                </div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{ex.name}</div>
                <div style={{ color: "#60a5fa", fontSize: 13, marginTop: 2, fontWeight: 600 }}>{ex.detail}</div>
                {i === currentIdx && ex.notes && (
                  <div style={{ color: "#888", fontSize: 12, marginTop: 8, lineHeight: 1.5 }}>{ex.notes}</div>
                )}
              </div>
              <div style={{ color: "#4a6fa5", fontSize: 12, flexShrink: 0 }}>Rest: {ex.rest}</div>
            </div>
            {i === currentIdx && (
              <button onClick={(e) => { e.stopPropagation(); setShowTimer(true); }}
                style={{ marginTop: 10, background: "#0d1b2e", border: "1px solid #1e3a5f", color: "#60a5fa", borderRadius: 10, padding: "10px 18px", fontSize: 13, cursor: "pointer", fontWeight: 600 }}>
                ⏱ Start Rest Timer
              </button>
            )}
          </div>
        ))}
      </div>

      {showTimer && <RestTimer defaultSeconds={parseRestSeconds(current?.rest)} onClose={() => setShowTimer(false)} />}
    </div>
  );
}

// ============================================================
// VIEWS
// ============================================================

function DashboardView({ state, setState, dispatch }) {
  const { currentWeek, currentPhase } = state;
  const phase = PHASES[currentPhase - 1];
  const isDeload = getWeekType(currentWeek) === WEEK_TYPES.DELOAD;
  const todayIdx = new Date().getDay();
  const dayMap = { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };
  const todayDayId = DAY_ORDER[dayMap[todayIdx]];
  const todayDay = DAYS.find(d => d.id === todayDayId);

  const completedMilestones = state.completedMilestones || [];

  return (
    <div style={{ paddingBottom: 24 }}>
      {/* Phase + Week header */}
      <div style={{ background: "linear-gradient(135deg, #1a0a2e 0%, #0f0f1a 100%)", padding: "24px 16px 20px" }}>
        {isDeload && (
          <div style={{ background: "#7c3aed22", border: "1px solid #7c3aed44", borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 18 }}>🔄</span>
            <div>
              <div style={{ color: "#a78bfa", fontWeight: 700, fontSize: 13 }}>DELOAD WEEK</div>
              <div style={{ color: "#7c3aed", fontSize: 12 }}>{DELOAD_RULES[currentWeek]?.description}</div>
            </div>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{ color: "#6366f1", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 4 }}>
              Phase {currentPhase} — Week {currentWeek}
            </div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, lineHeight: 1.2 }}>{phase.name}</div>
            <div style={{ color: "#888", fontSize: 13, marginTop: 4 }}>RPE {phase.rpe} · 5 training days</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ color: "#555", fontSize: 11 }}>Week</div>
            <div style={{ color: "#6366f1", fontWeight: 800, fontSize: 28, lineHeight: 1 }}>{currentWeek}</div>
            <div style={{ color: "#555", fontSize: 11 }}>of 12</div>
          </div>
        </div>

        {/* Week progress bar */}
        <div style={{ marginTop: 16, background: "#ffffff11", borderRadius: 4, height: 4 }}>
          <div style={{ background: "linear-gradient(90deg, #6366f1, #818cf8)", height: "100%", borderRadius: 4, width: `${(currentWeek / 12) * 100}%`, transition: "width 0.5s" }} />
        </div>
        <div style={{ color: "#555", fontSize: 11, marginTop: 6 }}>Week {currentWeek} of 12 — {Math.round((currentWeek / 12) * 100)}% complete</div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {/* Today's workout card */}
        {todayDay && !todayDay.isRest && (
          <div style={{ marginTop: 20 }}>
            <div style={{ color: "#888", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Today</div>
            <button onClick={() => dispatch({ type: "navigate", view: "workout", dayId: todayDay.id })}
              style={{ width: "100%", background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)", border: "none", borderRadius: 20, padding: "24px 20px", cursor: "pointer", textAlign: "left", display: "block" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ color: "#c4b5fd", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>{todayDay.label}</div>
                  <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, marginBottom: 4 }}>{todayDay.sessionName}</div>
                  <div style={{ color: "#a5b4fc", fontSize: 14 }}>{todayDay.focus}</div>
                  <div style={{ color: "#7c6db5", fontSize: 12, marginTop: 6 }}>📍 {todayDay.location}</div>
                </div>
                <div style={{ fontSize: 44 }}>{todayDay.icon}</div>
              </div>
              <div style={{ marginTop: 20, background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 18px", color: "#fff", fontWeight: 700, fontSize: 16, textAlign: "center" }}>
                Start Workout →
              </div>
            </button>
          </div>
        )}

        {todayDay?.isRest && (
          <div style={{ marginTop: 20, background: "#111", border: "1px solid #222", borderRadius: 20, padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>😴</div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Rest Day</div>
            <div style={{ color: "#666", fontSize: 14, marginTop: 4 }}>Optional: 20-min mobility. Handstand practice (10 min minimum).</div>
          </div>
        )}

        {/* Week schedule */}
        <div style={{ marginTop: 24 }}>
          <div style={{ color: "#888", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>This Week</div>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
            {DAYS.map(day => {
              const isToday = day.id === todayDayId;
              const isCompleted = (state.completedSessions || []).includes(`${currentWeek}_${day.id}`);
              return (
                <button key={day.id} onClick={() => !day.isRest && dispatch({ type: "navigate", view: "workout", dayId: day.id })}
                  style={{ flexShrink: 0, background: isToday ? "#6366f1" : isCompleted ? "#0f2318" : "#111",
                    border: `1px solid ${isToday ? "#818cf8" : isCompleted ? "#166534" : "#222"}`,
                    borderRadius: 14, padding: "12px 10px", cursor: day.isRest ? "default" : "pointer", textAlign: "center", minWidth: 64 }}>
                  <div style={{ color: isToday ? "#fff" : "#666", fontSize: 10, fontWeight: 700, marginBottom: 4 }}>{day.shortLabel}</div>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{day.isRest ? "💤" : isCompleted ? "✅" : day.icon}</div>
                  <div style={{ color: isToday ? "#c4b5fd" : "#555", fontSize: 9, lineHeight: 1.2 }}>{day.sessionName}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent milestones */}
        <div style={{ marginTop: 24 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div style={{ color: "#888", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Milestones</div>
            <button onClick={() => dispatch({ type: "navigate", view: "milestones" })}
              style={{ background: "transparent", border: "none", color: "#6366f1", fontSize: 12, cursor: "pointer" }}>View All →</button>
          </div>
          {MILESTONES.slice(0, 4).map(m => {
            const done = completedMilestones.includes(m.id);
            return (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #111" }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: done ? "#166534" : "#1a1a1a", border: `1px solid ${done ? "#22c55e" : "#333"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {done ? <span style={{ color: "#22c55e", fontSize: 14 }}>✓</span> : <span style={{ color: "#555", fontSize: 12 }}>W{m.week}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: done ? "#22c55e" : "#fff", fontWeight: 600, fontSize: 13 }}>{m.label}</div>
                  <div style={{ color: "#555", fontSize: 11 }}>{m.description}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick nav */}
        <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Skill Progressions", icon: "🤸", view: "skills" },
            { label: "Phase Goals", icon: "🎯", view: "phases" },
            { label: "All Workouts", icon: "📅", view: "schedule" },
            { label: "Golden Rules", icon: "📋", view: "rules" }
          ].map(item => (
            <button key={item.view} onClick={() => dispatch({ type: "navigate", view: item.view })}
              style={{ background: "#111", border: "1px solid #222", borderRadius: 14, padding: "16px", cursor: "pointer", textAlign: "left" }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{item.icon}</div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: 13 }}>{item.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkoutView({ dayId, state, dispatch }) {
  const day = DAYS.find(d => d.id === dayId);
  const [phase, setPhase] = useState("warmup"); // warmup | skill | main | cooldown | done
  const isDeload = getWeekType(state.currentWeek) === WEEK_TYPES.DELOAD;

  const setLogs = state.setLogs || {};
  const sessionKey = `${state.currentWeek}_${dayId}`;

  const getExLogs = (exId) => setLogs[`${sessionKey}_${exId}`] || [];

  const logSet = useCallback((exId, undo = false) => {
    dispatch({ type: "logSet", sessionKey, exId, undo });
  }, [sessionKey, dispatch]);

  const markSessionComplete = useCallback(() => {
    dispatch({ type: "completeSession", sessionKey });
    setPhase("done");
  }, [sessionKey, dispatch]);

  if (!day) return null;

  const allExercises = day.mainWorkout.flatMap(g => g.exercises);
  const completedCount = allExercises.filter(ex => {
    const totalSets = isDeload ? Math.max(2, Math.ceil((ex.sets || 3) * 0.6)) : (ex.sets || 3);
    return getExLogs(ex.id).length >= totalSets;
  }).length;
  const mainProgress = allExercises.length > 0 ? completedCount / allExercises.length : 0;

  const hasSkill = day.skillWork || day.skillBlocks;

  // Determine flow
  const steps = ["warmup", ...(hasSkill ? ["skill"] : []), "main", "cooldown"];

  return (
    <div style={{ paddingBottom: 24 }}>
      {/* Header */}
      <div style={{ background: "#0a0a0a", padding: "16px 16px 0" }}>
        <button onClick={() => dispatch({ type: "navigate", view: "dashboard" })}
          style={{ background: "transparent", border: "none", color: "#666", fontSize: 13, cursor: "pointer", padding: "0 0 12px", display: "flex", alignItems: "center", gap: 4 }}>
          ← Back
        </button>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 16 }}>
          <div>
            <div style={{ color: "#6366f1", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{day.label} · Phase {state.currentPhase} · Week {state.currentWeek}</div>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, marginTop: 2 }}>{day.sessionName}</div>
            <div style={{ color: "#888", fontSize: 13 }}>{day.focus}</div>
            {day.location && <div style={{ color: "#f59e0b", fontSize: 12, marginTop: 4 }}>📍 {day.location}</div>}
          </div>
          <div style={{ fontSize: 40 }}>{day.icon}</div>
        </div>

        {isDeload && (
          <div style={{ background: "#7c3aed22", border: "1px solid #7c3aed44", borderRadius: 10, padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#a78bfa" }}>
            🔄 Deload Week — Reduce sets by 40–50%
          </div>
        )}

        {day.note && (
          <div style={{ background: "#1a1200", border: "1px solid #333", borderRadius: 10, padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#f59e0b" }}>
            ⚠️ {day.note}
          </div>
        )}

        {/* Phase tabs */}
        <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 12 }}>
          {steps.map((s, i) => (
            <button key={s} onClick={() => setPhase(s)}
              style={{ flexShrink: 0, background: phase === s ? "#6366f1" : "#1a1a1a", border: `1px solid ${phase === s ? "#818cf8" : "#333"}`,
                color: phase === s ? "#fff" : "#666", borderRadius: 10, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
              {s === "main" ? `Main (${completedCount}/${allExercises.length})` : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {phase === "done" && (
        <div style={{ padding: "40px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🏆</div>
          <div style={{ color: "#22c55e", fontWeight: 800, fontSize: 26, marginBottom: 8 }}>Workout Complete!</div>
          <div style={{ color: "#888", fontSize: 15, marginBottom: 32 }}>{day.sessionName} done for Week {state.currentWeek}</div>
          <button onClick={() => dispatch({ type: "navigate", view: "dashboard" })}
            style={{ background: "#6366f1", border: "none", color: "#fff", borderRadius: 14, padding: "16px 40px", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Back to Dashboard
          </button>
        </div>
      )}

      {phase === "warmup" && (
        <WarmupFlow warmup={day.warmup} onComplete={() => setPhase(steps[steps.indexOf("warmup") + 1])} />
      )}

      {phase === "skill" && (
        <div style={{ padding: "16px" }}>
          {day.skillWork && <SkillBlock block={day.skillWork} />}
          {day.skillBlocks && day.skillBlocks.map(b => <SkillBlock key={b.id} block={b} />)}
          <button onClick={() => setPhase("main")}
            style={{ width: "100%", background: "#6366f1", border: "none", color: "#fff", borderRadius: 14, padding: "16px", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
            Continue to Main Workout →
          </button>
        </div>
      )}

      {phase === "main" && (
        <div style={{ padding: "16px" }}>
          {/* Main progress */}
          <div style={{ background: "#111", border: "1px solid #222", borderRadius: 14, padding: "14px", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: "#888", fontSize: 12 }}>Main workout progress</span>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{completedCount}/{allExercises.length} exercises</span>
            </div>
            <div style={{ background: "#1a1a1a", borderRadius: 4, height: 6 }}>
              <div style={{ background: "#22c55e", height: "100%", borderRadius: 4, width: `${mainProgress * 100}%`, transition: "width 0.3s" }} />
            </div>
          </div>

          {day.mainWorkout.map(group => (
            <div key={group.group} style={{ marginBottom: 24 }}>
              <div style={{ color: "#555", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10, paddingLeft: 4 }}>
                Group {group.group}
              </div>
              {group.exercises.map(ex => (
                <ExerciseCard key={ex.id} ex={ex}
                  setLogs={getExLogs(ex.id)}
                  onLogSet={logSet}
                  isDeload={isDeload}
                />
              ))}
            </div>
          ))}

          <button onClick={() => setPhase("cooldown")}
            style={{ width: "100%", background: mainProgress >= 1 ? "#22c55e" : "#1a1a2e", border: `1px solid ${mainProgress >= 1 ? "#22c55e" : "#333"}`,
              color: "#fff", borderRadius: 14, padding: "16px", fontSize: 16, fontWeight: 700, cursor: "pointer", marginTop: 8 }}>
            {mainProgress >= 1 ? "✓ Go to Cooldown →" : "Skip to Cooldown →"}
          </button>
        </div>
      )}

      {phase === "cooldown" && (
        <div style={{ padding: "20px 16px" }}>
          <div style={{ color: "#6366f1", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>Cooldown</div>
          {day.cooldown.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, background: "#111", border: "1px solid #222", borderRadius: 12, padding: "14px", marginBottom: 8 }}>
              <div style={{ width: 28, height: 28, background: "#1a1a1a", border: "1px solid #333", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#555", fontSize: 12, flexShrink: 0 }}>{i + 1}</div>
              <div style={{ color: "#ddd", fontSize: 14 }}>{c}</div>
            </div>
          ))}
          <button onClick={markSessionComplete}
            style={{ width: "100%", background: "linear-gradient(135deg, #22c55e, #16a34a)", border: "none", color: "#fff", borderRadius: 14, padding: "18px", fontSize: 17, fontWeight: 800, cursor: "pointer", marginTop: 16 }}>
            🎉 Complete Workout
          </button>
        </div>
      )}
    </div>
  );
}

function SkillsView({ dispatch }) {
  const [selected, setSelected] = useState("handstand");
  const skills = Object.entries(SKILL_PROGRESSIONS);

  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>Skill Progressions</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>Master each level before advancing</div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12 }}>
          {skills.map(([key, skill]) => (
            <button key={key} onClick={() => setSelected(key)}
              style={{ flexShrink: 0, background: selected === key ? "#6366f1" : "#1a1a1a", border: `1px solid ${selected === key ? "#818cf8" : "#333"}`,
                color: selected === key ? "#fff" : "#666", borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              {skill.name}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px" }}>
        {selected && (() => {
          const skill = SKILL_PROGRESSIONS[selected];
          return (
            <div>
              {skill.dailyNote && (
                <div style={{ background: "#1a1200", border: "1px solid #f59e0b44", borderRadius: 12, padding: "14px", marginBottom: 16 }}>
                  <div style={{ color: "#f59e0b", fontSize: 10, fontWeight: 700, textTransform: "uppercase", marginBottom: 4 }}>Daily Practice</div>
                  <div style={{ color: "#fcd34d", fontSize: 13, lineHeight: 1.5 }}>{skill.dailyNote}</div>
                </div>
              )}
              {skill.levels.map((level, i) => (
                <div key={level.level} style={{ background: "#111", border: "1px solid #222", borderRadius: 14, padding: "16px", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ width: 36, height: 36, background: "#1a1a2e", border: "1px solid #333", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ color: "#6366f1", fontWeight: 800, fontSize: 16 }}>{level.level}</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{level.drill}</div>
                      <div style={{ color: "#888", fontSize: 13, lineHeight: 1.5, marginBottom: 8 }}>{level.criteria}</div>
                      <div style={{ background: "#1a1a1a", borderRadius: 6, padding: "4px 10px", display: "inline-block" }}>
                        <span style={{ color: "#6366f1", fontSize: 11, fontWeight: 600 }}>Timeline: {level.timeline}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </div>
    </div>
  );
}

function MilestonesView({ state, dispatch }) {
  const completedMilestones = state.completedMilestones || [];
  const categories = ["goal", "skill", "strength", "physique"];
  const catLabels = { goal: "Big Goals", skill: "Skill Milestones", strength: "Strength", physique: "Physique" };

  const toggleMilestone = useCallback((id) => {
    dispatch({ type: "toggleMilestone", id });
  }, [dispatch]);

  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>Milestones</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 4 }}>
          {completedMilestones.length} / {MILESTONES.length} achieved
        </div>
        <div style={{ background: "#1a1a1a", borderRadius: 4, height: 6, marginBottom: 24 }}>
          <div style={{ background: "linear-gradient(90deg, #6366f1, #22c55e)", height: "100%", borderRadius: 4, width: `${(completedMilestones.length / MILESTONES.length) * 100}%`, transition: "width 0.5s" }} />
        </div>

        {categories.map(cat => {
          const ms = MILESTONES.filter(m => m.category === cat);
          return (
            <div key={cat} style={{ marginBottom: 24 }}>
              <div style={{ color: "#888", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>{catLabels[cat]}</div>
              {ms.map(m => {
                const done = completedMilestones.includes(m.id);
                return (
                  <button key={m.id} onClick={() => toggleMilestone(m.id)}
                    style={{ width: "100%", background: done ? "#0f2318" : "#111", border: `1px solid ${done ? "#166534" : "#222"}`,
                      borderRadius: 14, padding: "16px", marginBottom: 8, cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, background: done ? "#166534" : "#1a1a1a", border: `1px solid ${done ? "#22c55e" : "#333"}`,
                      borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {done ? <span style={{ color: "#22c55e" }}>✓</span> : <span style={{ color: "#555", fontSize: 10 }}>W{m.week}</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: done ? "#22c55e" : cat === "goal" ? "#f59e0b" : "#fff", fontWeight: 700, fontSize: 14 }}>{m.label}</div>
                      <div style={{ color: "#555", fontSize: 12, marginTop: 2 }}>{m.description} · Target: Week {m.week}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PhasesView({ state, dispatch }) {
  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>Phase Overview</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>12-week progressive program</div>

        {PHASES.map(phase => {
          const isCurrent = phase.id === state.currentPhase;
          return (
            <div key={phase.id} style={{ background: isCurrent ? "#0d1b2e" : "#111", border: `1px solid ${isCurrent ? "#3b82f6" : "#222"}`, borderRadius: 20, padding: "20px", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <div style={{ color: isCurrent ? "#60a5fa" : "#6366f1", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    Phase {phase.id} {isCurrent ? "· CURRENT" : ""}
                  </div>
                  <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, marginTop: 2 }}>{phase.name}</div>
                  <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>Weeks {phase.weeks[0]}–{phase.weeks[phase.weeks.length - 1]} · RPE {phase.rpe}</div>
                </div>
                <div style={{ background: isCurrent ? "#3b82f622" : "#1a1a1a", borderRadius: 12, padding: "8px 14px", textAlign: "center" }}>
                  <div style={{ color: isCurrent ? "#60a5fa" : "#555", fontWeight: 800, fontSize: 20 }}>{phase.id}</div>
                  <div style={{ color: "#555", fontSize: 10 }}>of 3</div>
                </div>
              </div>

              <div style={{ color: "#888", fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>{phase.objective}</div>

              <div style={{ borderTop: "1px solid #222", paddingTop: 16 }}>
                <div style={{ color: "#888", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Target Benchmarks</div>
                {phase.benchmarks.slice(0, 4).map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 4, height: 4, background: "#6366f1", borderRadius: 2, marginTop: 6, flexShrink: 0 }} />
                    <div>
                      <span style={{ color: "#ddd", fontSize: 13, fontWeight: 600 }}>{b.metric}: </span>
                      <span style={{ color: "#22c55e", fontSize: 13 }}>{b.target}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleView({ state, dispatch }) {
  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>Weekly Schedule</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>5-day training split</div>

        {DAYS.map(day => (
          <button key={day.id} onClick={() => !day.isRest && dispatch({ type: "navigate", view: "workout", dayId: day.id })}
            style={{ width: "100%", background: "#111", border: "1px solid #222", borderRadius: 16, padding: "16px", marginBottom: 10, cursor: day.isRest ? "default" : "pointer", textAlign: "left", display: "block" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 32, flexShrink: 0 }}>{day.isRest ? "💤" : day.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#6366f1", fontSize: 11, fontWeight: 700 }}>{day.label}</span>
                  <span style={{ background: "#1a1a1a", border: "1px solid #333", color: "#555", borderRadius: 6, padding: "1px 7px", fontSize: 10 }}>{day.location}</span>
                </div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, marginTop: 2 }}>{day.sessionName}</div>
                <div style={{ color: "#888", fontSize: 12, marginTop: 2 }}>{day.focus}</div>
              </div>
              {!day.isRest && <div style={{ color: "#444", fontSize: 18 }}>→</div>}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function RulesView() {
  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 4 }}>10 Golden Rules</div>
        <div style={{ color: "#888", fontSize: 13, marginBottom: 24 }}>Follow every detail. Trust the process.</div>

        {GOLDEN_RULES.map((rule, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14, background: "#111", border: "1px solid #222", borderRadius: 14, padding: "16px", marginBottom: 10 }}>
            <div style={{ width: 32, height: 32, background: "#1a1a2e", border: "1px solid #333", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ color: "#6366f1", fontWeight: 800, fontSize: 15 }}>{i + 1}</span>
            </div>
            <div style={{ color: "#ddd", fontSize: 14, lineHeight: 1.6, flex: 1 }}>{rule}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsView({ state, dispatch }) {
  return (
    <div style={{ paddingBottom: 24 }}>
      <div style={{ padding: "20px 16px" }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Settings & Progress</div>

        <div style={{ color: "#888", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>Current Position</div>

        <div style={{ background: "#111", border: "1px solid #222", borderRadius: 16, padding: "20px", marginBottom: 20 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ color: "#888", fontSize: 12, marginBottom: 8 }}>Current Week (1–12)</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map(w => (
                <button key={w} onClick={() => dispatch({ type: "setWeek", week: w })}
                  style={{ width: 44, height: 44, background: state.currentWeek === w ? "#6366f1" : [4, 8, 12].includes(w) ? "#1a1200" : "#1a1a1a",
                    border: `1px solid ${state.currentWeek === w ? "#818cf8" : [4, 8, 12].includes(w) ? "#f59e0b44" : "#333"}`,
                    color: state.currentWeek === w ? "#fff" : [4, 8, 12].includes(w) ? "#f59e0b" : "#888",
                    borderRadius: 10, fontSize: 13, fontWeight: state.currentWeek === w ? 700 : 400, cursor: "pointer" }}>
                  {w}
                </button>
              ))}
            </div>
            <div style={{ color: "#555", fontSize: 11, marginTop: 6 }}>Orange = deload week</div>
          </div>
        </div>

        <div style={{ background: "#111", border: "1px solid #222", borderRadius: 16, padding: "20px", marginBottom: 20 }}>
          <div style={{ color: "#ddd", fontSize: 14, marginBottom: 16 }}>
            <strong>Phase {state.currentPhase}</strong> — {PHASES[state.currentPhase - 1].name}<br />
            <span style={{ color: "#888", fontSize: 12 }}>Week {state.currentWeek} of 12 · {Math.round((state.currentWeek / 12) * 100)}% complete</span>
          </div>
          <div style={{ color: "#555", fontSize: 12, marginBottom: 16 }}>
            Completed Sessions: {(state.completedSessions || []).length}<br />
            Milestones Achieved: {(state.completedMilestones || []).length} / {MILESTONES.length}
          </div>
        </div>

        <button onClick={() => {
          if (window.confirm("Reset all progress? This cannot be undone.")) {
            dispatch({ type: "reset" });
          }
        }}
          style={{ background: "#1a0a0a", border: "1px solid #7f1d1d", color: "#ef4444", borderRadius: 12, padding: "14px 20px", fontSize: 14, cursor: "pointer", width: "100%" }}>
          Reset All Progress
        </button>

        <div style={{ marginTop: 24, color: "#555", fontSize: 12, lineHeight: 1.8, textAlign: "center" }}>
          3-Month Hybrid Training Manual<br />
          Gym + Calisthenics · Strength + Skill · Physique + Performance<br />
          <span style={{ color: "#333" }}>v1.0 · Works Offline (PWA)</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================

const INITIAL_STATE = {
  currentWeek: 1,
  currentPhase: 1,
  currentView: "dashboard",
  currentDayId: null,
  completedSessions: [],
  completedMilestones: [],
  setLogs: {},
};

function reducer(state, action) {
  const saved = { ...state };
  let next;
  switch (action.type) {
    case "navigate":
      next = { ...saved, currentView: action.view, currentDayId: action.dayId || null };
      break;
    case "setWeek":
      next = { ...saved, currentWeek: action.week, currentPhase: getPhaseForWeek(action.week) };
      break;
    case "logSet": {
      const key = `${action.sessionKey}_${action.exId}`;
      const current = saved.setLogs[key] || [];
      const updated = action.undo ? current.slice(0, -1) : [...current, { ts: Date.now() }];
      next = { ...saved, setLogs: { ...saved.setLogs, [key]: updated } };
      break;
    }
    case "completeSession": {
      const sessions = new Set(saved.completedSessions || []);
      sessions.add(action.sessionKey);
      next = { ...saved, completedSessions: Array.from(sessions) };
      break;
    }
    case "toggleMilestone": {
      const ms = new Set(saved.completedMilestones || []);
      ms.has(action.id) ? ms.delete(action.id) : ms.add(action.id);
      next = { ...saved, completedMilestones: Array.from(ms) };
      break;
    }
    case "reset":
      next = { ...INITIAL_STATE };
      break;
    default:
      return state;
  }
  save(next);
  return next;
}

export default function App() {
  const [state, dispatch] = useReducer((s, a) => reducer(s, a), INITIAL_STATE, () => {
    const stored = load();
    return { ...INITIAL_STATE, ...stored };
  });

  const { currentView, currentDayId } = state;

  const NAV = [
    { id: "dashboard", label: "Home", icon: "⊞" },
    { id: "schedule", label: "Sessions", icon: "📅" },
    { id: "skills", label: "Skills", icon: "🤸" },
    { id: "milestones", label: "Goals", icon: "🏆" },
    { id: "settings", label: "Settings", icon: "⚙" }
  ];

  const isWorkoutView = currentView === "workout";

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100vh", background: "#0a0a0a", fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", position: "relative" }}>
      {/* Main content */}
      <div style={{ paddingBottom: isWorkoutView ? 0 : 80 }}>
        {currentView === "dashboard" && <DashboardView state={state} dispatch={dispatch} />}
        {currentView === "workout" && currentDayId && <WorkoutView dayId={currentDayId} state={state} dispatch={dispatch} />}
        {currentView === "schedule" && <ScheduleView state={state} dispatch={dispatch} />}
        {currentView === "skills" && <SkillsView dispatch={dispatch} />}
        {currentView === "milestones" && <MilestonesView state={state} dispatch={dispatch} />}
        {currentView === "phases" && <PhasesView state={state} dispatch={dispatch} />}
        {currentView === "rules" && <RulesView />}
        {currentView === "settings" && <SettingsView state={state} dispatch={dispatch} />}
      </div>

      {/* Bottom navigation */}
      {!isWorkoutView && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480,
          background: "rgba(10,10,10,0.95)", backdropFilter: "blur(20px)", borderTop: "1px solid #1a1a1a",
          display: "flex", zIndex: 100, padding: "8px 0 max(8px, env(safe-area-inset-bottom))" }}>
          {NAV.map(item => {
            const active = currentView === item.id || (item.id === "dashboard" && !["schedule","skills","milestones","settings","phases","rules"].includes(currentView));
            return (
              <button key={item.id} onClick={() => dispatch({ type: "navigate", view: item.id })}
                style={{ flex: 1, background: "transparent", border: "none", cursor: "pointer", padding: "6px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <span style={{ color: active ? "#818cf8" : "#555", fontSize: 10, fontWeight: active ? 700 : 400 }}>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}


