import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

interface EmotionTimelineProps {
  data: Array<{ time: number; valence: number; arousal: number; label: string }>;
}

export function EmotionTimeline({ data }: EmotionTimelineProps) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
        Emotion Timeline
      </h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
            <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} domain={[-1, 1]} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: 11,
                fontFamily: 'JetBrains Mono',
                color: 'hsl(var(--foreground))',
              }}
            />
            <Line type="monotone" dataKey="valence" stroke="hsl(180, 100%, 50%)" strokeWidth={2} dot={false} name="Valence" />
            <Line type="monotone" dataKey="arousal" stroke="hsl(300, 80%, 55%)" strokeWidth={2} dot={false} name="Arousal" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
