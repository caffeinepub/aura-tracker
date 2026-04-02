import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";

const DURATIONS = [
  { label: "25 min", minutes: 25, reward: 100 },
  { label: "50 min", minutes: 50, reward: 250 },
];

export default function FocusMode() {
  const { focusSessions, addFocusSession } = useAuraStore();
  const [selectedDuration, setSelectedDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DURATIONS[0].minutes * 60);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const dur = DURATIONS[selectedDuration];
  const total = dur.minutes * 60;
  const progress = ((total - timeLeft) / total) * 100;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setRunning(false);
            setCompleted(true);
            addFocusSession({
              duration: dur.minutes,
              auraPoints: dur.reward,
              timestamp: Date.now(),
            });
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, dur.minutes, dur.reward, addFocusSession]);

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    setTimeLeft(dur.minutes * 60);
  };
  const selectDuration = (i: number) => {
    setSelectedDuration(i);
    setRunning(false);
    setCompleted(false);
    setTimeLeft(DURATIONS[i].minutes * 60);
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const todaySessions = focusSessions.filter((s) => {
    const d = new Date(s.timestamp);
    d.setHours(0, 0, 0, 0);
    return d.getTime() === new Date().setHours(0, 0, 0, 0);
  });
  const circumference = 2 * Math.PI * 80;

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        {DURATIONS.map((d, i) => (
          <button
            type="button"
            key={d.minutes}
            onClick={() => selectDuration(i)}
            className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all"
            style={{
              background:
                i === selectedDuration
                  ? "rgba(168,85,247,0.3)"
                  : "rgba(255,255,255,0.06)",
              border: `1px solid ${i === selectedDuration ? "#a855f7" : "rgba(255,255,255,0.1)"}`,
              color:
                i === selectedDuration ? "#a855f7" : "rgba(255,255,255,0.5)",
            }}
          >
            {d.label} (+{d.reward})
          </button>
        ))}
      </div>

      <GlassCard className="flex flex-col items-center py-8">
        <div className="relative" style={{ width: 200, height: 200 }}>
          <svg
            width="200"
            height="200"
            aria-label="Focus timer progress"
            role="img"
            style={{ transform: "rotate(-90deg)" }}
          >
            <title>
              Focus timer: {String(mins).padStart(2, "0")}:
              {String(secs).padStart(2, "0")}
            </title>
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="8"
            />
            <circle
              cx="100"
              cy="100"
              r="80"
              fill="none"
              stroke={completed ? "#4ade80" : "#a855f7"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={
                circumference - (progress / 100) * circumference
              }
              style={{
                transition: "stroke-dashoffset 1s linear",
                filter: `drop-shadow(0 0 8px ${completed ? "#4ade80" : "#a855f7"})`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {completed ? (
              <>
                <span className="text-3xl">🎉</span>
                <span className="text-green-400 font-bold mt-1">
                  +{dur.reward}
                </span>
                <span className="text-xs text-white/40">aura earned!</span>
              </>
            ) : (
              <>
                <span className="text-4xl font-bold text-white tabular-nums">
                  {String(mins).padStart(2, "0")}:
                  {String(secs).padStart(2, "0")}
                </span>
                <span className="text-xs text-white/40 mt-1">
                  {dur.label} session
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <button
            type="button"
            onClick={reset}
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <RotateCcw size={18} className="text-white/60" />
          </button>
          <button
            type="button"
            onClick={() => !completed && setRunning((r) => !r)}
            className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold"
            style={{
              background: completed
                ? "rgba(74,222,128,0.2)"
                : "linear-gradient(135deg, #a855f788, #7c3aed88)",
              border: `2px solid ${completed ? "#4ade80" : "#a855f7"}`,
              boxShadow: `0 0 20px ${completed ? "#4ade8044" : "#a855f744"}`,
            }}
          >
            {running ? <Pause size={24} /> : <Play size={24} />}
          </button>
          <div className="w-12" />
        </div>
      </GlassCard>

      {todaySessions.length > 0 && (
        <GlassCard>
          <div className="flex items-center gap-2 mb-3">
            <Timer size={14} className="text-purple-400" />
            <p className="text-xs text-white/50 uppercase tracking-widest">
              Today's Sessions
            </p>
          </div>
          <div className="space-y-2">
            {todaySessions.map((s) => (
              <div key={s.id} className="flex justify-between items-center">
                <span className="text-sm text-white/70">
                  {s.duration} min focus
                </span>
                <span className="text-sm font-semibold text-purple-400">
                  +{s.auraPoints} aura
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
