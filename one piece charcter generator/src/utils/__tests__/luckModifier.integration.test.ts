// Integration tests for luck modifier system with probability engine

import { applyLuckModifier, selectRandomOutcome, getLuckModifierVisualEffects } from '../probabilityEngine';
import { LUCK_MODIFIERS } from '../../data/luckModifiers';
import { WheelItem, RarityTier } from '../../types/core';

// Mock wheel items for testing
const mockWheelItems: WheelItem[] = [
  {
    id: 'common-1',
    name: 'Common Item',
    rarity: RarityTier.COMMON,
    probability: 35,
    icon: '⚪',
    color: '#8B8B8B'
  },
  {
    id: 'uncommon-1',
    name: 'Uncommon Item',
    rarity: RarityTier.UNCOMMON,
    probability: 25,
    icon: '🟢',
    color: '#4CAF50'
  },
  {
    id: 'rare-1',
    name: 'Rare Item',
    rarity: RarityTier.RARE,
    probability: 15,
    icon: '🔵',
    color: '#2196F3'
  },
  {
    id: 'very-rare-1',
    name: 'Very Rare Item',
    rarity: RarityTier.VERY_RARE,
    probability: 10,
    icon: '🟣',
    color: '#9C27B0'
  },
  {
    id: 'epic-1',
    name: 'Epic Item',
    rarity: RarityTier.EPIC,
    probability: 8,
    icon: '🟠',
    color: '#FF9800'
  },
  {
    id: 'legendary-1',
    name: 'Legendary Item',
    rarity: RarityTier.LEGENDARY,
    probability: 5,
    icon: '🔴',
    color: '#F44336'
  },
  {
    id: 'mythic-1',
    name: 'Mythic Item',
    rarity: RarityTier.MYTHIC,
    probability: 2,
    icon: '🟡',
    color: '#FFD700'
  }
];

describe('Luck Modifier Integration Tests', () => {
  describe('applyLuckModifier with predefined modifiers', () => {
    it('should not modify probabilities for normal luck', () => {
      const normalLuck = LUCK_MODIFIERS.find(m => m.id === 'normal')!;
      const modifiedItems = applyLuckModifier(mockWheelItems, normalLuck.multiplier);
      
      // Probabilities should remain the same
      mockWheelItems.forEach((originalItem, index) => {
        expect(modifiedItems[index].probability).toBeCloseTo(originalItem.probability, 2);
      });
    });

    it('should increase rare item probabilities for blessed luck', () => {
      const blessedLuck = LUCK_MODIFIERS.find(m => m.id === 'blessed')!;
      const modifiedItems = applyLuckModifier(mockWheelItems, blessedLuck.multiplier);
      
      // Find mythic and common items
      const originalMythic = mockWheelItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      const originalCommon = mockWheelItems.find(item => item.rarity === RarityTier.COMMON)!;
      const modifiedMythic = modifiedItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      const modifiedCommon = modifiedItems.find(item => item.rarity === RarityTier.COMMON)!;
      
      // Mythic should have higher probability, common should have lower
      expect(modifiedMythic.probability).toBeGreaterThan(originalMythic.probability);
      expect(modifiedCommon.probability).toBeLessThan(originalCommon.probability);
    });

    it('should significantly boost rare items for lucky modifier', () => {
      const luckyModifier = LUCK_MODIFIERS.find(m => m.id === 'lucky')!;
      const modifiedItems = applyLuckModifier(mockWheelItems, luckyModifier.multiplier);
      
      const originalMythic = mockWheelItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      const originalLegendary = mockWheelItems.find(item => item.rarity === RarityTier.LEGENDARY)!;
      const modifiedMythic = modifiedItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      const modifiedLegendary = modifiedItems.find(item => item.rarity === RarityTier.LEGENDARY)!;
      
      // Both should have significantly higher probabilities
      expect(modifiedMythic.probability).toBeGreaterThan(originalMythic.probability * 1.5);
      expect(modifiedLegendary.probability).toBeGreaterThan(originalLegendary.probability * 1.3);
    });

    it('should dramatically boost rare items for divine favor', () => {
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      const modifiedItems = applyLuckModifier(mockWheelItems, divineModifier.multiplier);
      
      const originalMythic = mockWheelItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      const modifiedMythic = modifiedItems.find(item => item.rarity === RarityTier.MYTHIC)!;
      
      // Should have dramatically higher probability
      expect(modifiedMythic.probability).toBeGreaterThan(originalMythic.probability * 2);
    });

    it('should maintain probability sum of 100% after modification', () => {
      LUCK_MODIFIERS.forEach(modifier => {
        const modifiedItems = applyLuckModifier(mockWheelItems, modifier.multiplier);
        const totalProbability = modifiedItems.reduce((sum, item) => sum + item.probability, 0);
        
        expect(totalProbability).toBeCloseTo(100, 1);
      });
    });
  });

  describe('selectRandomOutcome with luck modifiers', () => {
    it('should work with luck-modified probability distributions', () => {
      LUCK_MODIFIERS.forEach(modifier => {
        const modifiedItems = applyLuckModifier(mockWheelItems, modifier.multiplier);
        
        // Should not throw error and should return a valid item
        expect(() => {
          const result = selectRandomOutcome(modifiedItems);
          expect(mockWheelItems.some(item => item.name === result.name)).toBe(true);
        }).not.toThrow();
      });
    });

    it('should statistically favor rare items with high luck modifiers', () => {
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      const modifiedItems = applyLuckModifier(mockWheelItems, divineModifier.multiplier);
      
      // Mock Math.random to test specific outcomes
      const originalRandom = Math.random;
      
      // Test that mythic item can be selected with high probability
      Math.random = jest.fn(() => 0.01); // Very low random number
      const result = selectRandomOutcome(modifiedItems);
      
      // With divine luck and low random number, should likely get a rare item
      const rareRarities = [RarityTier.EPIC, RarityTier.LEGENDARY, RarityTier.MYTHIC];
      expect(rareRarities.includes(result.rarity)).toBe(true);
      
      Math.random = originalRandom;
    });
  });

  describe('getLuckModifierVisualEffects', () => {
    it('should return no effects for normal luck', () => {
      const normalLuck = LUCK_MODIFIERS.find(m => m.id === 'normal')!;
      const effects = getLuckModifierVisualEffects(normalLuck.multiplier);
      
      expect(effects.showEnhancedEffects).toBe(false);
      expect(effects.glowIntensity).toBe(0);
      expect(effects.particleCount).toBe(0);
    });

    it('should return enhanced effects for luck modifiers > 1.0', () => {
      const luckyModifier = LUCK_MODIFIERS.find(m => m.id === 'lucky')!;
      const effects = getLuckModifierVisualEffects(luckyModifier.multiplier);
      
      expect(effects.showEnhancedEffects).toBe(true);
      expect(effects.glowIntensity).toBeGreaterThan(0);
      expect(effects.particleCount).toBeGreaterThan(0);
    });

    it('should scale effects with luck multiplier intensity', () => {
      const blessedEffects = getLuckModifierVisualEffects(1.5);
      const luckyEffects = getLuckModifierVisualEffects(2.0);
      const divineEffects = getLuckModifierVisualEffects(3.0);
      
      expect(luckyEffects.glowIntensity).toBeGreaterThan(blessedEffects.glowIntensity);
      expect(divineEffects.glowIntensity).toBeGreaterThan(luckyEffects.glowIntensity);
      
      expect(luckyEffects.particleCount).toBeGreaterThan(blessedEffects.particleCount);
      expect(divineEffects.particleCount).toBeGreaterThan(luckyEffects.particleCount);
    });

    it('should cap effects at reasonable maximum values', () => {
      const extremeEffects = getLuckModifierVisualEffects(10.0);
      
      expect(extremeEffects.glowIntensity).toBeLessThanOrEqual(1.0);
      expect(extremeEffects.particleCount).toBeLessThanOrEqual(50); // Reasonable upper bound
    });
  });

  describe('End-to-end luck modifier workflow', () => {
    it('should complete full workflow: select modifier -> apply to items -> select outcome', () => {
      // Select divine luck modifier
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      
      // Apply to wheel items
      const modifiedItems = applyLuckModifier(mockWheelItems, divineModifier.multiplier);
      
      // Verify modification worked
      expect(modifiedItems).toHaveLength(mockWheelItems.length);
      const totalProbability = modifiedItems.reduce((sum, item) => sum + item.probability, 0);
      expect(totalProbability).toBeCloseTo(100, 1);
      
      // Select outcome
      const outcome = selectRandomOutcome(modifiedItems);
      expect(outcome).toBeDefined();
      expect(mockWheelItems.some(item => item.name === outcome.name)).toBe(true);
      
      // Get visual effects
      const effects = getLuckModifierVisualEffects(divineModifier.multiplier);
      expect(effects.showEnhancedEffects).toBe(true);
    });

    it('should handle multiple consecutive applications correctly', () => {
      let currentItems = [...mockWheelItems];
      
      // Apply multiple luck modifiers in sequence (simulating user changing luck)
      LUCK_MODIFIERS.forEach(modifier => {
        currentItems = applyLuckModifier(mockWheelItems, modifier.multiplier); // Always start from original
        
        // Verify each application maintains valid state
        expect(currentItems).toHaveLength(mockWheelItems.length);
        const totalProbability = currentItems.reduce((sum, item) => sum + item.probability, 0);
        expect(totalProbability).toBeCloseTo(100, 1);
        
        // Should be able to select outcome
        expect(() => selectRandomOutcome(currentItems)).not.toThrow();
      });
    });
  });

  describe('Statistical validation', () => {
    it('should show statistical difference in outcomes over multiple spins', () => {
      const normalLuck = LUCK_MODIFIERS.find(m => m.id === 'normal')!;
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      
      const normalItems = applyLuckModifier(mockWheelItems, normalLuck.multiplier);
      const divineItems = applyLuckModifier(mockWheelItems, divineModifier.multiplier);
      
      // Mock multiple spins
      const originalRandom = Math.random;
      const mockRandomValues = Array.from({ length: 100 }, (_, i) => i / 100);
      let randomIndex = 0;
      
      Math.random = jest.fn(() => {
        const value = mockRandomValues[randomIndex % mockRandomValues.length];
        randomIndex++;
        return value;
      });
      
      // Count rare outcomes for both luck levels
      let normalRareCount = 0;
      let divineRareCount = 0;
      const rareRarities = [RarityTier.EPIC, RarityTier.LEGENDARY, RarityTier.MYTHIC];
      
      for (let i = 0; i < 100; i++) {
        const normalResult = selectRandomOutcome(normalItems);
        const divineResult = selectRandomOutcome(divineItems);
        
        if (rareRarities.includes(normalResult.rarity)) normalRareCount++;
        if (rareRarities.includes(divineResult.rarity)) divineRareCount++;
      }
      
      // Divine luck should produce more rare outcomes
      expect(divineRareCount).toBeGreaterThan(normalRareCount);
      
      Math.random = originalRandom;
    });
  });
});