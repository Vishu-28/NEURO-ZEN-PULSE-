import { useState, useRef, useCallback } from 'react';
import { useEEGSession } from '@/hooks/useEEGSession';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { BandPowerChart } from '@/components/dashboard/BandPowerChart';
import { EmotionTimeline } from '@/components/dashboard/EmotionTimeline';
import { EmotionMeter } from '@/components/dashboard/EmotionMeter';
import { FatigueGauge } from '@/components/dashboard/FatigueGauge';
import { MetricsGrid } from '@/components/dashboard/MetricsGrid';
import { RecommendationPanel } from '@/components/dashboard/RecommendationPanel';
import { UploadDialog } from '@/components/dashboard/UploadDialog';
import { SessionHistoryPanel } from '@/components/dashboard/SessionHistoryPanel';
import { generateReport } from '@/services/reportGenerator';
import { saveSession } from '@/services/sessionHistory';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';

const Index = () => {
  const session = useEEGSession();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [historyKey, setHistoryKey] = useState(0);
  const { theme } = useTheme();

  const fadeIn = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  };

  const handleUploadConfirm = (file: File, _samplingRate: number) => {
    setUploadedFile(file.name);
    session.uploadCSV();
  };

  const [reportLoading, setReportLoading] = useState(false);

  const handleDownloadReport = async () => {
    if (!session.currentData) {
      const { toast } = await import('@/hooks/use-toast');
      toast({ title: 'No session data available', description: 'Please run a session first.', variant: 'destructive' });
      return;
    }
    setReportLoading(true);
    try {
      // Pass the current theme or default to dark
      await generateReport(session, (theme as 'light' | 'dark') || 'dark');
    } finally {
      setReportLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 space-y-4 max-w-[1440px] mx-auto">
      <DashboardHeader
        isConnected={session.isConnected}
        isStreaming={session.isStreaming}
        isModelLoaded={session.isModelLoaded}
        onConnect={session.connectMuse}
        onStart={session.startSession}
        onStop={() => {
          session.stopSession();
          if (session.currentData) {
            saveSession({
              isConnected: session.isConnected,
              isStreaming: false,
              isModelLoaded: session.isModelLoaded,
              currentData: session.currentData,
              bandPowerHistory: session.bandPowerHistory,
              emotionTimeline: session.emotionTimeline,
              sessionDuration: session.sessionDuration,
            }, uploadedFile ? 'Uploaded CSV' : 'Simulated EEG');
            setHistoryKey(k => k + 1);
          }
        }}
        onUploadCSV={() => setUploadOpen(true)}
        onDownloadReport={handleDownloadReport}
        uploadedFileName={uploadedFile}
        hasSessionData={!!session.currentData}
      />

      <UploadDialog
        open={uploadOpen}
        onOpenChange={setUploadOpen}
        onConfirm={handleUploadConfirm}
      />

      <motion.div {...fadeIn}>
        <MetricsGrid
          fatigue={session.currentData?.fatigue ?? null}
          sessionDuration={session.sessionDuration}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div className="lg:col-span-2" {...fadeIn} transition={{ delay: 0.1 }}>
          <BandPowerChart data={session.bandPowerHistory} />
        </motion.div>

        <motion.div {...fadeIn} transition={{ delay: 0.15 }}>
          <FatigueGauge
            value={session.currentData?.fatigue.fatigueIndex ?? 0}
            riskLevel={session.currentData?.fatigue.riskLevel ?? 'LOW'}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <motion.div className="lg:col-span-2" {...fadeIn} transition={{ delay: 0.2 }}>
          <EmotionTimeline data={session.emotionTimeline} />
        </motion.div>

        <motion.div {...fadeIn} transition={{ delay: 0.25 }}>
          <EmotionMeter emotion={session.currentData?.emotion ?? null} />
        </motion.div>
      </div>

      {/* Recommendation Panel */}
      <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
        <RecommendationPanel
          riskLevel={session.currentData?.fatigue.riskLevel ?? 'LOW'}
          emotionLabel={session.currentData?.emotion.label ?? 'Neutral'}
        />
      </motion.div>

      {/* Session History */}
      <motion.div {...fadeIn} transition={{ delay: 0.35 }}>
        <SessionHistoryPanel refreshKey={historyKey} />
      </motion.div>

      {!session.isStreaming && !session.currentData && (
        <motion.div
          className="glass-card p-12 flex flex-col items-center justify-center text-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center glow-cyan">
            <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M8 12c0-2 1-4 4-4s4 2 4 4" />
              <circle cx="9" cy="10" r="1" fill="currentColor" />
              <circle cx="15" cy="10" r="1" fill="currentColor" />
            </svg>
          </div>
          <h2 className="text-xl font-bold">Ready to Monitor</h2>
          <p className="text-sm text-muted-foreground max-w-md">
            Connect your Muse headband or upload a CSV/XLSX file to begin real-time mental fatigue analysis.
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Index;
