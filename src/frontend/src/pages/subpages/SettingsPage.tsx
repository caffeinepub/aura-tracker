import { AlertTriangle, Download } from "lucide-react";
import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";

export default function SettingsPage() {
  const { username, setUsername, resetData, activityLogs, focusSessions } =
    useAuraStore();
  const [nameInput, setNameInput] = useState(username);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSaveName = () => {
    setUsername(nameInput);
  };

  const handleExport = () => {
    const data = {
      username,
      activityLogs,
      focusSessions,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aura_data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    resetData();
    setShowConfirm(false);
  };

  return (
    <div className="space-y-4">
      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Username
        </p>
        <div className="flex gap-2">
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="flex-1 bg-white/08 rounded-xl px-3 py-2 text-white text-sm border border-white/10 outline-none"
            style={{ background: "rgba(255,255,255,0.06)" }}
          />
          <button
            type="button"
            onClick={handleSaveName}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
            style={{
              background: "rgba(168,85,247,0.3)",
              border: "1px solid #a855f744",
            }}
          >
            Save
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Data
        </p>
        <button
          type="button"
          onClick={handleExport}
          className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-sm text-white/70 hover:text-white transition-colors"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Download size={16} />
          Export data as JSON
        </button>
      </GlassCard>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-3">
          Danger Zone
        </p>
        {!showConfirm ? (
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="w-full flex items-center gap-3 py-3 px-4 rounded-xl text-sm text-red-400 hover:text-red-300 transition-colors"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <AlertTriangle size={16} />
            Reset all data
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-red-400">
              Are you sure? This cannot be undone.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 py-2 rounded-xl text-sm font-bold text-white"
                style={{
                  background: "rgba(239,68,68,0.4)",
                  border: "1px solid #ef4444",
                }}
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-2 rounded-xl text-sm font-bold text-white/60"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </GlassCard>

      <GlassCard>
        <p className="text-xs text-white/50 uppercase tracking-widest mb-2">
          About
        </p>
        <p className="text-sm text-white/40">Aura Tracker v1.0</p>
        <p className="text-xs text-white/30 mt-1">
          Gamified self-improvement system
        </p>
      </GlassCard>
    </div>
  );
}
