import { SoundEffectsManager } from '../soundEffects';
import { RarityTier } from '../../types/core';

// Mock Web Audio API
const mockAudioContext = {
  createOscillator: jest.fn(() => ({
    connect: jest.fn(),
    frequency: { setValueAtTime: jest.fn() },
    type: 'sine',
    start: jest.fn(),
    stop: jest.fn()
  })),
  createGain: jest.fn(() => ({
    connect: jest.fn(),
    gain: {
      setValueAtTime: jest.fn(),
      linearRampToValueAtTime: jest.fn(),
      exponentialRampToValueAtTime: jest.fn()
    }
  })),
  destination: {},
  currentTime: 0,
  state: 'running',
  resume: jest.fn().mockResolvedValue(undefined)
};

// Mock global AudioContext
(global as any).AudioContext = jest.fn(() => mockAudioContext);
(global as any).webkitAudioContext = jest.fn(() => mockAudioContext);

describe('SoundEffectsManager', () => {
  let soundManager: SoundEffectsManager;

  beforeEach(() => {
    jest.clearAllMocks();
    soundManager = new SoundEffectsManager();
  });

  it('initializes without errors', () => {
    expect(soundManager).toBeInstanceOf(SoundEffectsManager);
  });

  it('can be enabled and disabled', () => {
    expect(soundManager.isAudioEnabled()).toBe(true);
    
    soundManager.setEnabled(false);
    expect(soundManager.isAudioEnabled()).toBe(false);
    
    soundManager.setEnabled(true);
    expect(soundManager.isAudioEnabled()).toBe(true);
  });

  it('plays wheel spin sound', async () => {
    await soundManager.playWheelSpin();
    // Should not throw errors
    expect(true).toBe(true);
  });

  it('plays rarity sounds for all tiers', async () => {
    const rarities = Object.values(RarityTier);
    
    for (const rarity of rarities) {
      await soundManager.playRaritySound(rarity);
      // Should not throw errors
    }
    
    expect(true).toBe(true);
  });

  it('plays devil fruit sounds', async () => {
    const fruitTypes = ['Logia', 'Mythical Zoan', 'Ancient Zoan', 'Zoan', 'Paramecia'];
    
    for (const fruitType of fruitTypes) {
      await soundManager.playDevilFruitSound(fruitType);
      // Should not throw errors
    }
    
    expect(true).toBe(true);
  });

  it('plays haki sounds', async () => {
    const hakiTypes = ['Conquerors', 'Armament', 'Observation'];
    
    for (const hakiType of hakiTypes) {
      await soundManager.playHakiSound(hakiType);
      // Should not throw errors
    }
    
    expect(true).toBe(true);
  });

  it('plays victory sound', async () => {
    await soundManager.playVictorySound();
    // Should not throw errors
    expect(true).toBe(true);
  });

  it('handles disabled state gracefully', async () => {
    soundManager.setEnabled(false);
    
    await soundManager.playWheelSpin();
    await soundManager.playRaritySound(RarityTier.MYTHIC);
    await soundManager.playDevilFruitSound('Logia');
    await soundManager.playHakiSound('Conquerors');
    await soundManager.playVictorySound();
    
    // Should not throw errors when disabled
    expect(true).toBe(true);
  });
});