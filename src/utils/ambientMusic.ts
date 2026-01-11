// Audio utilities for background music
export class AmbientMusicGenerator {
  private audioContext: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.gainNode = this.audioContext.createGain();
      this.gainNode.connect(this.audioContext.destination);
      this.gainNode.gain.value = 0.1; // Very low volume
    } catch (error) {
      console.log('Web Audio API not supported:', error);
    }
  }

  public async startAmbientMusic() {
    if (!this.audioContext || !this.gainNode || this.isPlaying) return;

    try {
      // Resume audio context if suspended (required for user interaction)
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }

      // Create multiple oscillators for ambient chord
      const frequencies = [220, 277.18, 329.63, 440]; // A minor chord in different octaves
      
      frequencies.forEach((freq, index) => {
        const oscillator = this.audioContext!.createOscillator();
        const oscGain = this.audioContext!.createGain();
        
        oscillator.connect(oscGain);
        oscGain.connect(this.gainNode!);
        
        oscillator.type = 'sine';
        oscillator.frequency.value = freq;
        
        // Different volumes for each oscillator
        oscGain.gain.value = 0.02 + (index * 0.01);
        
        // Add subtle vibrato
        const lfo = this.audioContext!.createOscillator();
        const lfoGain = this.audioContext!.createGain();
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        lfo.frequency.value = 0.1 + (index * 0.05);
        lfoGain.gain.value = 2;
        lfo.type = 'sine';
        
        oscillator.start();
        lfo.start();
        
        this.oscillators.push(oscillator);
      });
      
      this.isPlaying = true;
    } catch (error) {
      console.log('Failed to start ambient music:', error);
    }
  }

  public stopAmbientMusic() {
    this.oscillators.forEach(osc => {
      try {
        osc.stop();
      } catch (error) {
        // Oscillator might already be stopped
      }
    });
    this.oscillators = [];
    this.isPlaying = false;
  }

  public setVolume(volume: number) {
    if (this.gainNode) {
      this.gainNode.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  public isCurrentlyPlaying() {
    return this.isPlaying;
  }
}