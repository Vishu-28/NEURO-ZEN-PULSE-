import { Button } from '@/components/ui/button';
import { StatusIndicator } from './StatusIndicator';
import { Activity, Play, Square, Upload, Download, FileSpreadsheet } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';

interface DashboardHeaderProps {
  isConnected: boolean;
  isStreaming: boolean;
  isModelLoaded: boolean;
  onConnect: () => void;
  onStart: () => void;
  onStop: () => void;
  onUploadCSV: () => void;
  onDownloadReport: () => void;
  uploadedFileName?: string | null;
  hasSessionData?: boolean;
}

export function DashboardHeader({
  isConnected,
  isStreaming,
  isModelLoaded,
  onConnect,
  onStart,
  onStop,
  onUploadCSV,
  onDownloadReport,
  uploadedFileName,
  hasSessionData,
}: DashboardHeaderProps) {
  return (
    <header className="glass-card p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center glow-cyan">
          <Activity className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">NeuroFatigue</h1>
          <p className="text-[10px] font-mono text-muted-foreground">
            Real-Time Mental Fatigue Detection
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <StatusIndicator label="Muse Connected" active={isConnected} color="cyan" />
        <StatusIndicator label="Streaming" active={isStreaming} color="green" />
        <StatusIndicator label="Model Loaded" active={isModelLoaded} color="magenta" />
        {uploadedFileName && (
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-neon-amber">
            <FileSpreadsheet className="h-3 w-3" />
            <span className="truncate max-w-[120px]">{uploadedFileName}</span>
          </div>
        )}
      </div>

      <div className="flex gap-2 flex-wrap items-center">
        <ThemeToggle />
        {!isConnected && (
          <Button size="sm" onClick={onConnect} className="font-mono text-xs gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
            <Activity className="h-3.5 w-3.5" /> Connect Muse
          </Button>
        )}
        {isConnected && !isStreaming && (
          <Button size="sm" onClick={onStart} className="font-mono text-xs gap-1.5 bg-neon-green text-primary-foreground hover:bg-neon-green/90">
            <Play className="h-3.5 w-3.5" /> Start Session
          </Button>
        )}
        {isStreaming && (
          <Button size="sm" onClick={onStop} variant="destructive" className="font-mono text-xs gap-1.5">
            <Square className="h-3.5 w-3.5" /> Stop
          </Button>
        )}
        <Button size="sm" variant="outline" onClick={onUploadCSV} className="font-mono text-xs gap-1.5 border-border text-foreground hover:bg-muted">
          <Upload className="h-3.5 w-3.5" /> Upload EEG
        </Button>
        <Button size="sm" variant="outline" className="font-mono text-xs gap-1.5 border-border text-foreground hover:bg-muted" disabled={!hasSessionData} onClick={onDownloadReport}>
          <Download className="h-3.5 w-3.5" /> Report
        </Button>
      </div>
    </header>
  );
}
