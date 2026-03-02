import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Eye, Footprints, Droplets, Moon, Dumbbell, Heart, Smile, Zap, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useState, useEffect, useCallback } from 'react';

interface Recommendation {
  id: string;
  name: string;
  duration: string;
  durationSec: number;
  icon: React.ElementType;
  description: string;
}

const STRESSED_MODERATE: Recommendation[] = [
  { id: 'box-breath', name: 'Box Breathing', duration: '1 min', durationSec: 60, icon: Wind, description: 'Inhale 4s → Hold 4s → Exhale 4s → Hold 4s' },
  { id: 'neck-stretch', name: 'Neck Stretch', duration: '1 min', durationSec: 60, icon: Dumbbell, description: 'Gentle side-to-side neck rolls' },
  { id: 'shoulder-rolls', name: 'Shoulder Rolls', duration: '30 sec', durationSec: 30, icon: Dumbbell, description: '10 forward, 10 backward rolls' },
  { id: 'eye-relax', name: 'Eye Relaxation', duration: '1 min', durationSec: 60, icon: Eye, description: '20-20-20 rule: look 20ft away for 20s' },
];

const HIGH_FATIGUE: Recommendation[] = [
  { id: 'guided-breath', name: 'Guided Breathing', duration: '3 min', durationSec: 180, icon: Heart, description: 'Deep diaphragmatic breathing cycle' },
  { id: 'walk', name: 'Short Walk', duration: '5 min', durationSec: 300, icon: Footprints, description: 'Step away and walk around briefly' },
  { id: 'hydrate', name: 'Hydration Reminder', duration: '1 min', durationSec: 60, icon: Droplets, description: 'Drink a full glass of water' },
  { id: 'nap', name: 'Power Nap', duration: '15 min', durationSec: 900, icon: Moon, description: 'Rest eyes in a quiet space' },
  { id: 'yoga', name: 'Light Yoga', duration: '5 min', durationSec: 300, icon: Dumbbell, description: 'Cat-cow, child pose, forward fold' },
];

const LOW_FATIGUE: Recommendation[] = [
  { id: 'doing-well', name: 'You\'re Doing Great!', duration: '—', durationSec: 0, icon: Smile, description: 'Your cognitive state looks healthy' },
  { id: 'productivity', name: 'Productivity Tip', duration: '—', durationSec: 0, icon: Zap, description: 'Try the Pomodoro technique: 25 min focus + 5 min break' },
];

function getRecommendations(riskLevel: string, emotionLabel: string): Recommendation[] {
  if (riskLevel === 'HIGH') return HIGH_FATIGUE;
  if (riskLevel === 'MODERATE' || emotionLabel === 'Stressed' || emotionLabel === 'Anxious') return STRESSED_MODERATE;
  return LOW_FATIGUE;
}

function ExerciseCard({ rec }: { rec: Recommendation }) {
  const [active, setActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setElapsed(e => {
        if (e + 1 >= rec.durationSec) {
          setActive(false);
          return 0;
        }
        return e + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [active, rec.durationSec]);

  const handleToggle = useCallback(() => {
    if (active) { setActive(false); setElapsed(0); }
    else { setElapsed(0); setActive(true); }
  }, [active]);

  const Icon = rec.icon;
  const progress = rec.durationSec > 0 ? (elapsed / rec.durationSec) * 100 : 0;

  return (
    <motion.div
      className="glass-card p-3 flex flex-col gap-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
    >
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-foreground truncate">{rec.name}</p>
          <p className="text-[10px] text-muted-foreground truncate">{rec.description}</p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <Timer className="h-3 w-3 text-muted-foreground" />
          <span className="text-[10px] font-mono text-muted-foreground">{rec.duration}</span>
        </div>
      </div>
      {rec.durationSec > 0 && (
        <div className="flex items-center gap-2">
          <Progress value={progress} className="h-1.5 flex-1 bg-muted" />
          <Button
            size="sm"
            variant={active ? 'destructive' : 'default'}
            className="h-6 px-2 text-[10px] font-mono"
            onClick={handleToggle}
          >
            {active ? 'Stop' : 'Start'}
          </Button>
        </div>
      )}
    </motion.div>
  );
}

interface RecommendationPanelProps {
  riskLevel: string;
  emotionLabel: string;
}

export function RecommendationPanel({ riskLevel, emotionLabel }: RecommendationPanelProps) {
  const recs = getRecommendations(riskLevel, emotionLabel);

  return (
    <div className="glass-card p-5 flex flex-col gap-3">
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
        Smart Recommendations
      </h3>
      <AnimatePresence mode="popLayout">
        {recs.map(r => (
          <ExerciseCard key={r.id} rec={r} />
        ))}
      </AnimatePresence>
    </div>
  );
}
