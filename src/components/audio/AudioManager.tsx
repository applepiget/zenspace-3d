import { useEffect, useRef } from 'react';
import { useStore } from '../../store/useStore';
import { AudioController } from '../../utils/audio/AudioController';

export const AudioManager = () => {
  const audioState = useStore((state) => state.audio);
  const controllerRef = useRef<AudioController | null>(null);

  useEffect(() => {
    controllerRef.current = new AudioController();
    return () => {
      controllerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.setVolume(audioState.volume);
    }
  }, [audioState.volume]);

  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) return;

    if (!audioState.isPlaying) {
      controller.stop();
      return;
    }

    if (audioState.audioSource === 'white-noise') {
      controller.playWhiteNoise(audioState.whiteNoiseType);
    } else if (audioState.audioSource === 'local' && audioState.localFiles.length > 0) {
      // Play the first file for now (MVP)
      controller.playFile(audioState.localFiles[0].url);
    } else {
        controller.stop();
    }
  }, [
    audioState.isPlaying, 
    audioState.audioSource, 
    audioState.whiteNoiseType, 
    audioState.localFiles
  ]);

  return null;
};
