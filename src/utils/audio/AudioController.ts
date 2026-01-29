export class AudioController {
  private ctx: AudioContext;
  private gainNode: GainNode;
  private sourceNode: AudioBufferSourceNode | MediaElementAudioSourceNode | null = null;
  private audioElement: HTMLAudioElement | null = null;

  constructor() {
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.gainNode = this.ctx.createGain();
    this.gainNode.connect(this.ctx.destination);
  }

  async resume() {
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  setVolume(value: number) {
    this.gainNode.gain.setTargetAtTime(value, this.ctx.currentTime, 0.1);
  }

  stop() {
    if (this.sourceNode) {
      if (this.sourceNode instanceof AudioBufferSourceNode) {
        try {
            this.sourceNode.stop();
        } catch (e) {
            // ignore if already stopped
        }
      }
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }
    
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.src = '';
      this.audioElement = null;
    }
  }

  // Simple internal noise generator to replace the deleted file
  private createNoiseBuffer(): AudioBuffer {
    const bufferSize = this.ctx.sampleRate * 2; // 2 seconds
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playWhiteNoise(type: 'rain' | 'fire' | 'fan' | 'ocean' | 'forest') {
    this.stop();
    this.resume();

    // Just use basic white noise for all types now since generator was removed
    // In a real app, we'd restore the generator or load samples
    const buffer = this.createNoiseBuffer();

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.connect(this.gainNode);
    source.start();
    
    this.sourceNode = source;
  }

  playFile(url: string) {
    this.stop();
    this.resume();

    const audio = new Audio(url);
    audio.loop = true;
    audio.play().catch(e => console.error("Playback failed", e));
    
    const source = this.ctx.createMediaElementSource(audio);
    source.connect(this.gainNode);
    
    this.audioElement = audio;
    this.sourceNode = source;
  }
}
