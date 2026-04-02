import { useMemo } from "react";
import GlassCard from "../../components/GlassCard";
import ProgressBar from "../../components/ProgressBar";
import { useAuraStore } from "../../store/auraStore";
import { ACTIVITY_CONFIG, formatAura } from "../../utils/auraUtils";

export default function WeeklyReport() {
  const { activityLogs, dailyStreak } = useAuraStore();

  const weekDays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        d.setHours(0, 0, 0, 0);
        const end = new Date(d);
        end.setHours(23, 59, 59, 999);
        const logs = activityLogs.filter(
          (l) => l.timestamp >= d.getTime() && l.timestamp <= end.getTime(),
        );
        return {
          day: d.toLocaleDateString("en", { weekday: "short" }),
          date: d.toLocaleDateString("en", { month: "short", day: "numeric" }),
          total: logs.reduce((s, l) => s + l.auraPoints, 0),
        };
      }),
    [activityLogs],
  );

  const weekLogs = useMemo(
    () => activityLogs.filter((l) => l.timestamp >= Date.now() - 7 * 86400000),
    [activityLogs],
  );
  const prevWeekLogs = useMemo(
    () =>
      activityLogs.filter(
        (l) =>
          l.timestamp >= Date.now() - 14 * 86400000 &&
          l.timestamp < Date.now() - 7 * 86400000,
      ),
    [activityLogs],
  );

  const thisWeekTotal = weekLogs.reduce((s, l) => s + l.auraPoints, 0);
  const lastWeekTotal = prevWeekLogs.reduce((s, l) => s + l.auraPoints, 0);
  const comparison =
    lastWeekTotal !== 0
      ? ((thisWeekTotal - lastWeekTotal) / Math.abs(lastWeekTotal)) * 100
      : 0;

  const byType: Record<string, number> = {};
  for (const l of weekLogs) {
    byType[l.activityType] = (byType[l.activityType] || 0) + l.auraPoints;
  }
  const best = Object.entries(byType)
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1])[0];
  const worst = Object.entries(byType)
    .filter(([, v]) => v < 0)
    .sort((a, b) => a[1] - b[1])[0];
  const maxAbs = Math.max(...weekDays.map((d) => Math.abs(d.total)), 1);

  return (
    <div className="space-y-4">
      <GlassCard className="text-center">
        <p className="text-xs text-white/40 mb-1">This Week</p>
        <p
          className={`text-3xl font-bold ${thisWeekTotal >= 0 ? "text-green-400" : "text-red-400"}`}
        >
          {thisWeekTotal >= 0 ? "+" : ""}
          {formatAura(thisWeekTotal)}
        </p>
        {lastWeekTotal !== 0 && (
          <p
            className={`text-xs mt-1 ${comparison >= 0 ? "text-green-400" : "text-red-400"}`}
          >
            {comparison >= 0 ? "▲" : "▼"} {Math.abs(Math.round(comparison))}% vs
            last week
          </p>
        )}
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        {best && (
          <GlassCard>
            <p className="text-xs text-white/40 mb-1">Best Activity</p>
            <p className="text-sm font-bold text-green-400">
              {ACTIVITY_CONFIG[best[0]]?.label || best[0]}
            </p>
            <p className="text-xs text-white/30">+{formatAura(best[1])}</p>
          </GlassCard>
        )}
        {worst && (
          <GlassCard>
            <p className="text-xs text-white/40 mb-1">Worst Activity</p>
            <p className="text-sm font-bold text-red-400">
              {ACTIVITY_CONFIG[worst[0]]?.label || worst[0]}
            </p>
            <p className="text-xs text-white/30">{formatAura(worst[1])}</p>
          </GlassCard>
        )}
      </div>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Daily Breakdown
        </p>
        <div className="space-y-3">
          {weekDays.map(({ day, date, total }) => (
            <div key={date}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/60">
                  {day} ({date})
                </span>
                <span
                  className={total >= 0 ? "text-green-400" : "text-red-400"}
                >
                  {total >= 0 ? "+" : ""}
                  {formatAura(total)}
                </span>
              </div>
              <ProgressBar
                value={(Math.abs(total) / maxAbs) * 100}
                color={total >= 0 ? "#4ade80" : "#f87171"}
                height={5}
              />
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <div className="flex justify-between">
          <div>
            <p className="text-xs text-white/40">Daily Streak</p>
            <p className="text-2xl font-bold text-orange-400">{dailyStreak}d</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40">Activities</p>
            <p className="text-2xl font-bold text-blue-400">
              {weekLogs.length}
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
