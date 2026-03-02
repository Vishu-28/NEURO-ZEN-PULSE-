import { useState, useEffect, useRef, useCallback } from 'react';
import { eegSimulator, SessionData } from '@/services/eegSimulator';

interface BandPowerHistory {
  time: number;
  theta: number;
  alpha: number;
  beta: number;
}

interface EmotionHistory {
  time: number;
  valence: number;
  arousal: number;
  label: string;
}

export interface DashboardState {
  isConnected: boolean;
  isStreaming: boolean;
  isModelLoaded: boolean;
  currentData: SessionData | null;
  bandPowerHistory: BandPowerHistory[];
  emotionTimeline: EmotionHistory[];
  sessionDuration: number;
}

export function useEEGSession() {
  const [state, setState] = useState<DashboardState>({
    isConnected: false,
    isStreaming: false,
    isModelLoaded: true,
    currentData: null,
    bandPowerHistory: [],
    emotionTimeline: [],
    sessionDuration: 0,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const connectMuse = useCallback(() => {
    setState(s => ({ ...s, isConnected: true }));
  }, []);

  const startSession = useCallback(() => {
    eegSimulator.start();
    setState(s => ({ ...s, isStreaming: true }));

    intervalRef.current = setInterval(() => {
      const sample = eegSimulator.generateSample();
      if (!sample) return;

      const avgBand = {
        theta: 0, alpha: 0, beta: 0,
      };
      const channels = Object.values(sample.features);
      channels.forEach(ch => {
        avgBand.theta += ch.bandPowers.theta;
        avgBand.alpha += ch.bandPowers.alpha;
        avgBand.beta += ch.bandPowers.beta;
      });
      avgBand.theta /= channels.length;
      avgBand.alpha /= channels.length;
      avgBand.beta /= channels.length;

      setState(s => {
        const newBandHistory = [...s.bandPowerHistory, {
          time: Math.round(sample.sessionDuration),
          ...avgBand,
        }].slice(-60);

        const newEmotionTimeline = [...s.emotionTimeline, {
          time: Math.round(sample.sessionDuration),
          valence: sample.emotion.valence,
          arousal: sample.emotion.arousal,
          label: sample.emotion.label,
        }].slice(-60);

        return {
          ...s,
          currentData: sample,
          bandPowerHistory: newBandHistory,
          emotionTimeline: newEmotionTimeline,
          sessionDuration: sample.sessionDuration,
        };
      });
    }, 500);
  }, []);

  const stopSession = useCallback(() => {
    eegSimulator.stop();
    if (intervalRef.current) clearInterval(intervalRef.current);
    setState(s => ({ ...s, isStreaming: false }));
  }, []);

  const uploadCSV = useCallback(() => {
    // Simulate CSV upload by auto-connecting and starting
    setState(s => ({ ...s, isConnected: true }));
    startSession();
  }, [startSession]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      eegSimulator.stop();
    };
  }, []);

  return {
    ...state,
    connectMuse,
    startSession,
    stopSession,
    uploadCSV,
  };
}
