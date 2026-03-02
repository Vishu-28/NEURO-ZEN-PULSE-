import type { FatigueMetrics } from '@/services/eegSimulator';

interface MetricsGridProps {
  fatigue: FatigueMetrics | null;
  sessionDuration: number;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

function MetricItem({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="glass-card p-3 flex flex-col items-center gap-1">
      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{label}</span>
      <span className="text-lg font-bold font-mono text-foreground">{value}</span>
      {unit && <span className="text-[9px] text-muted-foreground">{unit}</span>}
    </div>
  );
}

export function MetricsGrid({ fatigue, sessionDuration }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <MetricItem label="Session" value={formatDuration(sessionDuration)} />
      <MetricItem label="θ/α Ratio" value={fatigue ? fatigue.thetaAlphaRatio.toFixed(2) : '—'} />
      <MetricItem label="Valence Stab." value={fatigue ? (fatigue.valenceStability * 100).toFixed(0) : '—'} unit="%" />
      <MetricItem label="Emotion Drift" value={fatigue ? (fatigue.emotionDrift * 100).toFixed(0) : '—'} unit="%" />
      <MetricItem label="Transition Rate" value={fatigue ? (fatigue.transitionRate * 100).toFixed(0) : '—'} unit="%" />
      <MetricItem label="Neg. Duration" value={fatigue ? (fatigue.negativeDuration * 100).toFixed(0) : '—'} unit="%" />
      <MetricItem label="Beta Trend" value={fatigue ? fatigue.betaPowerTrend.toFixed(2) : '—'} />
      <MetricItem label="Fatigue Idx" value={fatigue ? fatigue.fatigueIndex.toString() : '—'} unit="/ 100" />
    </div>
  );
}
