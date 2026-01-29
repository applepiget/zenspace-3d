export interface SceneState {
  currentScene: 'space' | 'beach' | 'desert' | 'dream' | 'custom';
  customBackgroundImage: string | null;
  lighting: {
    ambient: number;
    directional: number;
  };
  particles: boolean;
}

export interface TimerState {
  mode: 'focus' | 'short-break' | 'long-break';
  duration: number;
  timeLeft: number;
  isRunning: boolean;
  completedSessions: number;
  currentTheme: TimerTheme;
}

export interface TimerTheme {
  id: string;
  name: string;
  type: 'digital' | 'floating-3d' | 'progress-ring' | 'progress-bar' | 'minimal';
  style: {
    color: string;
    fontSize: number;
    position: 'center' | 'top' | 'bottom' | 'floating';
  };
}

export interface TimerConfig {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
  themes: TimerTheme[];
  presets: TimerPreset[];
}

export interface TimerPreset {
  id: string;
  name: string;
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  sessionsUntilLongBreak: number;
}

export interface AudioState {
  audioSource: 'local' | 'white-noise' | 'embed' | 'none';
  localFiles: AudioFile[];
  whiteNoiseType: 'rain' | 'fire' | 'fan' | 'ocean' | 'forest';
  embedUrl: string;
  volume: number;
  isPlaying: boolean;
  fadeInOut: boolean;
}

export interface AudioFile {
  id: string;
  name: string;
  url: string;
  duration: number;
}

export interface SettingsState {
  focusDuration: number;
  breakDuration: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  soundEnabled: boolean;
  soundVolume: number;
  theme: 'light' | 'dark' | 'auto';
}

export interface VisualState {
  mode: '3d-scene' | 'live-wallpaper' | 'upload-3d';
  current3DScene: string;
  wallpaperVideo: VideoFile | null;
  uploaded3DModel: Model3D | null;
  backgroundColor: string;
  particleIntensity: number;
}

export interface VideoFile {
  id: string;
  name: string;
  url: string;
  duration: number;
  loop: boolean;
}

export interface Model3D {
  id: string;
  name: string;
  url: string;
  scale: number;
  position: [number, number, number];
}

export interface AppState {
  timer: TimerState;
  scene: SceneState;
  audio: AudioState;
  settings: SettingsState;
  visual: VisualState;
  
  // Actions
  setTimerMode: (mode: TimerState['mode']) => void;
  setTimerDuration: (duration: number) => void;
  setTimerTimeLeft: (time: number) => void;
  setIsRunning: (isRunning: boolean) => void;
  incrementCompletedSessions: () => void;
  setTimerTheme: (theme: TimerTheme) => void;
  
  setSceneType: (type: SceneState['currentScene']) => void;
  setCustomBackgroundImage: (url: string | null) => void;
  toggleParticles: () => void;
  
  setAudioSource: (source: AudioState['audioSource']) => void;
  setWhiteNoiseType: (type: AudioState['whiteNoiseType']) => void;
  setVolume: (volume: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  addLocalAudio: (file: AudioFile) => void;
  
  updateSettings: (settings: Partial<SettingsState>) => void;
}
