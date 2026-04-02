import { Check, Edit2 } from "lucide-react";
import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import ProgressBar from "../../components/ProgressBar";
import { useAuraStore } from "../../store/auraStore";
import {
  formatAura,
  getAuraColor,
  getLevel,
  getLevelProgress,
  getRank,
  getRankProgress,
  getTitles,
  getTotalAura,
} from "../../utils/auraUtils";

export default function Profile() {
  const {
    username,
    createdAt,
    activityLogs,
    dailyStreak,
    noNegativeStreak,
    setUsername,
  } = useAuraStore();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(username);

  const totalAura = getTotalAura(activityLogs);
  const rank = getRank(totalAura);
  const level = getLevel(totalAura);
  const levelPct = getLevelProgress(totalAura);
  const rankPct = getRankProgress(totalAura);
  const auraColor = getAuraColor(totalAura);
  const titles = getTitles(activityLogs, dailyStreak, noNegativeStreak);
  const positive = activityLogs
    .filter((l) => l.auraPoints > 0)
    .reduce((s, l) => s + l.auraPoints, 0);
  const negative = Math.abs(
    activityLogs
      .filter((l) => l.auraPoints < 0)
      .reduce((s, l) => s + l.auraPoints, 0),
  );
  const daysSince = Math.floor((Date.now() - createdAt) / 86400000) + 1;

  return (
    <div className="space-y-4">
      <GlassCard className="flex flex-col items-center py-6">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold mb-3"
          style={{
            background: `${auraColor}22`,
            border: `3px solid ${auraColor}`,
            boxShadow: `0 0 30px ${auraColor}55`,
          }}
        >
          {username[0]?.toUpperCase()}
        </div>
        {editing ? (
          <div className="flex items-center gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="bg-white/10 rounded-lg px-3 py-1 text-white text-sm border border-white/20 outline-none"
            />
            <button
              type="button"
              onClick={() => {
                setUsername(draft);
                setEditing(false);
              }}
            >
              <Check size={16} className="text-green-400" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">{username}</span>
            <button type="button" onClick={() => setEditing(true)}>
              <Edit2 size={14} className="text-white/40" />
            </button>
          </div>
        )}
        <span
          className="text-sm mt-1 font-semibold"
          style={{ color: rank.color }}
        >
          {rank.name}
        </span>
        {titles.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2 justify-center">
            {titles.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${auraColor}22`, color: auraColor }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard>
        <p className="text-xs text-white/50 mb-1">Level {level}</p>
        <ProgressBar value={levelPct} color={auraColor} />
        <p className="text-xs text-white/50 mt-3 mb-1">
          Rank Progress ({rank.name})
        </p>
        <ProgressBar value={rankPct} color={rank.color} />
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        {[
          {
            label: "Total Aura",
            value: formatAura(totalAura),
            color: auraColor,
          },
          {
            label: "Gained",
            value: `+${formatAura(positive)}`,
            color: "#4ade80",
          },
          {
            label: "Lost",
            value: `-${formatAura(negative)}`,
            color: "#f87171",
          },
          { label: "Days Tracked", value: String(daysSince), color: "#94a3b8" },
          {
            label: "Activities",
            value: String(activityLogs.length),
            color: "#fbbf24",
          },
          { label: "Daily Streak", value: `${dailyStreak}d`, color: "#f97316" },
        ].map(({ label, value, color }) => (
          <GlassCard key={label} className="text-center">
            <p className="text-xs text-white/40 mb-1">{label}</p>
            <p className="text-lg font-bold" style={{ color }}>
              {value}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
