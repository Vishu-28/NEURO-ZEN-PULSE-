import { motion } from 'framer-motion';

interface StatusIndicatorProps {
  label: string;
  active: boolean;
  color?: 'cyan' | 'green' | 'magenta' | 'amber';
}

const colorMap = {
  cyan: { active: 'bg-neon-cyan', glow: 'glow-cyan', text: 'neon-text-cyan' },
  green: { active: 'bg-neon-green', glow: 'glow-green', text: 'neon-text-green' },
  magenta: { active: 'bg-neon-magenta', glow: 'glow-magenta', text: 'neon-text-magenta' },
  amber: { active: 'bg-neon-amber', glow: 'glow-amber', text: 'neon-text-amber' },
};

export function StatusIndicator({ label, active, color = 'cyan' }: StatusIndicatorProps) {
  const colors = colorMap[color];

  return (
    <div className="flex items-center gap-2">
      <motion.div
        className={`h-2.5 w-2.5 rounded-full ${active ? colors.active : 'bg-muted'} ${active ? colors.glow : ''}`}
        animate={active ? { scale: [1, 1.3, 1] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
      />
      <span className={`text-xs font-mono ${active ? colors.text : 'text-muted-foreground'}`}>
        {label}
      </span>
    </div>
  );
}
