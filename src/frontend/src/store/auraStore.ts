import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getLevel } from "../utils/auraUtils";

export interface ActivityLog {
  id: string;
  activityType: string;
  quantity: number;
  auraPoints: number;
  timestamp: number;
}

export interface FocusSession {
  id: string;
  duration: number;
  auraPoints: number;
  timestamp: number;
}

export interface CustomTask {
  id: string;
  name: string;
  emoji: string;
  pointsPerUnit: number;
  unitLabel: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  prompt: string;
  text: string;
  timestamp: number;
}

export interface Rival {
  id: string;
  name: string;
  aura: number;
  level: number;
  rankName: string;
}

export interface AuraStore {
  username: string;
  createdAt: number;
  activityLogs: ActivityLog[];
  focusSessions: FocusSession[];
  unlockedAchievements: string[];
  challengeProgress: Record<string, number>;
  completedChallenges: string[];
  dailyStreak: number;
  noNegativeStreak: number;
  lastActiveDate: string;
  lastNegativeFreeDate: string;
  customTasks: CustomTask[];
  journalEntries: JournalEntry[];
  rivals: Rival[];
  ownedItems: string[];
  equippedTitle: string;
  equippedTheme: string;
  equippedFrame: string;
  completedMissions: string[];
  missionProgress: Record<string, number>;

  setUsername: (name: string) => void;
  addActivityLog: (log: Omit<ActivityLog, "id">) => void;
  addFocusSession: (session: Omit<FocusSession, "id">) => void;
  unlockAchievement: (id: string) => void;
  updateChallengeProgress: (id: string, value: number) => void;
  completeChallenge: (id: string) => void;
  resetData: () => void;
  addCustomTask: (task: Omit<CustomTask, "id">) => void;
  removeCustomTask: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, "id">) => void;
  addRival: (rival: Omit<Rival, "id">) => void;
  removeRival: (id: string) => void;
  purchaseShopItem: (itemId: string, cost: number) => void;
  equipTitle: (title: string) => void;
  equipTheme: (theme: string) => void;
  equipFrame: (frame: string) => void;
  claimMission: (missionId: string, reward: number) => void;
  updateMissionProgress: (missionId: string, value: number) => void;
}

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function genUsername() {
  return `AuraSeeker#${Math.floor(1000 + Math.random() * 9000)}`;
}

type StoreState = Omit<
  AuraStore,
  | "setUsername"
  | "addActivityLog"
  | "addFocusSession"
  | "unlockAchievement"
  | "updateChallengeProgress"
  | "completeChallenge"
  | "resetData"
  | "addCustomTask"
  | "removeCustomTask"
  | "addJournalEntry"
  | "addRival"
  | "removeRival"
  | "purchaseShopItem"
  | "equipTitle"
  | "equipTheme"
  | "equipFrame"
  | "claimMission"
  | "updateMissionProgress"
>;

const INITIAL: StoreState = {
  username: genUsername(),
  createdAt: Date.now(),
  activityLogs: [],
  focusSessions: [],
  unlockedAchievements: [],
  challengeProgress: {},
  completedChallenges: [],
  dailyStreak: 0,
  noNegativeStreak: 0,
  lastActiveDate: "",
  lastNegativeFreeDate: "",
  customTasks: [],
  journalEntries: [],
  rivals: [],
  ownedItems: [],
  equippedTitle: "",
  equippedTheme: "",
  equippedFrame: "",
  completedMissions: [],
  missionProgress: {},
};

export const useAuraStore = create<AuraStore>()(
  persist(
    (set, get) => ({
      ...INITIAL,

      setUsername: (name) => set({ username: name }),

      addActivityLog: (log) => {
        const newLog: ActivityLog = { ...log, id: genId() };
        const today = todayStr();
        const state = get();
        let dailyStreak = state.dailyStreak;
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];
        if (state.lastActiveDate === today) {
          // same day
        } else if (state.lastActiveDate === yesterdayStr) {
          dailyStreak = state.dailyStreak + 1;
        } else {
          dailyStreak = 1;
        }
        let noNegativeStreak = state.noNegativeStreak;
        if (log.auraPoints < 0) {
          noNegativeStreak = 0;
        } else {
          if (state.lastNegativeFreeDate === today) {
            // same day
          } else if (state.lastNegativeFreeDate === yesterdayStr) {
            noNegativeStreak = state.noNegativeStreak + 1;
          } else if (state.lastNegativeFreeDate === "") {
            noNegativeStreak = 1;
          }
        }
        set((s) => ({
          activityLogs: [...s.activityLogs, newLog],
          dailyStreak,
          noNegativeStreak: log.auraPoints < 0 ? 0 : noNegativeStreak,
          lastActiveDate: today,
          lastNegativeFreeDate:
            log.auraPoints < 0 ? s.lastNegativeFreeDate : today,
        }));
        const updated = get();
        checkAchievements(updated, set);
      },

      addFocusSession: (session) => {
        const newSession: FocusSession = { ...session, id: genId() };
        set((s) => ({ focusSessions: [...s.focusSessions, newSession] }));
        get().addActivityLog({
          activityType: "focusSession",
          quantity: 1,
          auraPoints: session.auraPoints,
          timestamp: session.timestamp,
        });
      },

      unlockAchievement: (id) => {
        set((s) => ({
          unlockedAchievements: s.unlockedAchievements.includes(id)
            ? s.unlockedAchievements
            : [...s.unlockedAchievements, id],
        }));
      },

      updateChallengeProgress: (id, value) => {
        set((s) => ({
          challengeProgress: { ...s.challengeProgress, [id]: value },
        }));
      },

      completeChallenge: (id) => {
        set((s) => ({
          completedChallenges: s.completedChallenges.includes(id)
            ? s.completedChallenges
            : [...s.completedChallenges, id],
        }));
      },

      resetData: () => {
        set({ ...INITIAL, username: genUsername(), createdAt: Date.now() });
      },

      addCustomTask: (task) => {
        const newTask: CustomTask = { ...task, id: genId() };
        set((s) => ({ customTasks: [...s.customTasks, newTask] }));
      },

      removeCustomTask: (id) => {
        set((s) => ({ customTasks: s.customTasks.filter((t) => t.id !== id) }));
      },

      addJournalEntry: (entry) => {
        const newEntry: JournalEntry = { ...entry, id: genId() };
        set((s) => ({ journalEntries: [...s.journalEntries, newEntry] }));
        const updated = get();
        checkAchievements(updated, set);
      },

      addRival: (rival) => {
        const newRival: Rival = { ...rival, id: genId() };
        set((s) => ({ rivals: [...s.rivals, newRival] }));
        const updated = get();
        checkAchievements(updated, set);
      },

      removeRival: (id) => {
        set((s) => ({ rivals: s.rivals.filter((r) => r.id !== id) }));
      },

      purchaseShopItem: (itemId, cost) => {
        set((s) => ({
          ownedItems: s.ownedItems.includes(itemId)
            ? s.ownedItems
            : [...s.ownedItems, itemId],
        }));
        get().addActivityLog({
          activityType: "shopPurchase",
          quantity: 1,
          auraPoints: -cost,
          timestamp: Date.now(),
        });
        const updated = get();
        checkAchievements(updated, set);
      },

      equipTitle: (title) => set({ equippedTitle: title }),
      equipTheme: (theme) => set({ equippedTheme: theme }),
      equipFrame: (frame) => set({ equippedFrame: frame }),

      claimMission: (missionId, reward) => {
        set((s) => ({
          completedMissions: s.completedMissions.includes(missionId)
            ? s.completedMissions
            : [...s.completedMissions, missionId],
        }));
        get().addActivityLog({
          activityType: "missionReward",
          quantity: 1,
          auraPoints: reward,
          timestamp: Date.now(),
        });
        const updated = get();
        checkAchievements(updated, set);
      },

      updateMissionProgress: (missionId, value) => {
        set((s) => ({
          missionProgress: { ...s.missionProgress, [missionId]: value },
        }));
      },
    }),
    { name: "aura_tracker_data" },
  ),
);

function checkAchievements(
  state: AuraStore,
  set: (fn: (s: AuraStore) => Partial<AuraStore>) => void,
) {
  const toUnlock: string[] = [];
  const logs = state.activityLogs;
  const totalAura = logs.reduce((s, l) => s + l.auraPoints, 0);

  if (logs.length >= 1) toUnlock.push("first_step");

  const questions = logs
    .filter((l) => l.activityType === "question")
    .reduce((s, l) => s + l.quantity, 0);
  if (questions >= 1000) toUnlock.push("scholar");

  const devSessions = logs.filter((l) => l.activityType === "devWork").length;
  if (devSessions >= 10) toUnlock.push("builder");

  if (state.dailyStreak >= 7) toUnlock.push("consistent");
  if (state.noNegativeStreak >= 7) toUnlock.push("controlled");
  if (state.dailyStreak >= 30) toUnlock.push("disciplined");
  if (totalAura >= 5000) toUnlock.push("chad_rank");
  if (totalAura >= 30000) toUnlock.push("elite_score");

  const hydrationGlasses = logs
    .filter((l) => l.activityType === "hydration")
    .reduce((s, l) => s + l.quantity, 0);
  if (hydrationGlasses >= 5) toUnlock.push("hydration_starter");

  const earlyBirdCount = logs
    .filter((l) => l.activityType === "earlyBird")
    .reduce((s, l) => s + l.quantity, 0);
  if (earlyBirdCount >= 3) toUnlock.push("early_bird_3");

  const meditationCount = logs
    .filter((l) => l.activityType === "meditation")
    .reduce((s, l) => s + l.quantity, 0);
  if (meditationCount >= 7) toUnlock.push("meditation_master");

  const coldShowerCount = logs
    .filter((l) => l.activityType === "coldShower")
    .reduce((s, l) => s + l.quantity, 0);
  if (coldShowerCount >= 5) toUnlock.push("cold_shower_5");

  const noSocialCount = logs
    .filter((l) => l.activityType === "noSocialMedia")
    .reduce((s, l) => s + l.quantity, 0);
  if (noSocialCount >= 7) toUnlock.push("no_social_7");

  const deepWorkCount = logs
    .filter((l) => l.activityType === "deepWork")
    .reduce((s, l) => s + l.quantity, 0);
  if (deepWorkCount >= 10) toUnlock.push("deep_work_10");

  const skillPracticeCount = logs
    .filter((l) => l.activityType === "skillPractice")
    .reduce((s, l) => s + l.quantity, 0);
  if (skillPracticeCount >= 10) toUnlock.push("skill_grinder");

  const healthyMealCount = logs
    .filter((l) => l.activityType === "healthyMeal")
    .reduce((s, l) => s + l.quantity, 0);
  if (healthyMealCount >= 20) toUnlock.push("healthy_eater");

  const morningWalkCount = logs
    .filter((l) => l.activityType === "morningWalk")
    .reduce((s, l) => s + l.quantity, 0);
  if (morningWalkCount >= 10) toUnlock.push("morning_warrior");

  const digitalDetoxCount = logs
    .filter((l) => l.activityType === "digitalDetox")
    .reduce((s, l) => s + l.quantity, 0);
  if (digitalDetoxCount >= 3) toUnlock.push("digital_detox_3");

  if (state.journalEntries.length >= 1) toUnlock.push("journaler");
  if (state.rivals.length >= 1) toUnlock.push("rival_set");
  if (state.ownedItems.length >= 1) toUnlock.push("shop_buyer");

  if (totalAura >= 1000) toUnlock.push("aura_1000");
  if (totalAura >= 10000) toUnlock.push("aura_10000");
  if (totalAura >= 50000) toUnlock.push("aura_50000");
  if (totalAura >= 100000) toUnlock.push("aura_100000");

  if (state.dailyStreak >= 14) toUnlock.push("streak_14");
  if (state.dailyStreak >= 30) toUnlock.push("streak_30");
  if (state.dailyStreak >= 100) toUnlock.push("streak_100");

  if (state.noNegativeStreak >= 14) toUnlock.push("no_neg_14");
  if (state.noNegativeStreak >= 30) toUnlock.push("no_neg_30");

  if (state.completedMissions.length >= 1) toUnlock.push("mission_1");
  if (state.completedMissions.length >= 5) toUnlock.push("mission_5");

  const level = getLevel(totalAura);
  if (level >= 10) toUnlock.push("level_10");
  if (level >= 25) toUnlock.push("level_25");
  if (level >= 50) toUnlock.push("level_50");

  const newOnes = toUnlock.filter(
    (id) => !state.unlockedAchievements.includes(id),
  );
  if (newOnes.length > 0) {
    set((s) => ({
      unlockedAchievements: [
        ...new Set([...s.unlockedAchievements, ...newOnes]),
      ],
    }));
  }
}
