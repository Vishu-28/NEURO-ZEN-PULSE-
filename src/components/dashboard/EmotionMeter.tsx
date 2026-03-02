import { motion } from 'framer-motion';
import type { EmotionState } from '@/services/eegSimulator';

interface EmotionMeterProps {
  emotion: EmotionState | null;
}

export function EmotionMeter({ emotion }: EmotionMeterProps) {
  if (!emotion) {
    return (
      <div className="glass-card p-5 flex flex-col items-center justify-center gap-3 min-h-[200px]">
        <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Emotion State</h3>
        <span className="text-muted-foreground text-sm">Waiting for data...</span>
      </div>
    );
  }

  const valencePercent = ((emotion.valence + 1) / 2) * 100;
  const arousalPercent = ((emotion.arousal + 1) / 2) * 100;

  return (
    <div className="glass-card p-5 flex flex-col gap-4">
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Emotion State</h3>
      
      <div className="flex flex-col items-center gap-2">
        <motion.div
          className="text-2xl font-bold neon-text-cyan font-mono"
          key={emotion.label}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {emotion.label}
        </motion.div>
        <span className="text-[10px] text-muted-foreground font-mono">
          Confidence: {(emotion.confidence * 100).toFixed(0)}%
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-1">
            <span>Negative</span>
            <span>Valence</span>
            <span>Positive</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-magenta via-muted-foreground to-neon-cyan rounded-full"
              style={{ width: `${valencePercent}%` }}
              animate={{ width: `${valencePercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-1">
            <span>Calm</span>
            <span>Arousal</span>
            <span>Excited</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-neon-green via-muted-foreground to-neon-amber rounded-full"
              style={{ width: `${arousalPercent}%` }}
              animate={{ width: `${arousalPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
