interface Props {
  value: number; // 0-100
  color?: string;
  height?: number;
  className?: string;
}

export default function ProgressBar({
  value,
  color = "#a855f7",
  height = 8,
  className = "",
}: Props) {
  return (
    <div
      className={`w-full rounded-full overflow-hidden ${className}`}
      style={{ height, background: "rgba(255,255,255,0.08)" }}
    >
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: `${Math.max(0, Math.min(100, value))}%`,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          boxShadow: `0 0 8px ${color}88`,
        }}
      />
    </div>
  );
}
