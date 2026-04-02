import { Input } from "@/components/ui/input";
import { Swords, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import { type Rival, useAuraStore } from "../../store/auraStore";
import { formatAura, getRank, getTotalAura } from "../../utils/auraUtils";

export default function FriendsRival() {
  const { rivals, addRival, removeRival, activityLogs } = useAuraStore();
  const myAura = getTotalAura(activityLogs);
  const [form, setForm] = useState({ name: "", aura: "", level: "" });
  const [challengeSent, setChallengeSent] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const handleAdd = () => {
    const aura = Number(form.aura);
    const level = Number(form.level) || 1;
    if (!form.name.trim() || Number.isNaN(aura)) return;
    const rank = getRank(aura);
    addRival({ name: form.name.trim(), aura, level, rankName: rank.name });
    setForm({ name: "", aura: "", level: "" });
    setShowForm(false);
  };

  const handleChallenge = (rival: Rival) => {
    setChallengeSent(rival.id);
    setTimeout(() => setChallengeSent(null), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-white/40">
          {rivals.length} rival{rivals.length !== 1 ? "s" : ""} added
        </p>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          data-ocid="rivals.open_modal_button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/20 text-pink-400 border border-pink-500/30 text-xs font-bold hover:bg-pink-500/30 transition-colors"
        >
          <UserPlus size={14} />
          Add Rival
        </button>
      </div>

      {showForm && (
        <GlassCard glow="#ec4899" className="space-y-3">
          <p className="text-sm font-semibold text-white">Add a Rival</p>
          <Input
            placeholder="Rival's username"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
            data-ocid="rivals.name.input"
          />
          <div className="flex gap-2">
            <Input
              placeholder="Their aura score"
              type="number"
              value={form.aura}
              onChange={(e) => setForm((f) => ({ ...f, aura: e.target.value }))}
              className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
              data-ocid="rivals.aura.input"
            />
            <Input
              placeholder="Level"
              type="number"
              value={form.level}
              onChange={(e) =>
                setForm((f) => ({ ...f, level: e.target.value }))
              }
              className="bg-white/5 border-white/10 text-white placeholder:text-white/30"
              data-ocid="rivals.level.input"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAdd}
              data-ocid="rivals.submit_button"
              className="flex-1 py-2 rounded-lg bg-pink-500/20 text-pink-400 border border-pink-500/30 text-sm font-bold hover:bg-pink-500/30 transition-colors"
            >
              Add Rival
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              data-ocid="rivals.cancel_button"
              className="flex-1 py-2 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </GlassCard>
      )}

      {rivals.length === 0 && (
        <GlassCard data-ocid="rivals.empty_state" className="text-center py-8">
          <p className="text-3xl mb-3">⚔️</p>
          <p className="text-white/60 text-sm">No rivals yet.</p>
          <p className="text-white/30 text-xs mt-1">
            Add someone to compete with.
          </p>
        </GlassCard>
      )}

      <div className="space-y-3">
        {rivals.map((rival, i) => {
          const diff = myAura - rival.aura;
          const isAhead = diff >= 0;
          return (
            <GlassCard key={rival.id} data-ocid={`rivals.item.${i + 1}`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-lg flex-shrink-0">
                  ⚔️
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm">
                    {rival.name}
                  </p>
                  <p className="text-xs text-white/50">
                    {rival.rankName} · Lvl {rival.level} ·{" "}
                    {formatAura(rival.aura)} aura
                  </p>
                  <p
                    className={`text-xs font-semibold mt-0.5 ${isAhead ? "text-green-400" : "text-red-400"}`}
                  >
                    {isAhead
                      ? `You're ahead by ${formatAura(diff)}`
                      : `Behind by ${formatAura(Math.abs(diff))}`}
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {challengeSent === rival.id ? (
                    <span className="text-xs text-yellow-400">
                      Challenge sent! ⚡
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleChallenge(rival)}
                      data-ocid={`rivals.challenge.button.${i + 1}`}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-xs font-bold hover:bg-yellow-500/30 transition-colors"
                    >
                      <Swords size={12} /> Challenge
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeRival(rival.id)}
                    data-ocid={`rivals.delete_button.${i + 1}`}
                    className="w-7 h-7 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20 transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
