import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import ProgressBar from "../../components/ProgressBar";
import { useAuraStore } from "../../store/auraStore";
import type { ActivityLog } from "../../store/auraStore";

interface MissionStep {
  label: string;
  target: number;
  activityType?: string;
  customFn?: (logs: ActivityLog[]) => number;
}

interface MissionDef {
  id: string;
  name: string;
  description: string;
  emoji: string;
  steps: MissionStep[];
  badgeEmoji: string;
  badgeName: string;
  auraReward: number;
}

const MISSIONS: MissionDef[] = [
  {
    id: "scholar_path",
    name: "Scholar Path",
    description: "Dedicate yourself to learning — lectures, questions, tests.",
    emoji: "🎓",
    steps: [
      { label: "50 Lectures", target: 50, activityType: "lecture" },
      { label: "500 Questions", target: 500, activityType: "question" },
      { label: "5 Tests", target: 5, activityType: "test" },
    ],
    badgeEmoji: "🎓",
    badgeName: "Scholar",
    auraReward: 15000,
  },
  {
    id: "fitness_freak",
    name: "Fitness Freak",
    description: "Build an iron body through consistent physical training.",
    emoji: "🏋️",
    steps: [
      { label: "20 Exercise Sessions", target: 20, activityType: "exercise" },
      { label: "15 Morning Walks", target: 15, activityType: "morningWalk" },
      { label: "10 Stretch Sessions", target: 10, activityType: "stretchYoga" },
    ],
    badgeEmoji: "💪",
    badgeName: "Athlete",
    auraReward: 12000,
  },
  {
    id: "mind_master",
    name: "Mind Master",
    description: "Train the mind as hard as the body.",
    emoji: "🧘",
    steps: [
      {
        label: "30 Meditation Sessions",
        target: 30,
        activityType: "meditation",
      },
      { label: "10 Deep Work Sessions", target: 10, activityType: "deepWork" },
      {
        label: "7 Digital Detox Days",
        target: 7,
        activityType: "digitalDetox",
      },
    ],
    badgeEmoji: "🧘",
    badgeName: "Sage",
    auraReward: 10000,
  },
  {
    id: "no_vice",
    name: "No Vice Life",
    description: "Cut out every vice and emerge pure.",
    emoji: "🛡️",
    steps: [
      { label: "30 NoFap Days", target: 30, activityType: "nofap" },
      {
        label: "14 Days No Social Media",
        target: 14,
        activityType: "noSocialMedia",
      },
      {
        label: "7 Days No Doom Scrolling",
        target: 7,
        customFn: (logs) => {
          const cutoff = Date.now() - 7 * 86400000;
          return logs.some(
            (l) => l.activityType === "doomScrolling" && l.timestamp >= cutoff,
          )
            ? 0
            : 7;
        },
      },
    ],
    badgeEmoji: "🛡️",
    badgeName: "Pure",
    auraReward: 20000,
  },
  {
    id: "builder_path",
    name: "Builder",
    description: "Ship code, build projects, make things.",
    emoji: "🏗️",
    steps: [
      { label: "20 Dev Work Sessions", target: 20, activityType: "devWork" },
      {
        label: "15 Side Project Sessions",
        target: 15,
        activityType: "sideProject",
      },
      { label: "5 Uploads", target: 5, activityType: "uploadShort" },
    ],
    badgeEmoji: "🏗️",
    badgeName: "Builder",
    auraReward: 18000,
  },
  {
    id: "wellness_warrior",
    name: "Wellness Warrior",
    description: "Eat well, hydrate, absorb sunlight.",
    emoji: "🌿",
    steps: [
      { label: "30 Healthy Meals", target: 30, activityType: "healthyMeal" },
      {
        label: "20 Hydration Days (8+ glasses)",
        target: 20,
        activityType: "hydration",
      },
      { label: "15 Sunlight Sessions", target: 15, activityType: "sunlight" },
    ],
    badgeEmoji: "🌿",
    badgeName: "Healthy",
    auraReward: 9000,
  },
  {
    id: "content_creator",
    name: "Content Creator",
    description: "Build an audience and create consistently.",
    emoji: "🎬",
    steps: [
      { label: "10 Gaming Videos", target: 10, activityType: "gamingVideo" },
      { label: "20 Uploads", target: 20, activityType: "uploadShort" },
      { label: "5 Podcasts", target: 5, activityType: "podcast" },
    ],
    badgeEmoji: "🎬",
    badgeName: "Creator",
    auraReward: 11000,
  },
  {
    id: "monk_path",
    name: "The Monk Path",
    description: "Enter a state of discipline, reflection, and gratitude.",
    emoji: "☯️",
    steps: [
      { label: "21 Cold Showers", target: 21, activityType: "coldShower" },
      {
        label: "21 Journaling Entries",
        target: 21,
        activityType: "journaling",
      },
      { label: "30 Gratitude Entries", target: 30, activityType: "gratitude" },
    ],
    badgeEmoji: "☯️",
    badgeName: "Monk",
    auraReward: 13000,
  },
];

function getStepProgress(step: MissionStep, logs: ActivityLog[]): number {
  if (step.customFn) return step.customFn(logs);
  if (!step.activityType) return 0;
  return logs
    .filter((l) => l.activityType === step.activityType)
    .reduce((s, l) => s + l.quantity, 0);
}

export default function Missions() {
  const { activityLogs, completedMissions, claimMission } = useAuraStore();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-xs text-white/40">
        {completedMissions.length}/{MISSIONS.length} missions completed
      </p>
      {MISSIONS.map((mission, mIdx) => {
        const isClaimed = completedMissions.includes(mission.id);
        const isExpanded = expanded === mission.id;
        const stepProgresses = mission.steps.map((s) => ({
          progress: Math.min(getStepProgress(s, activityLogs), s.target),
          target: s.target,
          label: s.label,
        }));
        const allDone = stepProgresses.every((s) => s.progress >= s.target);
        const overallPct =
          stepProgresses.reduce(
            (sum, s) => sum + Math.min(100, (s.progress / s.target) * 100),
            0,
          ) / stepProgresses.length;

        return (
          <GlassCard
            key={mission.id}
            glow={
              allDone && !isClaimed
                ? "#10b981"
                : isClaimed
                  ? "#6366f1"
                  : undefined
            }
          >
            <button
              type="button"
              onClick={() => setExpanded(isExpanded ? null : mission.id)}
              className="w-full text-left"
              data-ocid={`missions.item.${mIdx + 1}`}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  {isClaimed ? mission.badgeEmoji : mission.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-white">
                      {mission.name}
                    </span>
                    {isClaimed && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400">
                        ✓ Done
                      </span>
                    )}
                    {allDone && !isClaimed && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full bg-green-500/20 text-green-400 animate-pulse">
                        Ready!
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1">
                      <ProgressBar
                        value={overallPct}
                        color={
                          isClaimed
                            ? "#6366f1"
                            : allDone
                              ? "#10b981"
                              : "#a855f7"
                        }
                        height={4}
                      />
                    </div>
                    <span className="text-xs text-white/40 flex-shrink-0">
                      {Math.round(overallPct)}%
                    </span>
                  </div>
                </div>
                <div className="text-white/30 text-xs flex-shrink-0">
                  {isExpanded ? "▲" : "▼"}
                </div>
              </div>
            </button>

            {isExpanded && (
              <div className="mt-3 space-y-2 border-t border-white/10 pt-3">
                <p className="text-xs text-white/50 mb-2">
                  {mission.description}
                </p>
                {stepProgresses.map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>{s.label}</span>
                      <span
                        className={
                          s.progress >= s.target
                            ? "text-green-400"
                            : "text-white/40"
                        }
                      >
                        {Math.min(s.progress, s.target).toLocaleString()}/
                        {s.target.toLocaleString()}
                      </span>
                    </div>
                    <ProgressBar
                      value={Math.min(100, (s.progress / s.target) * 100)}
                      color={s.progress >= s.target ? "#22c55e" : "#a855f7"}
                      height={4}
                    />
                  </div>
                ))}
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{mission.badgeEmoji}</span>
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {mission.badgeName} Badge
                      </p>
                      <p className="text-xs text-emerald-400">
                        +{mission.auraReward.toLocaleString()} aura reward
                      </p>
                    </div>
                  </div>
                  {allDone && !isClaimed && (
                    <button
                      type="button"
                      onClick={() =>
                        claimMission(mission.id, mission.auraReward)
                      }
                      data-ocid={`missions.claim.button.${mIdx + 1}`}
                      className="px-4 py-2 rounded-lg bg-green-500/20 text-green-400 border border-green-500/30 text-sm font-bold hover:bg-green-500/30 transition-colors"
                    >
                      Claim!
                    </button>
                  )}
                  {isClaimed && (
                    <span className="text-xs text-indigo-400">
                      Badge earned ✓
                    </span>
                  )}
                  {!allDone && !isClaimed && (
                    <span className="text-xs text-white/30">
                      In progress...
                    </span>
                  )}
                </div>
              </div>
            )}
          </GlassCard>
        );
      })}
    </div>
  );
}
