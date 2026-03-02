import type { DashboardState } from '@/hooks/useEEGSession';

export interface SessionRecord {
  id: string;
  timestamp: number;
  duration: number;
  fatigueScore: number;
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  dominantEmotion: string;
  inputSource: string;
  /** Full snapshot for re-generating reports */
  snapshot: DashboardState;
}

const STORAGE_KEY = 'neurofatigue_session_history';
const MAX_RECORDS = 20;

function load(): SessionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function save(records: SessionRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, MAX_RECORDS)));
}

export function getSessionHistory(): SessionRecord[] {
  return load();
}

export function saveSession(state: DashboardState, inputSource = 'Simulated EEG'): SessionRecord {
  const emotionCounts: Record<string, number> = {};
  state.emotionTimeline.forEach(e => {
    emotionCounts[e.label] = (emotionCounts[e.label] || 0) + 1;
  });
  const dominant = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'Neutral';

  const record: SessionRecord = {
    id: `NF-${Date.now().toString(36).toUpperCase()}`,
    timestamp: Date.now(),
    duration: state.sessionDuration,
    fatigueScore: state.currentData?.fatigue.fatigueIndex ?? 0,
    riskLevel: state.currentData?.fatigue.riskLevel ?? 'LOW',
    dominantEmotion: dominant,
    inputSource,
    snapshot: state,
  };

  const records = [record, ...load()];
  save(records);
  return record;
}

export function deleteSession(id: string) {
  save(load().filter(r => r.id !== id));
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
