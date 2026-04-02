import { BarChart2, Grid, Home, Plus, Trophy } from "lucide-react";
import { useState } from "react";
import Starfield from "./components/Starfield";
import AddActivity from "./pages/AddActivity";
import Analytics from "./pages/Analytics";
import Challenges from "./pages/Challenges";
import Dashboard from "./pages/Dashboard";
import More from "./pages/More";

type Tab = "home" | "add" | "challenges" | "analytics" | "more";

const TABS: Array<{ id: Tab; label: string; icon: React.ElementType }> = [
  { id: "home", label: "Home", icon: Home },
  { id: "add", label: "Add", icon: Plus },
  { id: "challenges", label: "Quests", icon: Trophy },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "more", label: "More", icon: Grid },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <div
      className="min-h-screen w-full relative"
      style={{
        background:
          "linear-gradient(135deg, #0B0D14 0%, #1A1230 50%, #0E1A2B 100%)",
      }}
    >
      <Starfield />

      {/* Content */}
      <div
        className="relative z-10 mx-auto pb-28 pt-6 px-4"
        style={{ maxWidth: 480 }}
      >
        {/* App Title */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl tracking-wider">
            <span className="font-bold text-white">AURA</span>
            <span className="font-light text-white/50"> TRACKER</span>
          </h1>
          <div
            className="text-xs px-3 py-1 rounded-full text-white/40"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            v1.0
          </div>
        </div>

        {/* Page Content */}
        {activeTab === "home" && <Dashboard />}
        {activeTab === "add" && <AddActivity />}
        {activeTab === "challenges" && <Challenges />}
        {activeTab === "analytics" && <Analytics />}
        {activeTab === "more" && <More />}
      </div>

      {/* Bottom Navigation */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50"
        style={{ width: "calc(100% - 32px)", maxWidth: 448 }}
      >
        <div
          className="flex items-center justify-around py-3 px-2 rounded-2xl"
          style={{
            background: "rgba(15, 18, 28, 0.92)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.6)",
          }}
        >
          {TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all relative"
                style={{
                  color: isActive ? "#a855f7" : "rgba(255,255,255,0.3)",
                }}
              >
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "rgba(168,85,247,0.15)",
                      border: "1px solid rgba(168,85,247,0.3)",
                    }}
                  />
                )}
                <Icon size={id === "add" ? 22 : 18} className="relative z-10" />
                <span className="text-xs relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
