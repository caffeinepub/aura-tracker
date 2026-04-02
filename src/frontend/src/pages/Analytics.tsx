import { useMemo } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import GlassCard from "../components/GlassCard";
import { useAuraStore } from "../store/auraStore";
import { ACTIVITY_CONFIG, formatAura } from "../utils/auraUtils";

const COLORS = [
  "#a855f7",
  "#3b82f6",
  "#22d3ee",
  "#4ade80",
  "#fbbf24",
  "#f97316",
  "#ef4444",
  "#ec4899",
];

export default function Analytics() {
  const { activityLogs } = useAuraStore();

  const weeklyData = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        d.setHours(0, 0, 0, 0);
        const dayEnd = new Date(d);
        dayEnd.setHours(23, 59, 59, 999);
        const dayLogs = activityLogs.filter(
          (l) => l.timestamp >= d.getTime() && l.timestamp <= dayEnd.getTime(),
        );
        const positive = dayLogs
          .filter((l) => l.auraPoints > 0)
          .reduce((s, l) => s + l.auraPoints, 0);
        const negative = dayLogs
          .filter((l) => l.auraPoints < 0)
          .reduce((s, l) => s + Math.abs(l.auraPoints), 0);
        return {
          day: d.toLocaleDateString("en", { weekday: "short" }),
          positive,
          negative: -negative,
          net: positive - negative,
        };
      }),
    [activityLogs],
  );

  const activityBreakdown = useMemo(() => {
    const byType: Record<string, number> = {};
    for (const l of activityLogs) {
      if (l.auraPoints > 0)
        byType[l.activityType] = (byType[l.activityType] || 0) + l.auraPoints;
    }
    return Object.entries(byType)
      .map(([type, value]) => ({
        name: ACTIVITY_CONFIG[type]?.label || type,
        value,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [activityLogs]);

  const posNegSplit = useMemo(() => {
    const positive = activityLogs
      .filter((l) => l.auraPoints > 0)
      .reduce((s, l) => s + l.auraPoints, 0);
    const negative = Math.abs(
      activityLogs
        .filter((l) => l.auraPoints < 0)
        .reduce((s, l) => s + l.auraPoints, 0),
    );
    return [
      { name: "Positive", value: positive },
      { name: "Negative", value: negative },
    ];
  }, [activityLogs]);

  const bestDay = useMemo(
    () =>
      weeklyData.length === 0
        ? null
        : weeklyData.reduce(
            (best, d) => (d.net > best.net ? d : best),
            weeklyData[0],
          ),
    [weeklyData],
  );
  const worstDay = useMemo(
    () =>
      weeklyData.length === 0
        ? null
        : weeklyData.reduce(
            (worst, d) => (d.net < worst.net ? d : worst),
            weeklyData[0],
          ),
    [weeklyData],
  );

  const tooltipStyle = {
    background: "#0f1117",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8,
    color: "#fff",
  };

  return (
    <div className="pb-6 space-y-4">
      <h2 className="text-lg font-bold text-white">Analytics</h2>

      <div className="grid grid-cols-2 gap-3">
        <GlassCard>
          <p className="text-xs text-white/40 mb-1">Best Day</p>
          <p className="text-sm font-bold text-green-400">
            {bestDay?.day || "-"}
          </p>
          <p className="text-xs text-white/40">
            {bestDay ? `+${formatAura(bestDay.net)}` : ""}
          </p>
        </GlassCard>
        <GlassCard>
          <p className="text-xs text-white/40 mb-1">Worst Day</p>
          <p className="text-sm font-bold text-red-400">
            {worstDay?.day || "-"}
          </p>
          <p className="text-xs text-white/40">
            {worstDay ? formatAura(worstDay.net) : ""}
          </p>
        </GlassCard>
      </div>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Last 7 Days
        </p>
        {activityLogs.length === 0 ? (
          <p className="text-center text-white/30 py-8">No data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} barGap={2}>
              <XAxis
                dataKey="day"
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v: number) => [formatAura(Math.abs(v)), ""]}
              />
              <Bar dataKey="positive" fill="#4ade80" radius={[4, 4, 0, 0]} />
              <Bar dataKey="negative" fill="#f87171" radius={[0, 0, 4, 4]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </GlassCard>

      {activityBreakdown.length > 0 && (
        <GlassCard>
          <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
            Activity Breakdown
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={activityBreakdown}
                cx="50%"
                cy="50%"
                outerRadius={70}
                dataKey="value"
                label={({ name }: { name: string }) => name}
                labelLine={false}
              >
                {activityBreakdown.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      COLORS[activityBreakdown.indexOf(entry) % COLORS.length]
                    }
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v: number) => [formatAura(v), "Aura"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      )}

      {(posNegSplit[0].value > 0 || posNegSplit[1].value > 0) && (
        <GlassCard>
          <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
            Positive vs Negative
          </p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={posNegSplit}
                cx="50%"
                cy="50%"
                outerRadius={60}
                dataKey="value"
              >
                <Cell key="pos" fill="#4ade80" />
                <Cell key="neg" fill="#f87171" />
              </Pie>
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(v: number) => [formatAura(v), "Aura"]}
              />
              <Legend
                formatter={(v) => (
                  <span
                    style={{ color: "rgba(255,255,255,0.6)", fontSize: 12 }}
                  >
                    {v}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      )}
    </div>
  );
}
