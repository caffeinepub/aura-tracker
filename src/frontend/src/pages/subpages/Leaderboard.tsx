import { RefreshCw } from "lucide-react";
import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";
import {
  formatAura,
  getAuraColor,
  getLevel,
  getRank,
  getTotalAura,
} from "../../utils/auraUtils";
import { BOT_USERS, getBotTodayGrowth } from "../../utils/botData";
import {
  getEffectiveAccentColor,
  getFrameStyle,
} from "../../utils/shopEffects";

export default function Leaderboard() {
  const {
    username,
    activityLogs,
    dailyStreak,
    equippedTitle,
    equippedTheme,
    equippedFrame,
  } = useAuraStore();
  const [refreshCount, setRefreshCount] = useState(0);

  const totalAura = getTotalAura(activityLogs);
  const userRank = getRank(totalAura);
  const userLevel = getLevel(totalAura);
  const auraColor = getAuraColor(totalAura);
  const accentColor = getEffectiveAccentColor(equippedTheme, auraColor);
  const frameStyle = getFrameStyle(equippedFrame);

  const combined = [
    ...BOT_USERS.map((b) => ({
      id: b.id,
      name: b.name,
      aura: b.aura,
      level: b.level,
      rankName: b.rankName,
      rankColor: b.rankColor,
      streak: b.streak,
      isYou: false,
      todayGrowth: getBotTodayGrowth(b.id),
      title: "",
    })),
    {
      id: "you",
      name: username || "You",
      aura: totalAura,
      level: userLevel,
      rankName: userRank.name,
      rankColor: userRank.color,
      streak: dailyStreak,
      isYou: true,
      todayGrowth: 0,
      title: equippedTitle,
    },
  ]
    .sort((a, b) => b.aura - a.aura)
    .map((entry, idx) => ({ ...entry, position: idx + 1 }));

  const userEntry = combined.find((e) => e.isYou);

  function positionStyle(pos: number) {
    if (pos === 1) return { bg: "#fbbf2433", color: "#fbbf24" };
    if (pos === 2) return { bg: "#94a3b833", color: "#94a3b8" };
    if (pos === 3) return { bg: "#f9731633", color: "#f97316" };
    return { bg: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)" };
  }

  void refreshCount;

  return (
    <div className="space-y-4">
      <GlassCard
        className="flex items-center justify-between"
        glow={accentColor}
      >
        <div>
          <h3 className="text-base font-bold text-white">
            🏆 Global Leaderboard
          </h3>
          <p className="text-xs text-white/40 mt-0.5">
            {combined.length} rankers · Your rank:{" "}
            <span style={{ color: accentColor }} className="font-semibold">
              #{userEntry?.position}
            </span>
          </p>
        </div>
        <button
          type="button"
          data-ocid="leaderboard.button"
          onClick={() => setRefreshCount((c) => c + 1)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors"
          style={{ color: accentColor, borderColor: `${accentColor}44` }}
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </GlassCard>

      <div className="space-y-1.5">
        {combined.map(
          ({
            id,
            name,
            aura,
            level,
            rankName,
            rankColor,
            streak,
            isYou,
            position,
            todayGrowth,
            title,
          }) => {
            const ps = positionStyle(position);
            const cardGlow = isYou
              ? frameStyle
                ? frameStyle.ring
                : accentColor
              : undefined;

            const card = (
              <GlassCard
                key={id}
                className="flex items-center gap-2.5 py-2.5"
                glow={cardGlow}
              >
                <span
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: ps.bg, color: ps.color }}
                >
                  {position}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`text-sm font-semibold truncate ${isYou ? "text-white" : "text-white/80"}`}
                    >
                      {name}
                    </span>
                    {isYou && (
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0"
                        style={{
                          background: `${accentColor}33`,
                          color: accentColor,
                        }}
                      >
                        You
                      </span>
                    )}
                    {isYou && title && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 flex-shrink-0">
                        🏷️ {title}
                      </span>
                    )}
                    {isYou && equippedFrame && (
                      <span className="text-[11px] flex-shrink-0">
                        {getFrameStyle(equippedFrame)?.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className="text-[10px] font-semibold"
                      style={{ color: rankColor }}
                    >
                      {rankName}
                    </span>
                    <span className="text-[10px] text-white/30">
                      Lv.{level}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] text-orange-400 flex-shrink-0">
                  🔥 {streak}
                </span>

                {todayGrowth !== 0 && (
                  <div className="flex flex-col items-center flex-shrink-0 min-w-[36px]">
                    <span
                      className={`text-[10px] font-bold leading-none ${todayGrowth > 0 ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {todayGrowth > 0 ? "+" : ""}
                      {todayGrowth.toLocaleString()}
                    </span>
                    <span className="text-[9px] text-white/25 leading-none mt-0.5">
                      today
                    </span>
                  </div>
                )}

                <span
                  className="text-sm font-bold flex-shrink-0 min-w-[52px] text-right"
                  style={{ color: isYou ? accentColor : rankColor }}
                >
                  {formatAura(aura)}
                </span>
              </GlassCard>
            );

            // Wrap user's card in a div with frame glow if frame is equipped
            if (isYou && frameStyle) {
              return (
                <div
                  key={id}
                  style={{ boxShadow: frameStyle.glow, borderRadius: 16 }}
                >
                  {card}
                </div>
              );
            }
            return card;
          },
        )}
      </div>
    </div>
  );
}
