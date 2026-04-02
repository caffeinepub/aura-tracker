import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";

const ACHIEVEMENTS = [
  {
    id: "first_step",
    emoji: "🌟",
    name: "First Step",
    description: "Log your first activity",
  },
  {
    id: "scholar",
    emoji: "📚",
    name: "Scholar",
    description: "Ask 1000 questions",
  },
  {
    id: "builder",
    emoji: "💻",
    name: "Builder",
    description: "Complete 10 dev work sessions",
  },
  {
    id: "consistent",
    emoji: "🔥",
    name: "Consistent",
    description: "Maintain 7-day daily streak",
  },
  {
    id: "controlled",
    emoji: "🧘",
    name: "Controlled",
    description: "7 days no negative activities",
  },
  {
    id: "disciplined",
    emoji: "💪",
    name: "Disciplined",
    description: "30-day streak",
  },
  {
    id: "chad_rank",
    emoji: "😎",
    name: "Chad Rank",
    description: "Reach 5,000 aura",
  },
  {
    id: "elite_score",
    emoji: "👑",
    name: "Elite Score",
    description: "Reach 30,000 aura",
  },
  // New
  {
    id: "hydration_starter",
    emoji: "💧",
    name: "Hydration Starter",
    description: "Log 5 glasses of water",
  },
  {
    id: "early_bird_3",
    emoji: "🌅",
    name: "Early Bird",
    description: "Wake up early 3 times",
  },
  {
    id: "meditation_master",
    emoji: "🧘",
    name: "Meditation Master",
    description: "Meditate 7 times",
  },
  {
    id: "cold_shower_5",
    emoji: "🚿",
    name: "Ice Warrior",
    description: "Take 5 cold showers",
  },
  {
    id: "no_social_7",
    emoji: "📵",
    name: "Digital Monk",
    description: "7 days off social media",
  },
  {
    id: "deep_work_10",
    emoji: "🧠",
    name: "Deep Worker",
    description: "10 deep work sessions",
  },
  {
    id: "skill_grinder",
    emoji: "🎸",
    name: "Skill Grinder",
    description: "10 skill practice sessions",
  },
  {
    id: "healthy_eater",
    emoji: "🥗",
    name: "Healthy Eater",
    description: "20 healthy meals logged",
  },
  {
    id: "morning_warrior",
    emoji: "🚶",
    name: "Morning Warrior",
    description: "10 morning walks",
  },
  {
    id: "digital_detox_3",
    emoji: "🔕",
    name: "Detox Champion",
    description: "3 digital detox days",
  },
  {
    id: "journaler",
    emoji: "✍️",
    name: "Journaler",
    description: "Write your first journal entry",
  },
  {
    id: "rival_set",
    emoji: "⚔️",
    name: "Rival Set",
    description: "Add your first rival",
  },
  {
    id: "shop_buyer",
    emoji: "🛍️",
    name: "First Purchase",
    description: "Buy something from the shop",
  },
  {
    id: "aura_1000",
    emoji: "⚡",
    name: "Aura Rising",
    description: "Reach 1,000 total aura",
  },
  {
    id: "aura_10000",
    emoji: "🔮",
    name: "Aura Master",
    description: "Reach 10,000 total aura",
  },
  {
    id: "aura_50000",
    emoji: "💫",
    name: "Aura Elite",
    description: "Reach 50,000 total aura",
  },
  {
    id: "aura_100000",
    emoji: "🌌",
    name: "Aura God",
    description: "Reach 100,000 total aura",
  },
  {
    id: "streak_14",
    emoji: "🔥",
    name: "On Fire",
    description: "14-day streak",
  },
  {
    id: "streak_30",
    emoji: "🌋",
    name: "Unstoppable",
    description: "30-day streak",
  },
  {
    id: "streak_100",
    emoji: "💎",
    name: "Legend",
    description: "100-day streak",
  },
  {
    id: "no_neg_14",
    emoji: "🛡️",
    name: "Purified",
    description: "14 days no negative activities",
  },
  {
    id: "no_neg_30",
    emoji: "✨",
    name: "Ascetic",
    description: "30 days no negative activities",
  },
  {
    id: "mission_1",
    emoji: "🎯",
    name: "Mission Complete",
    description: "Complete your first mission",
  },
  {
    id: "mission_5",
    emoji: "🏆",
    name: "Mission Expert",
    description: "Complete 5 missions",
  },
  {
    id: "level_10",
    emoji: "🎖️",
    name: "Level 10",
    description: "Reach Level 10",
  },
  {
    id: "level_25",
    emoji: "🥇",
    name: "Level 25",
    description: "Reach Level 25",
  },
  {
    id: "level_50",
    emoji: "🌠",
    name: "Level 50",
    description: "Reach Level 50",
  },
];

export default function Achievements() {
  const { unlockedAchievements } = useAuraStore();
  const unlocked = unlockedAchievements.length;
  const total = ACHIEVEMENTS.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-white/40">
          {unlocked}/{total} unlocked
        </p>
        <div className="h-1.5 w-32 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-yellow-400 transition-all"
            style={{ width: `${(unlocked / total) * 100}%` }}
          />
        </div>
      </div>
      {ACHIEVEMENTS.map(({ id, emoji, name, description }) => {
        const isUnlocked = unlockedAchievements.includes(id);
        return (
          <GlassCard
            key={id}
            className={isUnlocked ? "" : "opacity-40"}
            glow={isUnlocked ? "#a855f7" : undefined}
          >
            <div className="flex items-center gap-3">
              <div
                className={`text-2xl w-10 h-10 flex items-center justify-center rounded-xl ${isUnlocked ? "bg-purple-500/20" : "bg-white/5"}`}
              >
                {emoji}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-white">
                    {name}
                  </span>
                  {isUnlocked && (
                    <span className="text-xs text-green-400">✓ Unlocked</span>
                  )}
                </div>
                <p className="text-xs text-white/40">{description}</p>
              </div>
              {isUnlocked && (
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              )}
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
