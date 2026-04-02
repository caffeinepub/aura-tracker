import type { ActivityLog } from "../store/auraStore";

export const ACTIVITY_CONFIG: Record<
  string,
  {
    label: string;
    emoji: string;
    pointsPerUnit: number;
    unitLabel: string;
    isNegative: boolean;
    isSystem?: boolean;
  }
> = {
  podcast: {
    label: "Podcast",
    emoji: "🎧",
    pointsPerUnit: 500,
    unitLabel: "Sessions",
    isNegative: false,
  },
  lecture: {
    label: "Lecture",
    emoji: "📚",
    pointsPerUnit: 120,
    unitLabel: "Lectures",
    isNegative: false,
  },
  exercise: {
    label: "Exercise",
    emoji: "🏋️",
    pointsPerUnit: 300,
    unitLabel: "Sessions",
    isNegative: false,
  },
  meditation: {
    label: "Meditation",
    emoji: "🧘",
    pointsPerUnit: 200,
    unitLabel: "Sessions",
    isNegative: false,
  },
  earlyBird: {
    label: "Early Bird",
    emoji: "🌅",
    pointsPerUnit: 150,
    unitLabel: "Days",
    isNegative: false,
  },
  reading: {
    label: "Reading",
    emoji: "📖",
    pointsPerUnit: 250,
    unitLabel: "Sessions",
    isNegative: false,
  },
  coldShower: {
    label: "Cold Shower",
    emoji: "🚿",
    pointsPerUnit: 100,
    unitLabel: "Times",
    isNegative: false,
  },
  journaling: {
    label: "Journaling",
    emoji: "✍️",
    pointsPerUnit: 100,
    unitLabel: "Entries",
    isNegative: false,
  },
  nofap: {
    label: "NoFap Day",
    emoji: "💪",
    pointsPerUnit: 200,
    unitLabel: "Days",
    isNegative: false,
  },
  question: {
    label: "Question",
    emoji: "❓",
    pointsPerUnit: 1,
    unitLabel: "Questions",
    isNegative: false,
  },
  test: {
    label: "Test",
    emoji: "📝",
    pointsPerUnit: 250,
    unitLabel: "Tests",
    isNegative: false,
  },
  uploadShort: {
    label: "Upload Short",
    emoji: "🎬",
    pointsPerUnit: 25,
    unitLabel: "Uploads",
    isNegative: false,
  },
  gamingVideo: {
    label: "Gaming Video",
    emoji: "🎮",
    pointsPerUnit: 150,
    unitLabel: "Videos",
    isNegative: false,
  },
  devWork: {
    label: "Dev Work",
    emoji: "💻",
    pointsPerUnit: 500,
    unitLabel: "Sessions",
    isNegative: false,
  },
  moneyEarned: {
    label: "Money Earned",
    emoji: "💰",
    pointsPerUnit: 150000,
    unitLabel: "Dollars earned",
    isNegative: false,
  },
  hydration: {
    label: "Hydration",
    emoji: "💧",
    pointsPerUnit: 80,
    unitLabel: "Glasses",
    isNegative: false,
  },
  noSocialMedia: {
    label: "No Social Media",
    emoji: "📵",
    pointsPerUnit: 300,
    unitLabel: "Days",
    isNegative: false,
  },
  skillPractice: {
    label: "Skill Practice",
    emoji: "🎸",
    pointsPerUnit: 400,
    unitLabel: "Sessions",
    isNegative: false,
  },
  sleepOnTime: {
    label: "Sleep on Time",
    emoji: "🌙",
    pointsPerUnit: 200,
    unitLabel: "Days",
    isNegative: false,
  },
  gratitude: {
    label: "Gratitude",
    emoji: "🙏",
    pointsPerUnit: 150,
    unitLabel: "Entries",
    isNegative: false,
  },
  healthyMeal: {
    label: "Healthy Meal",
    emoji: "🥗",
    pointsPerUnit: 120,
    unitLabel: "Meals",
    isNegative: false,
  },
  morningWalk: {
    label: "Morning Walk",
    emoji: "🚶",
    pointsPerUnit: 180,
    unitLabel: "Sessions",
    isNegative: false,
  },
  deepWork: {
    label: "Deep Work",
    emoji: "🧠",
    pointsPerUnit: 600,
    unitLabel: "Sessions",
    isNegative: false,
  },
  digitalDetox: {
    label: "Digital Detox",
    emoji: "🔕",
    pointsPerUnit: 250,
    unitLabel: "Days",
    isNegative: false,
  },
  stretchYoga: {
    label: "Stretch / Yoga",
    emoji: "🤸",
    pointsPerUnit: 150,
    unitLabel: "Sessions",
    isNegative: false,
  },
  learnNew: {
    label: "Learn Something New",
    emoji: "🔬",
    pointsPerUnit: 200,
    unitLabel: "Items",
    isNegative: false,
  },
  networking: {
    label: "Networking",
    emoji: "🤝",
    pointsPerUnit: 300,
    unitLabel: "Interactions",
    isNegative: false,
  },
  sideProject: {
    label: "Side Project",
    emoji: "⚙️",
    pointsPerUnit: 500,
    unitLabel: "Sessions",
    isNegative: false,
  },
  waterFasting: {
    label: "Water Fasting",
    emoji: "🫗",
    pointsPerUnit: 400,
    unitLabel: "Days",
    isNegative: false,
  },
  sunlight: {
    label: "Sunlight Exposure",
    emoji: "☀️",
    pointsPerUnit: 100,
    unitLabel: "Sessions",
    isNegative: false,
  },
  // Negative
  fap: {
    label: "Fap",
    emoji: "❌",
    pointsPerUnit: -5000,
    unitLabel: "Times",
    isNegative: true,
  },
  gaming: {
    label: "Gaming",
    emoji: "🕹️",
    pointsPerUnit: -500,
    unitLabel: "Hours",
    isNegative: true,
  },
  shorts: {
    label: "Shorts",
    emoji: "📱",
    pointsPerUnit: -50,
    unitLabel: "Viewed",
    isNegative: true,
  },
  reels: {
    label: "Reels",
    emoji: "🎥",
    pointsPerUnit: -500,
    unitLabel: "Viewed",
    isNegative: true,
  },
  tmkoc: {
    label: "TMKOC",
    emoji: "📺",
    pointsPerUnit: -5,
    unitLabel: "Episodes",
    isNegative: true,
  },
  junkFood: {
    label: "Junk Food",
    emoji: "🍔",
    pointsPerUnit: -100,
    unitLabel: "Times",
    isNegative: true,
  },
  lateNight: {
    label: "Late Night (past 1am)",
    emoji: "😴",
    pointsPerUnit: -200,
    unitLabel: "Nights",
    isNegative: true,
  },
  skipWorkout: {
    label: "Skipped Workout",
    emoji: "🦥",
    pointsPerUnit: -150,
    unitLabel: "Times",
    isNegative: true,
  },
  socialMediaBinge: {
    label: "Social Media Binge",
    emoji: "📲",
    pointsPerUnit: -300,
    unitLabel: "Hours",
    isNegative: true,
  },
  skippedHydration: {
    label: "Skipped Hydration",
    emoji: "😖",
    pointsPerUnit: -80,
    unitLabel: "Days",
    isNegative: true,
  },
  sleptLate: {
    label: "Slept Late",
    emoji: "💤",
    pointsPerUnit: -150,
    unitLabel: "Days",
    isNegative: true,
  },
  procrastinated: {
    label: "Procrastinated",
    emoji: "🐌",
    pointsPerUnit: -200,
    unitLabel: "Sessions",
    isNegative: true,
  },
  junkFoodBinge: {
    label: "Junk Food Binge",
    emoji: "🍟",
    pointsPerUnit: -250,
    unitLabel: "Meals",
    isNegative: true,
  },
  missedSleepGoal: {
    label: "Missed Sleep Goal",
    emoji: "🛌",
    pointsPerUnit: -200,
    unitLabel: "Nights",
    isNegative: true,
  },
  wastedDay: {
    label: "Wasted Day",
    emoji: "🗑️",
    pointsPerUnit: -500,
    unitLabel: "Days",
    isNegative: true,
  },
  doomScrolling: {
    label: "Doom Scrolling",
    emoji: "📜",
    pointsPerUnit: -150,
    unitLabel: "Hours",
    isNegative: true,
  },
  skippedMorningRoutine: {
    label: "Skipped Morning Routine",
    emoji: "🌀",
    pointsPerUnit: -100,
    unitLabel: "Days",
    isNegative: true,
  },
  // System
  focusSession: {
    label: "Focus Session",
    emoji: "⏱️",
    pointsPerUnit: 0,
    unitLabel: "Sessions",
    isNegative: false,
    isSystem: true,
  },
  challengeReward: {
    label: "Challenge Reward",
    emoji: "🏆",
    pointsPerUnit: 0,
    unitLabel: "Rewards",
    isNegative: false,
    isSystem: true,
  },
  missionReward: {
    label: "Mission Reward",
    emoji: "🎯",
    pointsPerUnit: 0,
    unitLabel: "Rewards",
    isNegative: false,
    isSystem: true,
  },
  shopPurchase: {
    label: "Shop Purchase",
    emoji: "🛍️",
    pointsPerUnit: 0,
    unitLabel: "Purchases",
    isNegative: true,
    isSystem: true,
  },
};

export const RANKS = [
  {
    name: "Broken Noob",
    min: Number.NEGATIVE_INFINITY,
    max: -1001,
    color: "#dc2626",
  },
  { name: "Fallen", min: -1000, max: -501, color: "#ef4444" },
  { name: "Cursed", min: -500, max: -1, color: "#f87171" },
  { name: "Wanderer", min: 0, max: 299, color: "#f97316" },
  { name: "Lost Soul", min: 300, max: 599, color: "#fb923c" },
  { name: "Noob", min: 600, max: 999, color: "#fbbf24" },
  { name: "Pleb", min: 1000, max: 1499, color: "#fcd34d" },
  { name: "Rookie", min: 1500, max: 2499, color: "#fde68a" },
  { name: "Apprentice", min: 2500, max: 3499, color: "#d9f99d" },
  { name: "Grinder", min: 3500, max: 4999, color: "#a3e635" },
  { name: "Hustler", min: 5000, max: 7499, color: "#84cc16" },
  { name: "Soldier", min: 7500, max: 9999, color: "#4ade80" },
  { name: "Warrior", min: 10000, max: 13999, color: "#22c55e" },
  { name: "Fighter", min: 14000, max: 17999, color: "#10b981" },
  { name: "Sigma", min: 18000, max: 23999, color: "#2dd4bf" },
  { name: "Alpha", min: 24000, max: 31999, color: "#14b8a6" },
  { name: "Monk", min: 32000, max: 39999, color: "#06b6d4" },
  { name: "Sage", min: 40000, max: 49999, color: "#38bdf8" },
  { name: "Chad", min: 50000, max: 64999, color: "#60a5fa" },
  { name: "Elite Chad", min: 65000, max: 84999, color: "#818cf8" },
  { name: "Specter", min: 85000, max: 109999, color: "#a78bfa" },
  { name: "Phantom", min: 110000, max: 139999, color: "#c084fc" },
  { name: "Giga Chad", min: 140000, max: 179999, color: "#e879f9" },
  { name: "Legend", min: 180000, max: 229999, color: "#f0abfc" },
  { name: "Deity", min: 230000, max: 289999, color: "#f9a8d4" },
  { name: "Aura God", min: 290000, max: 369999, color: "#a855f7" },
  { name: "Transcendent", min: 370000, max: 459999, color: "#c026d3" },
  { name: "Mythic", min: 460000, max: 569999, color: "#db2777" },
  { name: "Celestial", min: 570000, max: 699999, color: "#fb7185" },
  { name: "Ascended", min: 700000, max: 869999, color: "#fda4af" },
  { name: "Divine", min: 870000, max: 1069999, color: "#fcd34d" },
  { name: "Ethereal", min: 1070000, max: 1299999, color: "#bef264" },
  { name: "Immortal", min: 1300000, max: 1599999, color: "#a78bfa" },
  { name: "Supreme", min: 1600000, max: 1999999, color: "#67e8f9" },
  {
    name: "Omniscient",
    min: 2000000,
    max: Number.POSITIVE_INFINITY,
    color: "#ffffff",
  },
];

export const LEVEL_THRESHOLDS = [
  0, 500, 1200, 2000, 3000, 4500, 6000, 8000, 10500, 13500, 17000, 21000, 25500,
  30500, 36000, 42000, 49000, 56500, 65000, 74000, 84000, 95000, 107000, 120000,
  134000, 149000, 165500, 183000, 202000, 222500, 244500, 268000, 293000,
  319500, 348000, 378000, 410000, 444000, 480000, 518500, 559000, 601500,
  646500, 694000, 744000, 797000, 853000, 912000, 974000, 1039500, 1108500,
  1181000, 1257000, 1337000, 1421000, 1509500, 1602500, 1700000, 1802500,
  1910000, 2023000, 2142000, 2267000, 2398000, 2535500, 2679500, 2830500,
  2988500, 3153500, 3326000, 3506500, 3695000, 3892000, 4097500, 4312000,
  4536000, 4769500, 5013000, 5267000, 5531500, 5807000, 6094000, 6393000,
  6704000, 7028000, 7365000, 7716000, 8081000, 8461000, 8857000, 9270000,
  9701000, 10150000, 10618000, 11106000, 11615000, 12146000, 12700000, 13278000,
  13881000,
];

export function getRank(score: number) {
  return RANKS.find((r) => score >= r.min && score <= r.max) || RANKS[0];
}

export function getRankProgress(score: number) {
  const rank = getRank(score);
  if (rank.max === Number.POSITIVE_INFINITY) return 100;
  const range = rank.max - rank.min;
  const progress = score - rank.min;
  return Math.max(0, Math.min(100, (progress / range) * 100));
}

export function getLevel(score: number): number {
  const s = Math.max(0, score);
  const idx = LEVEL_THRESHOLDS.findIndex((t) => t > s);
  return idx === -1 ? LEVEL_THRESHOLDS.length : Math.max(1, idx);
}

export function getLevelProgress(score: number): number {
  const lvl = getLevel(score);
  if (lvl >= LEVEL_THRESHOLDS.length) return 100;
  const current = LEVEL_THRESHOLDS[lvl - 1] ?? 0;
  const next =
    LEVEL_THRESHOLDS[lvl] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  return Math.max(
    0,
    Math.min(100, ((Math.max(0, score) - current) / (next - current)) * 100),
  );
}

export function getAuraColor(score: number): string {
  if (score < 0) return "#ef4444";
  if (score < 5000) return "#f97316";
  if (score < 15000) return "#eab308";
  if (score < 30000) return "#3b82f6";
  return "#a855f7";
}

export function getAuraGlow(score: number): string {
  const c = getAuraColor(score);
  const intensity = score >= 30000 ? 0.7 : 0.5;
  return `0 0 40px ${c}${Math.round(intensity * 255)
    .toString(16)
    .padStart(2, "0")}, 0 0 80px ${c}33`;
}

export function getAuraLabel(score: number): string {
  if (score < 0) return "Toxic";
  if (score < 5000) return "Low";
  if (score < 15000) return "Medium";
  if (score < 30000) return "High";
  return "Elite";
}

export function getTotalAura(logs: ActivityLog[]): number {
  return logs.reduce((s, l) => s + l.auraPoints, 0);
}

export function getTodayAura(logs: ActivityLog[]): number {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  return logs
    .filter((l) => l.timestamp >= start.getTime())
    .reduce((s, l) => s + l.auraPoints, 0);
}

export function getWeeklyAura(logs: ActivityLog[]): number {
  const since = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return logs
    .filter((l) => l.timestamp >= since)
    .reduce((s, l) => s + l.auraPoints, 0);
}

export function getMomentum(logs: ActivityLog[]): number {
  const now = Date.now();
  const thisWeek = now - 7 * 24 * 60 * 60 * 1000;
  const lastWeek = now - 14 * 24 * 60 * 60 * 1000;
  const tw = logs
    .filter((l) => l.timestamp >= thisWeek)
    .reduce((s, l) => s + l.auraPoints, 0);
  const lw = logs
    .filter((l) => l.timestamp >= lastWeek && l.timestamp < thisWeek)
    .reduce((s, l) => s + l.auraPoints, 0);
  return tw - lw;
}

export function getTimeBasedAura(logs: ActivityLog[]) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayLogs = logs.filter((l) => l.timestamp >= today.getTime());
  let morning = 0;
  let afternoon = 0;
  let night = 0;
  for (const l of todayLogs) {
    const h = new Date(l.timestamp).getHours();
    if (h >= 6 && h < 12) morning += l.auraPoints;
    else if (h >= 12 && h < 18) afternoon += l.auraPoints;
    else night += l.auraPoints;
  }
  return { morning, afternoon, night };
}

export function getSmartInsights(
  logs: ActivityLog[],
  dailyStreak: number,
): string[] {
  const insights: string[] = [];
  if (logs.length === 0) {
    return [
      "Log your first activity to see insights!",
      "Start small — even +1 from a question counts.",
    ];
  }
  const negByType: Record<string, number> = {};
  for (const l of logs.filter((l) => l.auraPoints < 0)) {
    negByType[l.activityType] =
      (negByType[l.activityType] || 0) + Math.abs(l.auraPoints);
  }
  const worstNeg = Object.entries(negByType).sort((a, b) => b[1] - a[1])[0];
  if (worstNeg) {
    const cfg = ACTIVITY_CONFIG[worstNeg[0]];
    insights.push(
      `Most aura lost from ${cfg?.label || worstNeg[0]} (${worstNeg[1].toLocaleString()} pts)`,
    );
  }
  const { morning, afternoon, night } = getTimeBasedAura(logs);
  const best = Math.max(morning, afternoon, night);
  if (best > 0) {
    const period =
      best === morning ? "morning" : best === afternoon ? "afternoon" : "night";
    insights.push(`Best performance in the ${period}`);
  }
  if (dailyStreak >= 3) {
    insights.push(`On a roll! ${dailyStreak}-day streak 🔥`);
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayLogs = logs.filter((l) => l.timestamp >= today.getTime());
    if (todayLogs.length === 0) {
      insights.push(
        "No activities logged today — add one to keep your streak!",
      );
    }
  }
  const reelsWeek = logs
    .filter(
      (l) =>
        l.activityType === "reels" && l.timestamp >= Date.now() - 7 * 86400000,
    )
    .reduce((s, l) => s + l.quantity, 0);
  if (reelsWeek > 3) insights.push("Reels are reducing your weekly growth");
  return insights.slice(0, 3);
}

export function getTitles(
  logs: ActivityLog[],
  dailyStreak: number,
  noNegativeStreak: number,
): string[] {
  const titles: string[] = [];
  if (dailyStreak >= 3) titles.push("Consistent");
  if (noNegativeStreak >= 7) titles.push("Controlled");
  const questions = logs
    .filter((l) => l.activityType === "question")
    .reduce((s, l) => s + l.quantity, 0);
  if (questions >= 1000) titles.push("Scholar");
  const devWork = logs.filter((l) => l.activityType === "devWork").length;
  if (devWork >= 10) titles.push("Builder");
  return titles;
}

export function getPositiveNegativeRatio(logs: ActivityLog[]): {
  positive: number;
  negative: number;
  ratio: number;
} {
  const positive = logs
    .filter((l) => l.auraPoints > 0)
    .reduce((s, l) => s + l.auraPoints, 0);
  const negative = Math.abs(
    logs.filter((l) => l.auraPoints < 0).reduce((s, l) => s + l.auraPoints, 0),
  );
  const total = positive + negative;
  return {
    positive,
    negative,
    ratio: total > 0 ? (positive / total) * 100 : 50,
  };
}

export function formatAura(n: number): string {
  if (Math.abs(n) >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString();
}
