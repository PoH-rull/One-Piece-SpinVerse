// Sound Effects Utility for One Piece Spinverse Character Generator

import { RarityTier } from '../types/core';

export interface SoundConfig {
  frequency: number;
  duration: number;
  volume: number;
  type: 'sine' | 'square' | 'sawtooth' | 'triangle';
}

export class SoundEffectsManager {
  private audioContext: AudioContext | null = null;
  private isEnabled: boolean = true;

  constructor() {
    // Initialize AudioContext on first user interaction
    this.initializeAudioContext();
  }

  private initializeAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn('Web Audio API not supported:', error);
      this.isEnabled = false;
    }
  }

  private async ensureAudioContext() {
    if (!this.audioContext) {
      this.initializeAudioContext();
    }

    if (this.audioContext && this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch (error) {
        console.warn('Failed to resume audio context:', error);
      }
    }
  }

  private playTone(config: SoundConfig) {
    if (!this.isEnabled || !this.audioContext) return;

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.setValueAtTime(config.frequency, this.audioContext.currentTime);
      oscillator.type = config.type;

      gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(config.volume, this.audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + config.duration);

      oscillator.start(this.audioContext.currentTime);
      oscillator.stop(this.audioContext.currentTime + config.duration);
    } catch (error) {
      console.warn('Failed to play sound:', error);
    }
  }

  private playChord(frequencies: number[], duration: number, volume: number = 0.1) {
    frequencies.forEach((freq, index) => {
      setTimeout(() => {
        this.playTone({
          frequency: freq,
          duration: duration,
          volume: volume,
          type: 'sine'
        });
      }, index * 50);
    });
  }

  // Wheel spinning sound
  async playWheelSpin() {
    await this.ensureAudioContext();
    
    // Create a spinning sound effect with increasing pitch
    const baseFreq = 200;
    const duration = 0.1;
    
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        this.playTone({
          frequency: baseFreq + (i * 10),
          duration: duration,
          volume: 0.05,
          type: 'square'
        });
      }, i * 100);
    }
  }

  // Rarity-based result sounds
  async playRaritySound(rarity: RarityTier) {
    await this.ensureAudioContext();

    switch (rarity) {
      case RarityTier.COMMON:
        // Simple single tone
        this.playTone({
          frequency: 440,
          duration: 0.3,
          volume: 0.1,
          type: 'sine'
        });
        break;

      case RarityTier.UNCOMMON:
        // Two-tone chord
        this.playChord([440, 554], 0.4, 0.08);
        break;

      case RarityTier.RARE:
        // Three-tone ascending
        this.playChord([440, 554, 659], 0.5, 0.08);
        break;

      case RarityTier.VERY_RARE:
        // Four-tone with slight delay
        this.playChord([440, 554, 659, 880], 0.6, 0.08);
        break;

      case RarityTier.EPIC:
        // Epic fanfare with dramatic chord progression
        this.playChord([330, 415, 523, 659], 0.8, 0.1);
        setTimeout(() => {
          this.playChord([440, 554, 698, 880], 0.8, 0.1);
        }, 200);
        break;

      case RarityTier.LEGENDARY:
        // Lightning-like crackling sound with high frequencies
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            this.playTone({
              frequency: 1000 + Math.random() * 1000,
              duration: 0.1,
              volume: 0.08,
              type: 'sawtooth'
            });
          }, i * 50);
        }
        // Follow with triumphant chord
        setTimeout(() => {
          this.playChord([523, 659, 784, 1047], 1.0, 0.12);
        }, 300);
        break;

      case RarityTier.MYTHIC:
        // Conqueror's Haki - deep, powerful bass with ethereal high notes
        // Deep bass rumble
        this.playTone({
          frequency: 55,
          duration: 1.5,
          volume: 0.15,
          type: 'sine'
        });
        
        // Ethereal high notes
        setTimeout(() => {
          this.playChord([1760, 2093, 2637, 3520], 1.2, 0.08);
        }, 200);
        
        // Final triumphant chord
        setTimeout(() => {
          this.playChord([440, 554, 659, 880, 1109], 1.5, 0.12);
        }, 600);
        break;
    }
  }

  // Devil Fruit specific sounds
  async playDevilFruitSound(fruitType: string) {
    await this.ensureAudioContext();

    switch (fruitType) {
      case 'Logia':
        // Elemental whoosh sound
        for (let i = 0; i < 10; i++) {
          setTimeout(() => {
            this.playTone({
              frequency: 200 + Math.sin(i * 0.5) * 100,
              duration: 0.15,
              volume: 0.06,
              type: 'sawtooth'
            });
          }, i * 30);
        }
        break;

      case 'Mythical Zoan':
        // Mystical creature roar
        this.playTone({
          frequency: 80,
          duration: 0.8,
          volume: 0.12,
          type: 'sawtooth'
        });
        setTimeout(() => {
          this.playTone({
            frequency: 160,
            duration: 0.6,
            volume: 0.1,
            type: 'square'
          });
        }, 200);
        break;

      case 'Ancient Zoan':
        // Prehistoric roar
        this.playTone({
          frequency: 60,
          duration: 1.0,
          volume: 0.14,
          type: 'sawtooth'
        });
        break;

      case 'Zoan':
        // Animal transformation sound
        this.playTone({
          frequency: 220,
          duration: 0.5,
          volume: 0.08,
          type: 'square'
        });
        break;

      case 'Paramecia':
      default:
        // General power activation
        this.playChord([330, 440, 554], 0.6, 0.08);
        break;
    }
  }

  // Haki activation sounds
  async playHakiSound(hakiType: string) {
    await this.ensureAudioContext();

    switch (hakiType) {
      case 'Conquerors':
        // Powerful, intimidating sound
        this.playTone({
          frequency: 40,
          duration: 1.2,
          volume: 0.16,
          type: 'sine'
        });
        setTimeout(() => {
          this.playChord([880, 1109, 1397], 0.8, 0.1);
        }, 300);
        break;

      case 'Armament':
        // Metallic hardening sound
        this.playTone({
          frequency: 150,
          duration: 0.4,
          volume: 0.1,
          type: 'square'
        });
        break;

      case 'Observation':
        // Ethereal awareness sound
        this.playChord([1760, 2093, 2637], 0.6, 0.06);
        break;
    }
  }

  // Battle victory sound
  async playVictorySound() {
    await this.ensureAudioContext();
    
    // Triumphant fanfare
    const victoryChords = [
      [523, 659, 784],
      [587, 740, 880],
      [659, 831, 988],
      [784, 988, 1175]
    ];

    victoryChords.forEach((chord, index) => {
      setTimeout(() => {
        this.playChord(chord, 0.8, 0.1);
      }, index * 200);
    });
  }

  // Enable/disable sound effects
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  isAudioEnabled(): boolean {
    return this.isEnabled && !!this.audioContext;
  }
}

// Global sound effects manager instance
export const soundEffects = new SoundEffectsManager();