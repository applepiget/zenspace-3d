import { create } from 'zustand';
import { AppState, TimerTheme } from '../types';

const defaultTimerTheme: TimerTheme = {
  id: 'default',
  name: 'Default Digital',
  type: 'digital',
  style: {
    color: '#ffffff',
    fontSize: 120,
    position: 'center',
  },
};

export const useStore = create<AppState>((set) => ({
  timer: {
    mode: 'focus',
    duration: 25 * 60,
    timeLeft: 25 * 60,
    isRunning: false,
    completedSessions: 0,
    currentTheme: defaultTimerTheme,
  },
  scene: {
    currentScene: 'space',
    customBackgroundImage: null,
    lighting: {
      ambient: 0.5,
      directional: 1,
    },
    particles: true,
  },
  audio: {
    audioSource: 'none',
    localFiles: [],
    whiteNoiseType: 'rain',
    embedUrl: '',
    volume: 0.5,
    isPlaying: false,
    fadeInOut: true,
  },
  settings: {
    focusDuration: 25,
    breakDuration: 5,
    autoStartBreaks: false,
    autoStartFocus: false,
    soundEnabled: true,
    soundVolume: 0.5,
    theme: 'dark',
  },
  visual: {
    mode: '3d-scene',
    current3DScene: 'forest',
    wallpaperVideo: null,
    uploaded3DModel: null,
    backgroundColor: '#000000',
    particleIntensity: 0.5,
  },

  // Actions
  setTimerMode: (mode) =>
    set((state) => ({
      timer: { ...state.timer, mode },
    })),
  setTimerDuration: (duration) =>
    set((state) => ({
      timer: { ...state.timer, duration },
    })),
  setTimerTimeLeft: (timeLeft) =>
    set((state) => ({
      timer: { ...state.timer, timeLeft },
    })),
  setIsRunning: (isRunning) =>
    set((state) => ({
      timer: { ...state.timer, isRunning },
    })),
  incrementCompletedSessions: () =>
    set((state) => ({
      timer: { ...state.timer, completedSessions: state.timer.completedSessions + 1 },
    })),
  setTimerTheme: (currentTheme) =>
    set((state) => ({
      timer: { ...state.timer, currentTheme },
    })),

  setSceneType: (currentScene) =>
    set((state) => ({
      scene: { ...state.scene, currentScene },
    })),
  setCustomBackgroundImage: (url) =>
    set((state) => ({
      scene: { ...state.scene, customBackgroundImage: url },
    })),
  toggleParticles: () =>
    set((state) => ({
      scene: { ...state.scene, particles: !state.scene.particles },
    })),

  setAudioSource: (audioSource) =>
    set((state) => ({
      audio: { ...state.audio, audioSource },
    })),
  setWhiteNoiseType: (whiteNoiseType) =>
    set((state) => ({
      audio: { ...state.audio, whiteNoiseType },
    })),
  setVolume: (volume) =>
    set((state) => ({
      audio: { ...state.audio, volume },
    })),
  setIsPlaying: (isPlaying) =>
    set((state) => ({
      audio: { ...state.audio, isPlaying },
    })),
  addLocalAudio: (file) =>
    set((state) => ({
      audio: { ...state.audio, localFiles: [...state.audio.localFiles, file] },
    })),

  updateSettings: (newSettings) =>
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    })),
}));
