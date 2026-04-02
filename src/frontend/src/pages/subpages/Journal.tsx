import { Textarea } from "@/components/ui/textarea";
import { useMemo, useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";

const PROMPTS = [
  "What did you accomplish today?",
  "What is one thing you're grateful for?",
  "What habit do you want to strengthen?",
  "Describe your energy levels today.",
  "What did you learn today?",
  "What's holding you back right now?",
  "Write about a challenge you overcame.",
  "What would make tomorrow better?",
  "Rate your focus today and why.",
  "What are you proud of this week?",
];

const MOOD_EMOJIS = ["😔", "😐", "🙂", "😊", "🔥"];
const MOOD_LABELS = ["Rough", "Meh", "Okay", "Good", "On Fire"];

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function Journal() {
  const { journalEntries, addJournalEntry } = useAuraStore();
  const today = todayStr();
  const todayEntry = journalEntries.find((e) => e.date === today);
  const prompt = PROMPTS[getDayOfYear() % PROMPTS.length];

  const [mood, setMood] = useState<number>(todayEntry?.mood ?? 3);
  const [text, setText] = useState(todayEntry?.text ?? "");
  const [saved, setSaved] = useState(false);

  const journalStreak = useMemo(() => {
    if (journalEntries.length === 0) return 0;
    const dates = [...new Set(journalEntries.map((e) => e.date))]
      .sort()
      .reverse();
    let streak = 0;
    const cur = new Date();
    for (let i = 0; i < dates.length; i++) {
      const expected = new Date(cur);
      expected.setDate(expected.getDate() - i);
      const expectedStr = expected.toISOString().split("T")[0];
      if (dates[i] === expectedStr) streak++;
      else break;
    }
    return streak;
  }, [journalEntries]);

  const handleSave = () => {
    if (!text.trim()) return;
    addJournalEntry({
      date: today,
      mood,
      prompt,
      text: text.trim(),
      timestamp: Date.now(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const pastEntries = journalEntries
    .filter((e) => e.date !== today)
    .sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="space-y-4">
      <GlassCard className="flex items-center justify-between">
        <div>
          <p className="text-xs text-white/40">Journal Streak</p>
          <p className="text-xl font-bold text-white">
            {journalStreak} <span className="text-sm text-white/50">days</span>
          </p>
        </div>
        <span className="text-3xl">📔</span>
      </GlassCard>

      <GlassCard
        glow={todayEntry ? "#6366f1" : undefined}
        className="space-y-3"
      >
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">Today's Entry</p>
          {todayEntry && (
            <span className="text-xs text-green-400">✓ Saved</span>
          )}
        </div>
        <div className="bg-indigo-500/10 rounded-xl p-3 border border-indigo-500/20">
          <p className="text-xs text-indigo-300 italic">"{prompt}"</p>
        </div>
        <div>
          <p className="text-xs text-white/40 mb-2">How are you feeling?</p>
          <div className="flex gap-2">
            {MOOD_EMOJIS.map((emoji, i) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setMood(i + 1)}
                data-ocid={`journal.mood.button.${i + 1}`}
                className={`flex-1 py-2 rounded-xl text-xl transition-all ${mood === i + 1 ? "bg-indigo-500/30 ring-1 ring-indigo-400 scale-110" : "bg-white/5 hover:bg-white/10"}`}
                title={MOOD_LABELS[i]}
              >
                {emoji}
              </button>
            ))}
          </div>
          <p className="text-xs text-center text-indigo-300 mt-1">
            {MOOD_LABELS[mood - 1]}
          </p>
        </div>
        <Textarea
          placeholder="Write your thoughts..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 min-h-[100px] resize-none"
          data-ocid="journal.textarea"
        />
        <button
          type="button"
          onClick={handleSave}
          disabled={!text.trim()}
          data-ocid="journal.submit_button"
          className="w-full py-2.5 rounded-xl font-bold text-sm transition-all disabled:opacity-40 bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 hover:bg-indigo-500/40"
        >
          {saved ? "✓ Saved!" : todayEntry ? "Update Entry" : "Save Entry"}
        </button>
      </GlassCard>

      {pastEntries.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-widest text-white/30 mb-3">
            Past Entries
          </h3>
          <div className="space-y-3" data-ocid="journal.list">
            {pastEntries.map((entry, i) => (
              <GlassCard key={entry.id} data-ocid={`journal.item.${i + 1}`}>
                <div className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">
                    {MOOD_EMOJIS[entry.mood - 1]}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-white/70">
                        {formatDate(entry.date)}
                      </p>
                      <p className="text-xs text-white/30">
                        {MOOD_LABELS[entry.mood - 1]}
                      </p>
                    </div>
                    <p className="text-xs text-white/50 mt-1 italic truncate">
                      "{entry.prompt}"
                    </p>
                    <p className="text-sm text-white/80 mt-1 line-clamp-2">
                      {entry.text}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {pastEntries.length === 0 && !todayEntry && (
        <GlassCard data-ocid="journal.empty_state" className="text-center py-8">
          <p className="text-3xl mb-3">📝</p>
          <p className="text-white/60 text-sm">No entries yet.</p>
          <p className="text-white/30 text-xs mt-1">
            Write your first reflection above.
          </p>
        </GlassCard>
      )}
    </div>
  );
}
