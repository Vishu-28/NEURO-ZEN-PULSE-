import { motion } from 'framer-motion';

interface FatigueGaugeProps {
  value: number;
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
}

export function FatigueGauge({ value, riskLevel }: FatigueGaugeProps) {
  const riskColors = {
    LOW: { text: 'neon-text-green', ring: 'stroke-neon-green' },
    MODERATE: { text: 'neon-text-amber', ring: 'stroke-neon-amber' },
    HIGH: { text: 'neon-text-magenta', ring: 'stroke-neon-red' },
  };

  const colors = riskColors[riskLevel];
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="glass-card p-5 flex flex-col items-center gap-3">
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Mental Fatigue Index</h3>
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="60" fill="none" strokeWidth="8" className="stroke-muted/30" />
          <motion.circle
            cx="70" cy="70" r="60" fill="none" strokeWidth="8"
            className={colors.ring}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`text-3xl font-bold font-mono ${colors.text}`}
            key={value}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            {value}
          </motion.span>
          <span className="text-[10px] text-muted-foreground">/ 100</span>
        </div>
      </div>
      <motion.div
        className={`px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider ${
          riskLevel === 'LOW' ? 'bg-neon-green/15 neon-text-green' :
          riskLevel === 'MODERATE' ? 'bg-neon-amber/15 neon-text-amber' :
          'bg-neon-red/15 text-neon-red'
        }`}
        animate={{ scale: riskLevel === 'HIGH' ? [1, 1.05, 1] : 1 }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        {riskLevel} RISK
      </motion.div>
    </div>
  );
}
