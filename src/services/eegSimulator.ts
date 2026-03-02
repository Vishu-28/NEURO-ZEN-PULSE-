// Simulated EEG data generator mimicking Muse headband output
// Channels: TP9, AF7, AF8, TP10

export interface EEGSample {
  timestamp: number;
  channels: {
    TP9: number;
    AF7: number;
    AF8: number;
    TP10: number;
  };
}

export interface BandPowers {
  theta: number;  // 4-8 Hz
  alpha: number;  // 8-13 Hz
  beta: number;   // 13-30 Hz
}

export interface ChannelFeatures {
  bandPowers: BandPowers;
  mean: number;
  variance: number;
  hjorthActivity: number;
  hjorthMobility: number;
  hjorthComplexity: number;
}

export interface EmotionState {
  valence: number;      // -1 to 1
  arousal: number;      // -1 to 1
  label: string;
  confidence: number;
}

export interface FatigueMetrics {
  fatigueIndex: number;       // 0-100
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH';
  thetaAlphaRatio: number;
  valenceStability: number;
  emotionDrift: number;
  transitionRate: number;
  negativeDuration: number;
  betaPowerTrend: number;
}

export interface SessionData {
  eegSample: EEGSample;
  features: Record<string, ChannelFeatures>;
  emotion: EmotionState;
  fatigue: FatigueMetrics;
  sessionDuration: number;
}

const EMOTIONS = ['Calm', 'Focused', 'Stressed', 'Fatigued', 'Relaxed', 'Anxious', 'Neutral', 'Alert'];

class EEGSimulator {
  private startTime: number = 0;
  private running = false;
  private fatigueAccumulator = 0;
  private emotionHistory: EmotionState[] = [];
  private valenceHistory: number[] = [];
  private phaseOffset = Math.random() * Math.PI * 2;

  start() {
    this.startTime = Date.now();
    this.running = true;
    this.fatigueAccumulator = 0;
    this.emotionHistory = [];
    this.valenceHistory = [];
    this.phaseOffset = Math.random() * Math.PI * 2;
  }

  stop() {
    this.running = false;
  }

  isRunning() {
    return this.running;
  }

  generateSample(): SessionData | null {
    if (!this.running) return null;

    const elapsed = (Date.now() - this.startTime) / 1000;
    const t = elapsed;

    // Simulate fatigue increasing over time
    this.fatigueAccumulator = Math.min(95, 15 + (elapsed / 60) * 20 + Math.sin(t * 0.05) * 10 + Math.random() * 8);

    const eegSample = this.generateEEG(t);
    const features = this.extractFeatures(t);
    const emotion = this.recognizeEmotion(t);
    const fatigue = this.computeFatigue(t);

    this.emotionHistory.push(emotion);
    if (this.emotionHistory.length > 100) this.emotionHistory.shift();
    this.valenceHistory.push(emotion.valence);
    if (this.valenceHistory.length > 50) this.valenceHistory.shift();

    return {
      eegSample,
      features,
      emotion,
      fatigue,
      sessionDuration: elapsed,
    };
  }

  private generateEEG(t: number): EEGSample {
    const noise = () => (Math.random() - 0.5) * 20;
    const theta = (ch: number) => Math.sin(2 * Math.PI * 6 * t + ch) * 15;
    const alpha = (ch: number) => Math.sin(2 * Math.PI * 10 * t + ch + this.phaseOffset) * 12;
    const beta = (ch: number) => Math.sin(2 * Math.PI * 20 * t + ch) * 8;

    const gen = (ch: number) => theta(ch) + alpha(ch) + beta(ch) + noise();

    return {
      timestamp: Date.now(),
      channels: {
        TP9: gen(0),
        AF7: gen(1),
        AF8: gen(2),
        TP10: gen(3),
      },
    };
  }

  private extractFeatures(t: number): Record<string, ChannelFeatures> {
    const channels = ['TP9', 'AF7', 'AF8', 'TP10'];
    const result: Record<string, ChannelFeatures> = {};

    channels.forEach((ch, i) => {
      const fatigueFactor = this.fatigueAccumulator / 100;
      const theta = 0.3 + fatigueFactor * 0.4 + Math.sin(t * 0.1 + i) * 0.1;
      const alpha = 0.4 - fatigueFactor * 0.15 + Math.cos(t * 0.08 + i) * 0.08;
      const beta = 0.35 - fatigueFactor * 0.2 + Math.sin(t * 0.12 + i) * 0.06;

      result[ch] = {
        bandPowers: {
          theta: Math.max(0.05, Math.min(1, theta)),
          alpha: Math.max(0.05, Math.min(1, alpha)),
          beta: Math.max(0.05, Math.min(1, beta)),
        },
        mean: Math.sin(t * 0.05 + i) * 5,
        variance: 10 + Math.random() * 5,
        hjorthActivity: 50 + Math.random() * 30,
        hjorthMobility: 0.3 + Math.random() * 0.4,
        hjorthComplexity: 1.2 + Math.random() * 0.8,
      };
    });

    return result;
  }

  private recognizeEmotion(t: number): EmotionState {
    const fatigueFactor = this.fatigueAccumulator / 100;
    const valence = Math.max(-1, Math.min(1, 0.5 - fatigueFactor * 0.8 + Math.sin(t * 0.03) * 0.3));
    const arousal = Math.max(-1, Math.min(1, 0.3 - fatigueFactor * 0.4 + Math.cos(t * 0.04) * 0.25));

    let label: string;
    if (valence > 0.3 && arousal > 0.3) label = 'Alert';
    else if (valence > 0.3 && arousal <= 0.3) label = 'Relaxed';
    else if (valence > 0 && arousal > 0) label = 'Focused';
    else if (valence > 0) label = 'Calm';
    else if (valence <= -0.3 && arousal > 0.3) label = 'Anxious';
    else if (valence <= -0.3) label = 'Stressed';
    else if (arousal < -0.2) label = 'Fatigued';
    else label = 'Neutral';

    return {
      valence,
      arousal,
      label,
      confidence: 0.65 + Math.random() * 0.3,
    };
  }

  private computeFatigue(t: number): FatigueMetrics {
    const fatigueIndex = Math.round(this.fatigueAccumulator);
    const valenceStd = this.valenceHistory.length > 2
      ? Math.sqrt(this.valenceHistory.reduce((s, v) => s + (v - this.valenceHistory.reduce((a, b) => a + b, 0) / this.valenceHistory.length) ** 2, 0) / this.valenceHistory.length)
      : 0.3;

    const riskLevel: 'LOW' | 'MODERATE' | 'HIGH' =
      fatigueIndex < 35 ? 'LOW' : fatigueIndex < 65 ? 'MODERATE' : 'HIGH';

    return {
      fatigueIndex,
      riskLevel,
      thetaAlphaRatio: 0.6 + (this.fatigueAccumulator / 100) * 0.8 + Math.random() * 0.1,
      valenceStability: Math.max(0, 1 - valenceStd * 2),
      emotionDrift: Math.min(1, (this.fatigueAccumulator / 100) * 0.7 + Math.random() * 0.15),
      transitionRate: Math.min(1, 0.1 + (this.fatigueAccumulator / 100) * 0.5 + Math.random() * 0.1),
      negativeDuration: Math.min(1, (this.fatigueAccumulator / 100) * 0.6),
      betaPowerTrend: Math.max(0, 0.8 - (this.fatigueAccumulator / 100) * 0.5),
    };
  }

  getEmotionHistory() {
    return [...this.emotionHistory];
  }
}

export const eegSimulator = new EEGSimulator();
