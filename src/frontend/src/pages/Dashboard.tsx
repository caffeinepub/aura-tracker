import {
  Flame,
  Moon,
  Shield,
  Sun,
  Sunset,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { useMemo } from "react";
import AuraOrb from "../components/AuraOrb";
import GlassCard from "../components/GlassCard";
import ProgressBar from "../components/ProgressBar";
import { useAuraStore } from "../store/auraStore";
import {
  formatAura,
  getAuraColor,
  getAuraLabel,
  getLevel,
  getLevelProgress,
  getMomentum,
  getPositiveNegativeRatio,
  getRank,
  getRankProgress,
  getSmartInsights,
  getTimeBasedAura,
  getTitles,
  getTodayAura,
  getTotalAura,
  getWeeklyAura,
} from "../utils/auraUtils";
import { getEffectiveAccentColor, getFrameStyle } from "../utils/shopEffects";

export default function Dashboard() {
  const {
    activityLogs,
    dailyStreak,
    noNegativeStreak,
    username,
    equippedTitle,
    equippedTheme,
    equippedFrame,
  } = useAuraStore();

  const totalAura = useMemo(() => getTotalAura(activityLogs), [activityLogs]);
  const todayAura = useMemo(() => getTodayAura(activityLogs), [activityLogs]);
  const weeklyAura = useMemo(() => getWeeklyAura(activityLogs), [activityLogs]);
  const momentum = useMemo(() => getMomentum(activityLogs), [activityLogs]);
  const timeAura = useMemo(
    () => getTimeBasedAura(activityLogs),
    [activityLogs],
  );
  const rank = useMemo(() => getRank(totalAura), [totalAura]);
  const rankPct = useMemo(() => getRankProgress(totalAura), [totalAura]);
  const level = useMemo(() => getLevel(totalAura), [totalAura]);
  const levelPct = useMemo(() => getLevelProgress(totalAura), [totalAura]);
  const auraColor = useMemo(() => getAuraColor(totalAura), [totalAura]);
  const auraLabel = useMemo(() => getAuraLabel(totalAura), [totalAura]);
  const insights = useMemo(
    () => getSmartInsights(activityLogs, dailyStreak),
    [activityLogs, dailyStreak],
  );
  const titles = useMemo(
    () => getTitles(activityLogs, dailyStreak, noNegativeStreak),
    [activityLogs, dailyStreak, noNegativeStreak],
  );
  const pnRatio = useMemo(
    () => getPositiveNegativeRatio(activityLogs),
    [activityLogs],
  );

  // Shop cosmetic effects
  const accentColor = getEffectiveAccentColor(equippedTheme, auraColor);
  const frameStyle = getFrameStyle(equippedFrame);

  const displayName = username.split("#")[0];

  return (
    <div className="pb-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest">
            Welcome back
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-white/80 font-semibold">{displayName}</p>
            {equippedTitle && (
              <span className="text-[11px] px-2 py-0.5 rounded-full font-semibold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                🏷️ {equippedTitle}
              </span>
            )}
          </div>
        </div>
        <span
          className="text-xs px-2 py-1 rounded-full font-semibold"
          style={{
            background: `${accentColor}22`,
            color: accentColor,
            border: `1px solid ${accentColor}44`,
          }}
        >
          {auraLabel}
        </span>
      </div>

      <div className="flex flex-col items-center py-4">
        <div className="flex items-center justify-between w-full mb-4">
          <div className="flex items-center gap-2 text-sm">
            <Shield size={16} style={{ color: rank.color }} />
            <span style={{ color: rank.color }} className="font-semibold">
              {rank.name}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Flame size={16} className="text-orange-400" />
            <span className="text-orange-400 font-semibold">
              {dailyStreak} day streak
            </span>
          </div>
        </div>

        {/* AuraOrb with optional frame glow */}
        <div
          className="rounded-full"
          style={
            frameStyle ? { boxShadow: frameStyle.glow, padding: 4 } : undefined
          }
        >
          <AuraOrb score={totalAura} size={200} />
        </div>

        {/* Frame label if active */}
        {equippedFrame && frameStyle && (
          <p
            className="text-xs mt-2 font-semibold"
            style={{ color: frameStyle.ring }}
          >
            {frameStyle.label}{" "}
            {equippedFrame.charAt(0).toUpperCase() + equippedFrame.slice(1)}{" "}
            Frame Active
          </p>
        )}

        <div className="w-full mt-4">
          <div className="flex justify-between text-xs text-white/50 mb-1">
            <span>Level {level}</span>
            <span>{Math.round(levelPct)}% to next</span>
          </div>
          <ProgressBar value={levelPct} color={accentColor} height={10} />
        </div>
        <div className="w-full mt-3">
          <div className="flex justify-between text-xs text-white/50 mb-1">
            <span>Rank: {rank.name}</span>
            <span>{Math.round(rankPct)}%</span>
          </div>
          <ProgressBar value={rankPct} color={rank.color} height={6} />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 mb-1">Today</p>
          <p
            className={`text-lg font-bold ${todayAura >= 0 ? "text-green-400" : "text-red-400"}`}
          >
            {todayAura >= 0 ? "+" : ""}
            {formatAura(todayAura)}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 mb-1">Weekly</p>
          <p
            className={`text-lg font-bold ${weeklyAura >= 0 ? "text-blue-400" : "text-red-400"}`}
          >
            {weeklyAura >= 0 ? "+" : ""}
            {formatAura(weeklyAura)}
          </p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 mb-1">Momentum</p>
          <div className="flex items-center justify-center gap-1">
            {momentum >= 0 ? (
              <TrendingUp size={14} className="text-green-400" />
            ) : (
              <TrendingDown size={14} className="text-red-400" />
            )}
            <p
              className={`text-lg font-bold ${momentum >= 0 ? "text-green-400" : "text-red-400"}`}
            >
              {formatAura(Math.abs(momentum))}
            </p>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
          Aura Balance
        </p>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs text-red-400">NEG</span>
          <div
            className="flex-1 h-3 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pnRatio.ratio}%`,
                background: `linear-gradient(90deg, #ef4444, ${accentColor})`,
              }}
            />
          </div>
          <span className="text-xs text-green-400">POS</span>
        </div>
        <div className="flex justify-between text-xs text-white/30">
          <span>{formatAura(pnRatio.negative)} lost</span>
          <span>{Math.round(pnRatio.ratio)}% positive</span>
          <span>{formatAura(pnRatio.positive)} gained</span>
        </div>
      </GlassCard>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Time Breakdown
        </p>
        <div className="grid grid-cols-3 gap-2">
          {[
            {
              label: "Morning",
              icon: Sun,
              aura: timeAura.morning,
              color: "#fbbf24",
            },
            {
              label: "Afternoon",
              icon: Sunset,
              aura: timeAura.afternoon,
              color: "#f97316",
            },
            {
              label: "Night",
              icon: Moon,
              aura: timeAura.night,
              color: "#818cf8",
            },
          ].map(({ label, icon: Icon, aura, color }) => (
            <div
              key={label}
              className="text-center p-2 rounded-xl"
              style={{ background: `${color}11` }}
            >
              <Icon size={16} style={{ color }} className="mx-auto mb-1" />
              <p className="text-xs text-white/50">{label}</p>
              <p className="text-sm font-bold" style={{ color }}>
                {aura >= 0 ? "+" : ""}
                {formatAura(aura)}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        <GlassCard>
          <div className="flex items-center gap-2 mb-1">
            <Flame size={16} className="text-orange-400" />
            <span className="text-xs text-white/50">Daily Streak</span>
          </div>
          <p className="text-2xl font-bold text-orange-400">{dailyStreak}</p>
          <p className="text-xs text-white/30">days</p>
        </GlassCard>
        <GlassCard>
          <div className="flex items-center gap-2 mb-1">
            <Shield size={16} className="text-emerald-400" />
            <span className="text-xs text-white/50">Clean Streak</span>
          </div>
          <p className="text-2xl font-bold text-emerald-400">
            {noNegativeStreak}
          </p>
          <p className="text-xs text-white/30">days clean</p>
        </GlassCard>
      </div>

      {(titles.length > 0 || equippedTitle) && (
        <GlassCard>
          <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
            Titles
          </p>
          <div className="flex flex-wrap gap-2">
            {equippedTitle && (
              <span
                className="text-xs px-3 py-1 rounded-full font-semibold border"
                style={{
                  background: `${accentColor}22`,
                  color: accentColor,
                  borderColor: `${accentColor}44`,
                }}
              >
                🏷️ {equippedTitle}
              </span>
            )}
            {titles
              .filter((t) => t !== equippedTitle)
              .map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1 rounded-full font-semibold"
                  style={{
                    background: `${auraColor}22`,
                    color: auraColor,
                    border: `1px solid ${auraColor}44`,
                  }}
                >
                  {t}
                </span>
              ))}
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Smart Insights
        </p>
        <div className="space-y-2">
          {insights.map((insight) => (
            <div key={insight} className="flex items-start gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                style={{ background: accentColor }}
              />
              <p className="text-sm text-white/70">{insight}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
