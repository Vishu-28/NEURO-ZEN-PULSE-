import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Download, Trash2, Clock, History } from 'lucide-react';
import { getSessionHistory, deleteSession, clearHistory, SessionRecord } from '@/services/sessionHistory';
import { generateReport } from '@/services/reportGenerator';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';

const riskColors: Record<string, string> = {
  LOW: 'bg-accent/20 text-accent border-accent/30',
  MODERATE: 'bg-[hsl(var(--neon-amber))]/20 text-[hsl(var(--neon-amber))] border-[hsl(var(--neon-amber))]/30',
  HIGH: 'bg-destructive/20 text-destructive border-destructive/30',
};

export function SessionHistoryPanel({ refreshKey }: { refreshKey?: number }) {
  const [records, setRecords] = useState<SessionRecord[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    setRecords(getSessionHistory());
  }, [refreshKey]);

  const handleRedownload = async (record: SessionRecord) => {
    setLoadingId(record.id);
    try {
      await generateReport(record.snapshot, (theme as 'light' | 'dark') || 'dark');
    } finally {
      setLoadingId(null);
    }
  };

  const handleDelete = (id: string) => {
    deleteSession(id);
    setRecords(getSessionHistory());
  };

  const handleClear = () => {
    clearHistory();
    setRecords([]);
  };

  if (records.length === 0) return null;

  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-mono flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            Session History
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            className="text-[10px] font-mono text-muted-foreground hover:text-destructive"
            onClick={handleClear}
          >
            Clear All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <ScrollArea className="max-h-[300px]">
          <div className="space-y-2">
            <AnimatePresence>
              {records.map((record) => {
                const date = new Date(record.timestamp);
                const mins = Math.floor(record.duration / 60);
                const secs = Math.floor(record.duration % 60);

                return (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50 gap-3"
                  >
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono text-muted-foreground">{record.id}</span>
                        <Badge variant="outline" className={`text-[9px] px-1.5 py-0 ${riskColors[record.riskLevel]}`}>
                          {record.riskLevel}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-mono">
                        <span>{date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-2.5 w-2.5" />
                          {mins}m {secs}s
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-foreground">{record.dominantEmotion}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-primary">Fatigue: {record.fatigueScore}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-primary hover:text-primary/80"
                        onClick={() => handleRedownload(record)}
                        disabled={loadingId === record.id}
                      >
                        <Download className={`h-3.5 w-3.5 ${loadingId === record.id ? 'animate-pulse' : ''}`} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(record.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
