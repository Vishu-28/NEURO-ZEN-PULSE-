import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Upload, FileSpreadsheet, Clock, Radio } from 'lucide-react';

interface UploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (file: File, samplingRate: number) => void;
}

export function UploadDialog({ open, onOpenChange, onConfirm }: UploadDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [samplingRate, setSamplingRate] = useState(256);
  const inputRef = useRef<HTMLInputElement>(null);

  const estimatedDuration = file
    ? `~${Math.round((file.size / (4 * 4 * samplingRate)) / 60)} min (est.)`
    : '—';

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setFile(f);
  };

  const handleConfirm = () => {
    if (file) {
      onConfirm(file, samplingRate);
      onOpenChange(false);
      setFile(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Upload EEG File</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Upload a Muse CSV or XLSX file. Channels (TP9, AF7, AF8, TP10) will be auto-detected.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={handleFile}
          />
          <Button
            variant="outline"
            className="w-full h-20 border-dashed border-2 border-border text-muted-foreground hover:border-primary hover:text-primary"
            onClick={() => inputRef.current?.click()}
          >
            <div className="flex flex-col items-center gap-1">
              <Upload className="h-5 w-5" />
              <span className="text-xs font-mono">{file ? file.name : 'Click to select file'}</span>
            </div>
          </Button>

          {file && (
            <div className="glass-card p-3 space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <FileSpreadsheet className="h-3.5 w-3.5 text-primary" />
                <span className="font-mono text-foreground truncate">{file.name}</span>
                <span className="ml-auto text-muted-foreground font-mono">
                  {(file.size / 1024).toFixed(0)} KB
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Radio className="h-3.5 w-3.5 text-neon-green" />
                <span className="text-muted-foreground">Sampling Rate:</span>
                <select
                  value={samplingRate}
                  onChange={e => setSamplingRate(Number(e.target.value))}
                  className="bg-muted text-foreground text-xs font-mono rounded px-2 py-0.5 border border-border"
                >
                  <option value={256}>256 Hz</option>
                  <option value={220}>220 Hz</option>
                  <option value={500}>500 Hz</option>
                </select>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Clock className="h-3.5 w-3.5 text-neon-amber" />
                <span className="text-muted-foreground">Est. Duration:</span>
                <span className="font-mono text-foreground">{estimatedDuration}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => onOpenChange(false)} className="font-mono text-xs">
            Cancel
          </Button>
          <Button size="sm" disabled={!file} onClick={handleConfirm} className="font-mono text-xs gap-1.5">
            <Upload className="h-3.5 w-3.5" /> Process File
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
