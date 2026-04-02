import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import GlassCard from "../../components/GlassCard";
import { useAuraStore } from "../../store/auraStore";
import { formatAura, getTotalAura } from "../../utils/auraUtils";
import { FRAME_STYLES, THEME_COLORS } from "../../utils/shopEffects";

interface ShopItem {
  id: string;
  type: "title" | "theme" | "frame";
  name: string;
  description: string;
  cost: number;
  value: string;
}

const SHOP_ITEMS: ShopItem[] = [
  {
    id: "title_sigma",
    type: "title",
    name: "The Sigma",
    description: "Stand out on the leaderboard",
    cost: 5000,
    value: "The Sigma",
  },
  {
    id: "title_grinder",
    type: "title",
    name: "Daily Grinder",
    description: "For those who never miss a day",
    cost: 8000,
    value: "Daily Grinder",
  },
  {
    id: "title_monk",
    type: "title",
    name: "The Monk",
    description: "Discipline over desire",
    cost: 12000,
    value: "The Monk",
  },
  {
    id: "title_phantom",
    type: "title",
    name: "Phantom",
    description: "Seen by none, feared by all",
    cost: 20000,
    value: "Phantom",
  },
  {
    id: "title_god",
    type: "title",
    name: "Aura God",
    description: "Achieved what others dream of",
    cost: 50000,
    value: "Aura God",
  },
  {
    id: "theme_crimson",
    type: "theme",
    name: "Crimson Blaze",
    description: "Fiery red neon accents",
    cost: 3000,
    value: "crimson",
  },
  {
    id: "theme_emerald",
    type: "theme",
    name: "Emerald Matrix",
    description: "Deep green hacker aesthetic",
    cost: 3000,
    value: "emerald",
  },
  {
    id: "theme_gold",
    type: "theme",
    name: "Gold Rush",
    description: "Luxury gold and amber tones",
    cost: 7500,
    value: "gold",
  },
  {
    id: "theme_cosmic",
    type: "theme",
    name: "Cosmic",
    description: "Deep space purple and cyan",
    cost: 10000,
    value: "cosmic",
  },
  {
    id: "frame_fire",
    type: "frame",
    name: "Flame Frame",
    description: "Burning border on your badge",
    cost: 4000,
    value: "fire",
  },
  {
    id: "frame_neon",
    type: "frame",
    name: "Neon Glow",
    description: "Electric neon glow effect",
    cost: 6000,
    value: "neon",
  },
  {
    id: "frame_diamond",
    type: "frame",
    name: "Diamond",
    description: "Crystalline shimmer border",
    cost: 15000,
    value: "diamond",
  },
];

const TYPE_ICONS: Record<string, string> = {
  title: "🏷️",
  theme: "🎨",
  frame: "🖼️",
};

function ThemePreview({ value }: { value: string }) {
  const color = THEME_COLORS[value];
  if (!color) return null;
  return (
    <div
      className="w-4 h-4 rounded-full border-2 border-white/20 flex-shrink-0"
      style={{ background: color }}
    />
  );
}

function FramePreview({ value }: { value: string }) {
  const frame = FRAME_STYLES[value];
  if (!frame) return null;
  return <span className="text-base leading-none">{frame.label}</span>;
}

function ItemCard({
  item,
  owned,
  equipped,
  canAfford,
  onBuy,
  onEquip,
}: {
  item: ShopItem;
  owned: boolean;
  equipped: boolean;
  canAfford: boolean;
  onBuy: () => void;
  onEquip: () => void;
}) {
  return (
    <GlassCard glow={equipped ? "#f59e0b" : owned ? "#6366f1" : undefined}>
      <div className="flex items-center gap-3">
        <div className="text-2xl w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
          {item.type === "theme" ? (
            <ThemePreview value={item.value} />
          ) : item.type === "frame" ? (
            <FramePreview value={item.value} />
          ) : (
            TYPE_ICONS[item.type]
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-white">
              {item.name}
            </span>
            {equipped && (
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400">
                Equipped
              </span>
            )}
          </div>
          <p className="text-xs text-white/40 truncate">{item.description}</p>
          <p
            className={`text-xs mt-0.5 font-semibold ${canAfford || owned ? "text-purple-400" : "text-red-400"}`}
          >
            {owned ? "Owned" : `${formatAura(item.cost)} aura`}
          </p>
        </div>
        <div className="flex-shrink-0">
          {equipped ? (
            <span className="text-xs text-yellow-400">✓</span>
          ) : owned ? (
            <button
              type="button"
              onClick={onEquip}
              data-ocid="shop.equip_button"
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors"
            >
              Equip
            </button>
          ) : canAfford ? (
            <button
              type="button"
              onClick={onBuy}
              data-ocid="shop.primary_button"
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 hover:bg-purple-500/30 transition-colors"
            >
              Buy
            </button>
          ) : (
            <span className="text-xs text-red-400/70">Need more</span>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

export default function Shop() {
  const {
    activityLogs,
    ownedItems,
    equippedTitle,
    equippedTheme,
    equippedFrame,
    purchaseShopItem,
    equipTitle,
    equipTheme,
    equipFrame,
  } = useAuraStore();
  const [confirm, setConfirm] = useState<ShopItem | null>(null);
  const totalAura = getTotalAura(activityLogs);

  const handleBuy = (item: ShopItem) => setConfirm(item);
  const handleConfirm = () => {
    if (!confirm) return;
    purchaseShopItem(confirm.id, confirm.cost);
    setConfirm(null);
  };

  const handleEquip = (item: ShopItem) => {
    if (item.type === "title") equipTitle(item.value);
    else if (item.type === "theme") equipTheme(item.value);
    else if (item.type === "frame") equipFrame(item.value);
  };

  const isEquipped = (item: ShopItem) => {
    if (item.type === "title") return equippedTitle === item.value;
    if (item.type === "theme") return equippedTheme === item.value;
    if (item.type === "frame") return equippedFrame === item.value;
    return false;
  };

  const renderItems = (type: "title" | "theme" | "frame") =>
    SHOP_ITEMS.filter((i) => i.type === type).map((item) => (
      <ItemCard
        key={item.id}
        item={item}
        owned={ownedItems.includes(item.id)}
        equipped={isEquipped(item)}
        canAfford={totalAura >= item.cost}
        onBuy={() => handleBuy(item)}
        onEquip={() => handleEquip(item)}
      />
    ));

  return (
    <div className="space-y-4">
      <GlassCard className="flex items-center justify-between">
        <span className="text-white/60 text-sm">Aura to spend</span>
        <span className="font-bold text-purple-400 text-lg">
          {formatAura(totalAura)}
        </span>
      </GlassCard>

      {/* Active cosmetics summary */}
      {(equippedTitle || equippedTheme || equippedFrame) && (
        <GlassCard glow="#f59e0b" className="space-y-2">
          <p className="text-xs text-white/50 uppercase tracking-widest">
            Active Cosmetics
          </p>
          <div className="flex flex-wrap gap-2">
            {equippedTitle && (
              <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                🏷️ {equippedTitle}
              </span>
            )}
            {equippedTheme && (
              <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/70 border border-white/10 flex items-center gap-1">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: THEME_COLORS[equippedTheme] }}
                />
                {equippedTheme.charAt(0).toUpperCase() + equippedTheme.slice(1)}{" "}
                theme
              </span>
            )}
            {equippedFrame && (
              <span className="text-xs px-2 py-1 rounded-full bg-white/10 text-white/70 border border-white/10">
                {FRAME_STYLES[equippedFrame]?.label}{" "}
                {equippedFrame.charAt(0).toUpperCase() + equippedFrame.slice(1)}{" "}
                frame
              </span>
            )}
          </div>
        </GlassCard>
      )}

      {confirm && (
        <GlassCard glow="#f59e0b" className="space-y-3">
          <p className="text-white font-semibold text-sm">
            Buy <span className="text-yellow-400">{confirm.name}</span> for{" "}
            <span className="text-purple-400">
              {formatAura(confirm.cost)} aura
            </span>
            ?
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleConfirm}
              data-ocid="shop.confirm_button"
              className="flex-1 py-2 rounded-lg bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-sm font-bold hover:bg-yellow-500/30 transition-colors"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirm(null)}
              data-ocid="shop.cancel_button"
              className="flex-1 py-2 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
          </div>
        </GlassCard>
      )}

      <Tabs defaultValue="title">
        <TabsList className="w-full bg-white/5 border border-white/10">
          <TabsTrigger
            value="title"
            className="flex-1 data-[state=active]:bg-white/10"
            data-ocid="shop.titles.tab"
          >
            🏷️ Titles
          </TabsTrigger>
          <TabsTrigger
            value="theme"
            className="flex-1 data-[state=active]:bg-white/10"
            data-ocid="shop.themes.tab"
          >
            🎨 Themes
          </TabsTrigger>
          <TabsTrigger
            value="frame"
            className="flex-1 data-[state=active]:bg-white/10"
            data-ocid="shop.frames.tab"
          >
            🖼️ Frames
          </TabsTrigger>
        </TabsList>
        <TabsContent value="title" className="space-y-3 mt-3">
          {renderItems("title")}
        </TabsContent>
        <TabsContent value="theme" className="space-y-3 mt-3">
          {renderItems("theme")}
        </TabsContent>
        <TabsContent value="frame" className="space-y-3 mt-3">
          {renderItems("frame")}
        </TabsContent>
      </Tabs>
    </div>
  );
}
