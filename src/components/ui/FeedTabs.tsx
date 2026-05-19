import { motion } from 'framer-motion';

interface Tab {
  id: string;
  label: string;
  emoji: string;
}

interface FeedTabsProps {
  tabs: Tab[];
  active: string;
  onChange: (id: string) => void;
}

export default function FeedTabs({ tabs, active, onChange }: FeedTabsProps) {
  return (
    <div className="relative">
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-boss-border" />

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar px-4 py-2.5">
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.90 }}
              onClick={() => onChange(tab.id)}
              className={`relative flex-none flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-black whitespace-nowrap uppercase tracking-wider transition-all ${
                isActive
                  ? 'bg-gradient-boss text-white shadow-boss-red'
                  : 'bg-boss-glass border border-boss-border text-boss-subtle hover:text-boss-muted hover:border-boss-orange/30'
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
              {isActive && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-boss-orange"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
