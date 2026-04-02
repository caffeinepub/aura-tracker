import { useMemo } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";
import { ACTIVITY_CONFIG } from "../../utils/auraUtils";

const TRACKED_HABITS = [
  { key: "exercise", color: "#ef4444" },
  { key: "meditation", color: "#a855f7" },
  { key: "earlyBird", color: "#fbbf24" },
  { key: "reading", color: "#3b82f6" },
  { key: "coldShower", color: "#22d3ee" },
  { key: "hydration", color: "#60a5fa" },
  { key: "deepWork", color: "#8b5cf6" },
  { key: "noSocialMedia", color: "#10b981" },
  { key: "skillPractice", color: "#f59e0b" },
  { key: "sleepOnTime", color: "#6366f1" },
  { key: "morningWalk", color: "#84cc16" },
];

const DAYS = 30;

function getDayKey(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().split("T")[0];
}

function getIntensityStyle(count: number, color: string): string {
  if (count === 0) return "rgba(255,255,255,0.05)";
  if (count === 1) return `${color}55`;
  if (count <= 3) return `${color}99`;
  return color;
}

export default function HabitsTracker() {
  const { activityLogs } = useAuraStore();

  const dayKeys = useMemo(
    () => Array.from({ length: DAYS }, (_, i) => getDayKey(DAYS - 1 - i)),
    [],
  );

  const habitData = useMemo(() => {
    return TRACKED_HABITS.map((habit) => {
      const cfg = ACTIVITY_CONFIG[habit.key];
      let streak = 0;
      for (let i = 0; i < DAYS; i++) {
        const key = getDayKey(i);
        const dayStart = new Date(`${key}T00:00:00`).getTime();
        const dayEnd = dayStart + 86400000;
        const count = activityLogs
          .filter(
            (l) =>
              l.activityType === habit.key &&
              l.timestamp >= dayStart &&
              l.timestamp < dayEnd,
          )
          .reduce((s, l) => s + l.quantity, 0);
        if (count > 0) streak++;
        else if (i > 0) break;
      }
      const dayCounts = dayKeys.map((key) => {
        const dayStart = new Date(`${key}T00:00:00`).getTime();
        const dayEnd = dayStart + 86400000;
        return activityLogs
          .filter(
            (l) =>
              l.activityType === habit.key &&
              l.timestamp >= dayStart &&
              l.timestamp < dayEnd,
          )
          .reduce((s, l) => s + l.quantity, 0);
      });
      return { ...habit, cfg, streak, dayCounts };
    });
  }, [activityLogs, dayKeys]);

  const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const headerLabels = dayKeys.map(
    (key) => DOW[new Date(`${key}T12:00:00`).getDay()],
  );

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/40">Last 30 days activity heatmap</p>

      <GlassCard className="overflow-x-auto">
        <div className="flex gap-0.5 mb-1">
          <div className="w-32 flex-shrink-0" />
          <div className="flex gap-0.5 min-w-0">
            {headerLabels.map((d, i) => (
              <div
                key={dayKeys[i]}
                className="w-5 flex-shrink-0 text-center text-white/20"
                style={{ fontSize: "8px" }}
              >
                {d}
              </div>
            ))}
          </div>
        </div>

        {habitData.map((habit) => (
          <div key={habit.key} className="flex items-center gap-0.5 mb-1.5">
            <div className="w-32 flex-shrink-0 flex items-center gap-1.5">
              <span className="text-sm">{habit.cfg?.emoji}</span>
              <div className="min-w-0">
                <p
                  className="text-white/70 truncate"
                  style={{ fontSize: "10px" }}
                >
                  {habit.cfg?.label}
                </p>
                {habit.streak > 0 && (
                  <p style={{ fontSize: "9px", color: habit.color }}>
                    🔥 {habit.streak}d
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-0.5">
              {habit.dayCounts.map((count, i) => (
                <div
                  key={dayKeys[i]}
                  className="w-5 h-5 rounded-sm flex-shrink-0"
                  style={{ background: getIntensityStyle(count, habit.color) }}
                  title={`${dayKeys[i]}: ${count}`}
                />
              ))}
            </div>
          </div>
        ))}
      </GlassCard>

      <GlassCard className="flex items-center gap-3">
        <span className="text-xs text-white/40">Intensity:</span>
        <div className="flex items-center gap-1">
          {[0, 1, 2, 4].map((v) => (
            <div
              key={v}
              className="w-4 h-4 rounded-sm"
              style={{ background: getIntensityStyle(v, "#a855f7") }}
            />
          ))}
        </div>
        <span className="text-xs text-white/30">None → Low → Med → High</span>
      </GlassCard>
    </div>
  );
}
