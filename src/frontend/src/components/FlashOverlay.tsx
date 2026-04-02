import { useEffect, useState } from "react";

interface Props {
  type: "positive" | "negative" | null;
  onDone: () => void;
}

export default function FlashOverlay({ type, onDone }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!type) return;
    setVisible(true);
    const t = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 600);
    return () => clearTimeout(t);
  }, [type, onDone]);

  if (!visible || !type) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50"
      style={{
        background:
          type === "positive" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
        animation:
          type === "negative" ? "flashShake 0.5s ease" : "flashFade 0.6s ease",
      }}
    />
  );
}
