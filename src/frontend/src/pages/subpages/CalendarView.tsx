import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";
import { formatAura } from "../../utils/auraUtils";

export default function CalendarView() {
  const { activityLogs } = useAuraStore();
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());
  const [selected, setSelected] = useState<string | null>(null);

  const dayMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const l of activityLogs) {
      const d = new Date(l.timestamp).toISOString().split("T")[0];
      map[d] = (map[d] || 0) + l.auraPoints;
    }
    return map;
  }, [activityLogs]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const getDayColor = (aura: number | undefined) => {
    if (aura === undefined) return "rgba(255,255,255,0.04)";
    if (aura > 5000) return "rgba(34,197,94,0.7)";
    if (aura > 0) return "rgba(34,197,94,0.3)";
    if (aura > -1000) return "rgba(239,68,68,0.3)";
    return "rgba(239,68,68,0.6)";
  };

  const prevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const dayLabels = [
    { label: "S", key: "sun" },
    { label: "M", key: "mon" },
    { label: "T", key: "tue" },
    { label: "W", key: "wed" },
    { label: "T", key: "thu" },
    { label: "F", key: "fri" },
    { label: "S", key: "sat" },
  ];

  const selectedLogs = selected
    ? activityLogs.filter(
        (l) => new Date(l.timestamp).toISOString().split("T")[0] === selected,
      )
    : [];

  return (
    <div className="space-y-4">
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <button type="button" onClick={prevMonth}>
            <ChevronLeft size={18} className="text-white/60" />
          </button>
          <span className="font-semibold text-white">
            {monthNames[month]} {year}
          </span>
          <button type="button" onClick={nextMonth}>
            <ChevronRight size={18} className="text-white/60" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayLabels.map(({ label, key }) => (
            <div key={key} className="text-center text-xs text-white/30 py-1">
              {label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDay }, (_, i) => (
            <div key={`empty-slot-${i}-${month}-${year}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const aura = dayMap[dateStr];
            const isToday = dateStr === new Date().toISOString().split("T")[0];
            return (
              <button
                key={dateStr}
                type="button"
                className="aspect-square rounded-lg flex items-center justify-center text-xs font-medium cursor-pointer transition-transform hover:scale-110"
                style={{
                  background: getDayColor(aura),
                  border: isToday
                    ? "1px solid rgba(168,85,247,0.8)"
                    : "1px solid transparent",
                  color: aura !== undefined ? "#fff" : "rgba(255,255,255,0.3)",
                }}
                onClick={() =>
                  setSelected(dateStr === selected ? null : dateStr)
                }
              >
                {day}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {selected && (
        <GlassCard>
          <p className="text-xs text-white/50 mb-2">{selected}</p>
          {selectedLogs.length === 0 ? (
            <p className="text-white/30 text-sm">No activities</p>
          ) : (
            <div className="space-y-2">
              {selectedLogs.map((l) => (
                <div key={l.id} className="flex justify-between items-center">
                  <span className="text-sm text-white/70">
                    {l.activityType}
                  </span>
                  <span
                    className={`text-sm font-semibold ${l.auraPoints >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {l.auraPoints >= 0 ? "+" : ""}
                    {formatAura(l.auraPoints)}
                  </span>
                </div>
              ))}
              <div className="border-t border-white/10 pt-2 flex justify-between">
                <span className="text-sm text-white/50">Total</span>
                <span
                  className={`text-sm font-bold ${selectedLogs.reduce((s, l) => s + l.auraPoints, 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                >
                  {formatAura(
                    selectedLogs.reduce((s, l) => s + l.auraPoints, 0),
                  )}
                </span>
              </div>
            </div>
          )}
        </GlassCard>
      )}
    </div>
  );
}
