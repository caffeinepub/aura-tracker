import {
  Activity,
  BarChart2,
  BookOpen,
  Calendar,
  ChevronLeft,
  Medal,
  Settings,
  ShoppingBag,
  Target,
  Timer,
  Trophy,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import GlassCard from "../components/GlassCard";
import Achievements from "./subpages/Achievements";
import CalendarView from "./subpages/CalendarView";
import FocusMode from "./subpages/FocusMode";
import FriendsRival from "./subpages/FriendsRival";
import HabitsTracker from "./subpages/HabitsTracker";
import Journal from "./subpages/Journal";
import Leaderboard from "./subpages/Leaderboard";
import Missions from "./subpages/Missions";
import Profile from "./subpages/Profile";
import SettingsPage from "./subpages/SettingsPage";
import Shop from "./subpages/Shop";
import WeeklyReport from "./subpages/WeeklyReport";

type SubPage =
  | "profile"
  | "achievements"
  | "calendar"
  | "report"
  | "focus"
  | "leaderboard"
  | "settings"
  | "shop"
  | "rivals"
  | "missions"
  | "journal"
  | "habits"
  | null;

const PAGES: Array<{
  id: SubPage;
  label: string;
  icon: React.ElementType;
  color: string;
}> = [
  { id: "profile", label: "Profile", icon: User, color: "#a855f7" },
  { id: "achievements", label: "Achievements", icon: Trophy, color: "#fbbf24" },
  { id: "shop", label: "Shop", icon: ShoppingBag, color: "#f59e0b" },
  { id: "missions", label: "Missions", icon: Target, color: "#10b981" },
  { id: "habits", label: "Habits", icon: Activity, color: "#f97316" },
  { id: "journal", label: "Journal", icon: BookOpen, color: "#6366f1" },
  { id: "rivals", label: "Rivals", icon: Users, color: "#ec4899" },
  { id: "leaderboard", label: "Leaderboard", icon: Medal, color: "#3b82f6" },
  { id: "calendar", label: "Calendar", icon: Calendar, color: "#22d3ee" },
  { id: "report", label: "Weekly Report", icon: BarChart2, color: "#4ade80" },
  { id: "focus", label: "Focus Mode", icon: Timer, color: "#ff6b35" },
  { id: "settings", label: "Settings", icon: Settings, color: "#94a3b8" },
];

export default function More() {
  const [subPage, setSubPage] = useState<SubPage>(null);

  if (subPage) {
    const page = PAGES.find((p) => p.id === subPage)!;
    return (
      <div className="pb-6">
        <button
          type="button"
          onClick={() => setSubPage(null)}
          data-ocid="more.back_button"
          className="flex items-center gap-2 text-white/60 mb-4 hover:text-white transition-colors"
        >
          <ChevronLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <h2 className="text-lg font-bold text-white mb-4">{page.label}</h2>
        {subPage === "profile" && <Profile />}
        {subPage === "achievements" && <Achievements />}
        {subPage === "calendar" && <CalendarView />}
        {subPage === "report" && <WeeklyReport />}
        {subPage === "focus" && <FocusMode />}
        {subPage === "leaderboard" && <Leaderboard />}
        {subPage === "settings" && <SettingsPage />}
        {subPage === "shop" && <Shop />}
        {subPage === "rivals" && <FriendsRival />}
        {subPage === "missions" && <Missions />}
        {subPage === "journal" && <Journal />}
        {subPage === "habits" && <HabitsTracker />}
      </div>
    );
  }

  return (
    <div className="pb-6">
      <h2 className="text-lg font-bold text-white mb-4">More</h2>
      <div className="grid grid-cols-2 gap-3">
        {PAGES.map(({ id, label, icon: Icon, color }) => (
          <GlassCard
            key={id}
            onClick={() => setSubPage(id)}
            className="flex flex-col items-center gap-2 py-5 hover:scale-[1.02] transition-transform"
            data-ocid={`more.${id}.button`}
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: `${color}22`,
                border: `1px solid ${color}33`,
              }}
            >
              <Icon size={22} style={{ color }} />
            </div>
            <span className="text-sm font-semibold text-white/80">{label}</span>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
