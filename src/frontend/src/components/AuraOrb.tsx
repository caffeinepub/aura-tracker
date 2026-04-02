import { useEffect, useRef, useState } from "react";
import { formatAura, getAuraColor } from "../utils/auraUtils";

interface Props {
  score: number;
  size?: number;
}

export default function AuraOrb({ score, size = 180 }: Props) {
  const color = getAuraColor(score);
  const [display, setDisplay] = useState(score);
  const prevRef = useRef(score);

  useEffect(() => {
    const start = prevRef.current;
    const end = score;
    const duration = 800;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setDisplay(Math.round(start + (end - start) * eased));
      if (t < 1) requestAnimationFrame(animate);
      else prevRef.current = end;
    };
    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div
      className="relative flex items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 40% 35%, ${color}22, transparent 70%), radial-gradient(circle, #1a1a2e 60%, transparent 100%)`,
        boxShadow: `0 0 40px ${color}88, 0 0 80px ${color}44, inset 0 0 30px ${color}22`,
        border: `2px solid ${color}66`,
        animation: "auraPulse 3s ease-in-out infinite",
      }}
    >
      {/* Inner ring */}
      <div
        className="absolute inset-3 rounded-full"
        style={{ border: `1px solid ${color}33` }}
      />
      <div className="flex flex-col items-center">
        <span
          className="font-bold tabular-nums"
          style={{
            fontSize: size * 0.18,
            color,
            textShadow: `0 0 20px ${color}`,
          }}
        >
          {formatAura(display)}
        </span>
        <span
          className="text-xs uppercase tracking-widest mt-1"
          style={{ color: `${color}bb` }}
        >
          Aura Score
        </span>
      </div>
    </div>
  );
}
