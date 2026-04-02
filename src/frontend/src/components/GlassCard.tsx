import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  glow?: string;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = "",
  glow,
  onClick,
}: Props) {
  if (onClick) {
    return (
      <button
        type="button"
        className={`rounded-2xl p-4 cursor-pointer text-left w-full ${className}`}
        style={{
          background: "rgba(20, 24, 35, 0.75)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: glow ? `0 0 20px ${glow}44` : "0 4px 24px rgba(0,0,0,0.4)",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }
  return (
    <div
      className={`rounded-2xl p-4 ${className}`}
      style={{
        background: "rgba(20, 24, 35, 0.75)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: glow ? `0 0 20px ${glow}44` : "0 4px 24px rgba(0,0,0,0.4)",
      }}
    >
      {children}
    </div>
  );
}
