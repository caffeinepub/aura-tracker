import { CheckCircle, Circle, Trophy } from "lucide-react";
import { useMemo } from "react";
import GlassCard from "../components/GlassCard";
import ProgressBar from "../components/ProgressBar";
import { useAuraStore } from "../store/auraStore";
import { getLevel } from "../utils/auraUtils";
import { getTotalAura } from "../utils/auraUtils";

interface Challenge {
  id: string;
  name: string;
  description: string;
  reward: number;
  type: "daily" | "weekly" | "hardcore";
  target: number;
  getProgress: (
    logs: ReturnType<typeof useAuraStore.getState>["activityLogs"],
    streak?: number,
  ) => number;
}

const getToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
const getWeekAgo = () => Date.now() - 7 * 86400000;

const CHALLENGES: Challenge[] = [
  // Daily
  {
    id: "daily_lectures",
    name: "2 Lectures",
    description: "Complete 2 lectures today",
    reward: 100,
    type: "daily",
    target: 2,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "lecture" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_questions",
    name: "30 Questions",
    description: "Answer 30 questions today",
    reward: 30,
    type: "daily",
    target: 30,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "question" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_no_reels",
    name: "No Reels",
    description: "Avoid reels all day",
    reward: 500,
    type: "daily",
    target: 0,
    getProgress: (logs) =>
      logs
        .filter((l) => l.activityType === "reels" && l.timestamp >= getToday())
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_hydrate",
    name: "Hydrate 8 Glasses",
    description: "Drink 8 glasses of water today",
    reward: 200,
    type: "daily",
    target: 8,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "hydration" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_morning_walk",
    name: "Morning Walk",
    description: "Go for a morning walk today",
    reward: 180,
    type: "daily",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "morningWalk" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_no_social",
    name: "No Social Media Today",
    description: "Stay off social media all day",
    reward: 300,
    type: "daily",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "noSocialMedia" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_sleep_time",
    name: "Sleep on Time",
    description: "Go to bed on time tonight",
    reward: 200,
    type: "daily",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "sleepOnTime" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_deep_work",
    name: "Deep Work Session",
    description: "Complete 1 deep work session today",
    reward: 600,
    type: "daily",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "deepWork" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "daily_gratitude",
    name: "Gratitude Entry",
    description: "Log a gratitude entry today",
    reward: 150,
    type: "daily",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "gratitude" && l.timestamp >= getToday(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  // Weekly
  {
    id: "weekly_lectures",
    name: "10 Lectures",
    description: "10 lectures this week",
    reward: 500,
    type: "weekly",
    target: 10,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "lecture" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_test",
    name: "1 Test",
    description: "Take 1 test this week",
    reward: 250,
    type: "weekly",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter((l) => l.activityType === "test" && l.timestamp >= getWeekAgo())
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_dev",
    name: "3 Dev Sessions",
    description: "3 dev work sessions this week",
    reward: 600,
    type: "weekly",
    target: 3,
    getProgress: (logs) =>
      logs.filter(
        (l) => l.activityType === "devWork" && l.timestamp >= getWeekAgo(),
      ).length,
  },
  {
    id: "weekly_deep_work",
    name: "5 Deep Work Sessions",
    description: "Complete 5 deep work sessions this week",
    reward: 1500,
    type: "weekly",
    target: 5,
    getProgress: (logs) =>
      logs
        .filter(
          (l) => l.activityType === "deepWork" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_healthy_meals",
    name: "7 Healthy Meals",
    description: "Eat 7 healthy meals this week",
    reward: 800,
    type: "weekly",
    target: 7,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "healthyMeal" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_skill",
    name: "3 Skill Practice Sessions",
    description: "Practice a skill 3 times this week",
    reward: 1200,
    type: "weekly",
    target: 3,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "skillPractice" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_no_doom",
    name: "No Doom Scrolling",
    description: "Zero doom scrolling this week",
    reward: 1000,
    type: "weekly",
    target: 0,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "doomScrolling" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_morning_walk",
    name: "Morning Walk 5 Days",
    description: "Walk 5 mornings this week",
    reward: 900,
    type: "weekly",
    target: 5,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "morningWalk" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "weekly_digital_detox",
    name: "Digital Detox Day",
    description: "Take 1 digital detox day this week",
    reward: 500,
    type: "weekly",
    target: 1,
    getProgress: (logs) =>
      logs
        .filter(
          (l) =>
            l.activityType === "digitalDetox" && l.timestamp >= getWeekAgo(),
        )
        .reduce((s, l) => s + l.quantity, 0),
  },
  // Hardcore
  {
    id: "hc_no_gaming",
    name: "No Gaming 3 Days",
    description: "3 consecutive days without gaming",
    reward: 3000,
    type: "hardcore",
    target: 3,
    getProgress: (logs) =>
      logs.some(
        (l) =>
          l.activityType === "gaming" &&
          l.timestamp >= Date.now() - 3 * 86400000,
      )
        ? 0
        : 3,
  },
  {
    id: "hc_no_fap",
    name: "No Fap 7 Days",
    description: "7 days without fapping",
    reward: 8000,
    type: "hardcore",
    target: 7,
    getProgress: (logs) =>
      logs.some(
        (l) =>
          l.activityType === "fap" && l.timestamp >= Date.now() - 7 * 86400000,
      )
        ? 0
        : 7,
  },
  {
    id: "hc_deep_work",
    name: "10h Deep Work",
    description: "10 hours of focused work via Focus Mode",
    reward: 5000,
    type: "hardcore",
    target: 600,
    getProgress: (logs) =>
      logs
        .filter((l) => l.activityType === "focusSession")
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "hc_streak_30",
    name: "30-Day Streak",
    description: "Maintain a 30-day daily activity streak",
    reward: 10000,
    type: "hardcore",
    target: 30,
    getProgress: (_logs, streak) => streak ?? 0,
  },
  {
    id: "hc_no_junk_14",
    name: "No Junk Food 14 Days",
    description: "No junk food in the last 14 days",
    reward: 5000,
    type: "hardcore",
    target: 14,
    getProgress: (logs) =>
      logs.some(
        (l) =>
          (l.activityType === "junkFood" ||
            l.activityType === "junkFoodBinge") &&
          l.timestamp >= Date.now() - 14 * 86400000,
      )
        ? 0
        : 14,
  },
  {
    id: "hc_100_deep_work",
    name: "100 Deep Work Sessions",
    description: "Log 100 deep work sessions total",
    reward: 25000,
    type: "hardcore",
    target: 100,
    getProgress: (logs) =>
      logs
        .filter((l) => l.activityType === "deepWork")
        .reduce((s, l) => s + l.quantity, 0),
  },
  {
    id: "hc_level_20",
    name: "Level 20 Achieved",
    description: "Reach Level 20",
    reward: 8000,
    type: "hardcore",
    target: 20,
    getProgress: (logs) => getLevel(getTotalAura(logs)),
  },
];

const TYPE_COLORS = {
  daily: "#22d3ee",
  weekly: "#a855f7",
  hardcore: "#ef4444",
};
const TYPE_LABELS = { daily: "Daily", weekly: "Weekly", hardcore: "Hardcore" };

function isZeroWinChallenge(id: string) {
  return id === "daily_no_reels" || id === "weekly_no_doom";
}

function ChallengeCard({
  challenge,
  logs,
  completedChallenges,
  streak,
  onClaim,
}: {
  challenge: Challenge;
  logs: ReturnType<typeof useAuraStore.getState>["activityLogs"];
  completedChallenges: string[];
  streak: number;
  onClaim: (id: string, reward: number) => void;
}) {
  const progress = useMemo(
    () => challenge.getProgress(logs, streak),
    [challenge, logs, streak],
  );
  const color = TYPE_COLORS[challenge.type];
  const isClaimed = completedChallenges.includes(challenge.id);
  let isComplete: boolean;
  let pct: number;
  if (isZeroWinChallenge(challenge.id)) {
    isComplete = progress === 0 && logs.some((l) => l.timestamp >= getToday());
    pct = isComplete ? 100 : 0;
  } else {
    isComplete = progress >= challenge.target;
    pct = Math.min(100, (progress / challenge.target) * 100);
  }
  return (
    <GlassCard glow={isComplete && !isClaimed ? color : undefined}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            {isClaimed ? (
              <CheckCircle size={14} style={{ color }} />
            ) : (
              <Circle size={14} className="text-white/30" />
            )}
            <span className="font-semibold text-sm text-white">
              {challenge.name}
            </span>
            <span
              className="text-xs px-1.5 py-0.5 rounded-full"
              style={{ background: `${color}22`, color }}
            >
              {TYPE_LABELS[challenge.type]}
            </span>
          </div>
          <p className="text-xs text-white/40 mb-2">{challenge.description}</p>
          {!isZeroWinChallenge(challenge.id) && (
            <div className="mb-2">
              <div className="flex justify-between text-xs text-white/40 mb-1">
                <span>
                  {progress}/{challenge.target}
                </span>
                <span>{Math.round(pct)}%</span>
              </div>
              <ProgressBar value={pct} color={color} height={5} />
            </div>
          )}
          <p className="text-xs" style={{ color }}>
            Reward: +{challenge.reward.toLocaleString()} aura
          </p>
        </div>
        {isComplete && !isClaimed && (
          <button
            type="button"
            onClick={() => onClaim(challenge.id, challenge.reward)}
            className="px-3 py-1.5 rounded-lg text-xs font-bold flex-shrink-0"
            style={{
              background: `${color}33`,
              color,
              border: `1px solid ${color}55`,
            }}
          >
            Claim!
          </button>
        )}
        {isClaimed && <span className="text-xs text-white/30">Claimed</span>}
      </div>
    </GlassCard>
  );
}

export default function Challenges() {
  const {
    activityLogs,
    completedChallenges,
    completeChallenge,
    addActivityLog,
    dailyStreak,
  } = useAuraStore();

  const handleClaim = (id: string, reward: number) => {
    completeChallenge(id);
    addActivityLog({
      activityType: "challengeReward",
      quantity: 1,
      auraPoints: reward,
      timestamp: Date.now(),
    });
  };

  const sections: Array<{
    type: "daily" | "weekly" | "hardcore";
    label: string;
    emoji: string;
  }> = [
    { type: "daily", label: "Daily Challenges", emoji: "🌅" },
    { type: "weekly", label: "Weekly Challenges", emoji: "📅" },
    { type: "hardcore", label: "Hardcore Challenges", emoji: "🔥" },
  ];

  return (
    <div className="pb-6 space-y-5">
      <div className="flex items-center gap-2">
        <Trophy size={18} className="text-yellow-400" />
        <h2 className="text-lg font-bold text-white">Challenges</h2>
      </div>
      {sections.map(({ type, label, emoji }) => (
        <div key={type}>
          <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3">
            {emoji} {label}
          </h3>
          <div className="space-y-3">
            {CHALLENGES.filter((c) => c.type === type).map((c) => (
              <ChallengeCard
                key={c.id}
                challenge={c}
                logs={activityLogs}
                completedChallenges={completedChallenges}
                streak={dailyStreak}
                onClaim={handleClaim}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
