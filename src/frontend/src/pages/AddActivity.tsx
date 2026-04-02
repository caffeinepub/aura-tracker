import { Minus, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import FlashOverlay from "../components/FlashOverlay";
import GlassCard from "../components/GlassCard";
import { useAuraStore } from "../store/auraStore";
import type { CustomTask } from "../store/auraStore";
import { ACTIVITY_CONFIG } from "../utils/auraUtils";

const POSITIVE_ACTIVITIES = Object.keys(ACTIVITY_CONFIG).filter(
  (k) => !ACTIVITY_CONFIG[k].isNegative && !ACTIVITY_CONFIG[k].isSystem,
);
const NEGATIVE_ACTIVITIES = Object.keys(ACTIVITY_CONFIG).filter(
  (k) => ACTIVITY_CONFIG[k].isNegative,
);

const DEFAULT_QUANTITIES: Record<string, number> = {};
for (const k of Object.keys(ACTIVITY_CONFIG)) {
  DEFAULT_QUANTITIES[k] = 1;
}

const EMOJI_OPTIONS = [
  "⭐",
  "🔥",
  "💪",
  "🧠",
  "📖",
  "🎯",
  "🚀",
  "🌟",
  "💎",
  "⚡",
  "🎵",
  "🏃",
  "😈",
  "💀",
  "🤡",
  "🍕",
];

export default function AddActivity() {
  const { addActivityLog, customTasks, addCustomTask, removeCustomTask } =
    useAuraStore();
  const [quantities, setQuantities] =
    useState<Record<string, number>>(DEFAULT_QUANTITIES);
  const [customQty, setCustomQty] = useState<Record<string, number>>({});
  const [flash, setFlash] = useState<"positive" | "negative" | null>(null);
  const [lastAdded, setLastAdded] = useState<{
    type: string;
    points: number;
  } | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formPoints, setFormPoints] = useState("");
  const [formIsNeg, setFormIsNeg] = useState(false);
  const [formEmoji, setFormEmoji] = useState("⭐");

  const updateQty = (type: string, delta: number) => {
    setQuantities((q) => ({
      ...q,
      [type]: Math.max(1, (q[type] || 1) + delta),
    }));
  };

  const updateCustomQty = (id: string, delta: number) => {
    setCustomQty((q) => ({ ...q, [id]: Math.max(1, (q[id] || 1) + delta) }));
  };

  const handleAdd = (type: string) => {
    const cfg = ACTIVITY_CONFIG[type];
    if (!cfg) return;
    const qty = quantities[type] || 1;
    const points = cfg.pointsPerUnit * qty;
    addActivityLog({
      activityType: type,
      quantity: qty,
      auraPoints: points,
      timestamp: Date.now(),
    });
    setFlash(points >= 0 ? "positive" : "negative");
    setLastAdded({ type: cfg.label, points });
    if (points < 0) {
      document.body.classList.add("shake");
      setTimeout(() => document.body.classList.remove("shake"), 500);
    }
  };

  const handleAddCustom = (task: CustomTask) => {
    const qty = customQty[task.id] || 1;
    const points = task.pointsPerUnit * qty;
    addActivityLog({
      activityType: `custom_${task.id}`,
      quantity: qty,
      auraPoints: points,
      timestamp: Date.now(),
    });
    setFlash(points >= 0 ? "positive" : "negative");
    setLastAdded({ type: task.name, points });
    if (points < 0) {
      document.body.classList.add("shake");
      setTimeout(() => document.body.classList.remove("shake"), 500);
    }
  };

  const handleCreateTask = () => {
    const pts = Number(formPoints);
    if (!formName.trim() || !pts) return;
    addCustomTask({
      name: formName.trim(),
      emoji: formEmoji,
      pointsPerUnit: formIsNeg ? -Math.abs(pts) : Math.abs(pts),
      unitLabel: "Times",
    });
    setFormName("");
    setFormPoints("");
    setFormIsNeg(false);
    setFormEmoji("⭐");
    setShowForm(false);
  };

  const ActivityCard = ({ type, isNeg }: { type: string; isNeg: boolean }) => {
    const cfg = ACTIVITY_CONFIG[type];
    return (
      <GlassCard className="flex items-center gap-3">
        <span className="text-2xl">{cfg.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{cfg.label}</span>
            <span
              className={`text-xs ${isNeg ? "text-red-400" : "text-green-400"}`}
            >
              {isNeg ? "" : "+"}
              {cfg.pointsPerUnit.toLocaleString()}/
              {cfg.unitLabel.toLowerCase().replace(/s$/, "")}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <button
              type="button"
              onClick={() => updateQty(type, -1)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <Minus size={12} />
            </button>
            <input
              type="number"
              min={1}
              value={quantities[type] || 1}
              onChange={(e) =>
                setQuantities((q) => ({
                  ...q,
                  [type]: Math.max(1, Number.parseInt(e.target.value) || 1),
                }))
              }
              className="w-12 text-center text-sm font-bold text-white bg-transparent border-0 outline-none"
            />
            <button
              type="button"
              onClick={() => updateQty(type, 1)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <Plus size={12} />
            </button>
            <span className="text-xs text-white/40 flex-1">
              {cfg.unitLabel}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleAdd(type)}
          className="px-4 py-2 rounded-xl text-sm font-bold text-white flex-shrink-0"
          style={{
            background: isNeg
              ? "linear-gradient(135deg, #ef444488, #b9182788)"
              : "linear-gradient(135deg, #22c55e88, #16a34a88)",
            border: `1px solid ${isNeg ? "#ef444444" : "#22c55e44"}`,
          }}
        >
          Add
        </button>
      </GlassCard>
    );
  };

  const CustomTaskCard = ({ task }: { task: CustomTask }) => {
    const isNeg = task.pointsPerUnit < 0;
    const qty = customQty[task.id] || 1;
    return (
      <GlassCard className="flex items-center gap-3">
        <span className="text-2xl">{task.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">{task.name}</span>
            <span
              className={`text-xs ${isNeg ? "text-red-400" : "text-green-400"}`}
            >
              {isNeg ? "" : "+"}
              {task.pointsPerUnit.toLocaleString()}/time
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <button
              type="button"
              onClick={() => updateCustomQty(task.id, -1)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <Minus size={12} />
            </button>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) =>
                setCustomQty((q) => ({
                  ...q,
                  [task.id]: Math.max(1, Number.parseInt(e.target.value) || 1),
                }))
              }
              className="w-12 text-center text-sm font-bold text-white bg-transparent border-0 outline-none"
            />
            <button
              type="button"
              onClick={() => updateCustomQty(task.id, 1)}
              className="w-7 h-7 rounded-full flex items-center justify-center text-white/60 hover:text-white"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <Plus size={12} />
            </button>
            <button
              type="button"
              onClick={() => removeCustomTask(task.id)}
              className="ml-auto w-7 h-7 rounded-full flex items-center justify-center text-white/30 hover:text-red-400"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleAddCustom(task)}
          className="px-4 py-2 rounded-xl text-sm font-bold text-white flex-shrink-0"
          style={{
            background: isNeg
              ? "linear-gradient(135deg, #ef444488, #b9182788)"
              : "linear-gradient(135deg, #22c55e88, #16a34a88)",
            border: `1px solid ${isNeg ? "#ef444444" : "#22c55e44"}`,
          }}
        >
          Add
        </button>
      </GlassCard>
    );
  };

  return (
    <div className="pb-6 space-y-5">
      <FlashOverlay type={flash} onDone={() => setFlash(null)} />

      {lastAdded && (
        <div
          className="text-center py-2 px-4 rounded-xl text-sm font-semibold"
          style={{
            background:
              lastAdded.points >= 0
                ? "rgba(34,197,94,0.15)"
                : "rgba(239,68,68,0.15)",
            color: lastAdded.points >= 0 ? "#4ade80" : "#f87171",
            border: `1px solid ${lastAdded.points >= 0 ? "#4ade8044" : "#f8717144"}`,
          }}
        >
          {lastAdded.type}: {lastAdded.points >= 0 ? "+" : ""}
          {lastAdded.points.toLocaleString()} aura
        </div>
      )}

      {/* Custom Tasks Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs uppercase tracking-widest text-purple-400/70">
            Custom Tasks
          </h2>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
            style={{
              background: "linear-gradient(135deg, #a855f788, #7c3aed88)",
              border: "1px solid #a855f744",
            }}
          >
            {showForm ? (
              <>
                <X size={12} /> Cancel
              </>
            ) : (
              <>
                <Plus size={12} /> New Task
              </>
            )}
          </button>
        </div>

        {showForm && (
          <GlassCard className="mb-3 space-y-3">
            <p className="text-xs text-white/50 font-medium uppercase tracking-wider">
              Create Custom Task
            </p>
            <div className="flex gap-2 flex-wrap">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setFormEmoji(e)}
                  className="text-xl w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background:
                      formEmoji === e
                        ? "rgba(168,85,247,0.3)"
                        : "rgba(255,255,255,0.05)",
                    border:
                      formEmoji === e
                        ? "1px solid #a855f7"
                        : "1px solid transparent",
                  }}
                >
                  {e}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Task name (e.g. Meditation)"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg text-sm text-white placeholder-white/30 outline-none"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Points per time"
                value={formPoints}
                onChange={(e) => setFormPoints(e.target.value)}
                min={1}
                className="flex-1 px-3 py-2 rounded-lg text-sm text-white placeholder-white/30 outline-none"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              />
              <button
                type="button"
                onClick={() => setFormIsNeg(false)}
                className="px-3 py-2 rounded-lg text-xs font-bold transition-all"
                style={{
                  background: !formIsNeg
                    ? "rgba(34,197,94,0.2)"
                    : "rgba(255,255,255,0.05)",
                  border: !formIsNeg
                    ? "1px solid #22c55e"
                    : "1px solid transparent",
                  color: !formIsNeg ? "#4ade80" : "rgba(255,255,255,0.4)",
                }}
              >
                + Adds
              </button>
              <button
                type="button"
                onClick={() => setFormIsNeg(true)}
                className="px-3 py-2 rounded-lg text-xs font-bold transition-all"
                style={{
                  background: formIsNeg
                    ? "rgba(239,68,68,0.2)"
                    : "rgba(255,255,255,0.05)",
                  border: formIsNeg
                    ? "1px solid #ef4444"
                    : "1px solid transparent",
                  color: formIsNeg ? "#f87171" : "rgba(255,255,255,0.4)",
                }}
              >
                − Deducts
              </button>
            </div>
            <button
              type="button"
              onClick={handleCreateTask}
              disabled={!formName.trim() || !formPoints}
              className="w-full py-2.5 rounded-xl text-sm font-bold text-white transition-opacity disabled:opacity-40"
              style={{
                background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                border: "1px solid #a855f744",
              }}
            >
              Create Task
            </button>
          </GlassCard>
        )}

        {customTasks.length === 0 && !showForm && (
          <p className="text-xs text-white/30 text-center py-4">
            No custom tasks yet. Create one above.
          </p>
        )}

        <div className="grid grid-cols-1 gap-3">
          {customTasks.map((task) => (
            <CustomTaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xs uppercase tracking-widest text-green-400/70 mb-3">
          Positive Activities
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {POSITIVE_ACTIVITIES.map((type) => (
            <ActivityCard key={type} type={type} isNeg={false} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xs uppercase tracking-widest text-red-400/70 mb-3">
          Negative Activities
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {NEGATIVE_ACTIVITIES.map((type) => (
            <ActivityCard key={type} type={type} isNeg={true} />
          ))}
        </div>
      </div>
    </div>
  );
}
