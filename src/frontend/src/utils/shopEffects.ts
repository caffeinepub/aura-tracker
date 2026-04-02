// Maps shop item values to visual effects used across the app

export const THEME_COLORS: Record<string, string> = {
  crimson: "#ef4444",
  emerald: "#10b981",
  gold: "#f59e0b",
  cosmic: "#a855f7",
};

export interface FrameStyle {
  ring: string;
  glow: string;
  label: string;
}

export const FRAME_STYLES: Record<string, FrameStyle> = {
  fire: {
    ring: "#f97316",
    glow: "0 0 16px #f9731688, 0 0 32px #ef444444",
    label: "🔥",
  },
  neon: {
    ring: "#22d3ee",
    glow: "0 0 16px #22d3ee88, 0 0 32px #06b6d444",
    label: "⚡",
  },
  diamond: {
    ring: "#bae6fd",
    glow: "0 0 16px #bae6fd88, 0 0 32px #7dd3fc44",
    label: "💎",
  },
};

/** Returns the effective accent color: theme override, or falls back to auraColor */
export function getEffectiveAccentColor(
  equippedTheme: string,
  auraColor: string,
): string {
  return THEME_COLORS[equippedTheme] ?? auraColor;
}

/** Returns frame styles or null if no frame equipped */
export function getFrameStyle(equippedFrame: string): FrameStyle | null {
  return FRAME_STYLES[equippedFrame] ?? null;
}
