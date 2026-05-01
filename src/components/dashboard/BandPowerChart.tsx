import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

interface BandPowerChartProps {
  data: Array<{ time: number; theta: number; alpha: number; beta: number }>;
}

export function BandPowerChart({ data }: BandPowerChartProps) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-4">
        EEG Band Power (Avg)
      </h3>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="thetaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(300, 80%, 55%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(300, 80%, 55%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="alphaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(180, 100%, 50%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="betaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 80%, 45%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 80%, 45%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} />
            <YAxis stroke="hsl(var(--muted-foreground))" tick={{ fontSize: 10 }} domain={[0, 1]} />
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
            <Area type="monotone" dataKey="theta" stroke="hsl(300, 80%, 55%)" fill="url(#thetaGrad)" strokeWidth={2} name="Theta" />
            <Area type="monotone" dataKey="alpha" stroke="hsl(180, 100%, 50%)" fill="url(#alphaGrad)" strokeWidth={2} name="Alpha" />
            <Area type="monotone" dataKey="beta" stroke="hsl(160, 80%, 45%)" fill="url(#betaGrad)" strokeWidth={2} name="Beta" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 justify-center">
        <span className="flex items-center gap-1.5 text-[10px] font-mono"><span className="w-2.5 h-0.5 bg-neon-magenta inline-block rounded" /> Theta</span>
        <span className="flex items-center gap-1.5 text-[10px] font-mono"><span className="w-2.5 h-0.5 bg-neon-cyan inline-block rounded" /> Alpha</span>
        <span className="flex items-center gap-1.5 text-[10px] font-mono"><span className="w-2.5 h-0.5 bg-neon-green inline-block rounded" /> Beta</span>
      </div>
    </div>
  );
}
