// Unit tests for probability engine

import {
  DEFAULT_RARITY_PROBABILITIES,
  validateProbabilityDistribution,
  selectRandomOutcome,
  applyLuckModifier,
  createTierProbabilityDistribution,
  calculateTierPowerValue
} from '../probabilityEngine';
import { RarityTier, WheelItem } from '../../types/core';

describe('Probability Engine', () => {
  describe('DEFAULT_RARITY_PROBABILITIES', () => {
    it('should have correct probability distribution (35% → 25% → 15% → 10% → 8% → 5% → 2%)', () => {
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.COMMON]).toBe(35);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.UNCOMMON]).toBe(25);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.RARE]).toBe(15);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.VERY_RARE]).toBe(10);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.EPIC]).toBe(8);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.LEGENDARY]).toBe(5);
      expect(DEFAULT_RARITY_PROBABILITIES[RarityTier.MYTHIC]).toBe(2);
    });

    it('should sum to 100%', () => {
      const total = Object.values(DEFAULT_RARITY_PROBABILITIES).reduce((sum, prob) => sum + prob, 0);
      expect(total).toBe(100);
    });
  });

  describe('validateProbabilityDistribution', () => {
    it('should return true for valid distribution', () => {
      const items: WheelItem[] = [
        { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 50, icon: '', color: '' },
        { id: '2', name: 'Rare', rarity: RarityTier.RARE, probability: 50, icon: '', color: '' }
      ];
      expect(validateProbabilityDistribution(items)).toBe(true);
    });

    it('should return false for invalid distribution', () => {
      const items: WheelItem[] = [
        { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 60, icon: '', color: '' },
        { id: '2', name: 'Rare', rarity: RarityTier.RARE, probability: 50, icon: '', color: '' }
      ];
      expect(validateProbabilityDistribution(items)).toBe(false);
    });

    it('should handle floating point precision', () => {
      const items: WheelItem[] = [
        { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 33.333, icon: '', color: '' },
        { id: '2', name: 'Rare', rarity: RarityTier.RARE, probability: 33.333, icon: '', color: '' },
        { id: '3', name: 'Epic', rarity: RarityTier.EPIC, probability: 33.334, icon: '', color: '' }
      ];
      expect(validateProbabilityDistribution(items)).toBe(true);
    });
  });

  describe('selectRandomOutcome', () => {
    const testItems: WheelItem[] = [
      { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 70, icon: '', color: '' },
      { id: '2', name: 'Rare', rarity: RarityTier.RARE, probability: 20, icon: '', color: '' },
      { id: '3', name: 'Epic', rarity: RarityTier.EPIC, probability: 10, icon: '', color: '' }
    ];

    it('should throw error for invalid probability distribution', () => {
      const invalidItems: WheelItem[] = [
        { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 60, icon: '', color: '' },
        { id: '2', name: 'Rare', rarity: RarityTier.RARE, probability: 50, icon: '', color: '' }
      ];
      expect(() => selectRandomOutcome(invalidItems)).toThrow('Probability distribution does not sum to 100%');
    });

    it('should return an item from the list', () => {
      const result = selectRandomOutcome(testItems);
      expect(testItems).toContain(result);
    });

    it('should respect probability distribution over many iterations', () => {
      const iterations = 10000;
      const results = { '1': 0, '2': 0, '3': 0 };
      
      for (let i = 0; i < iterations; i++) {
        const result = selectRandomOutcome(testItems);
        results[result.id as keyof typeof results]++;
      }

      // Allow 5% margin of error
      expect(results['1'] / iterations).toBeCloseTo(0.7, 1);
      expect(results['2'] / iterations).toBeCloseTo(0.2, 1);
      expect(results['3'] / iterations).toBeCloseTo(0.1, 1);
    });
  });

  describe('applyLuckModifier', () => {
    const baseItems: WheelItem[] = [
      { id: '1', name: 'Common', rarity: RarityTier.COMMON, probability: 50, icon: '', color: '' },
      { id: '2', name: 'Legendary', rarity: RarityTier.LEGENDARY, probability: 50, icon: '', color: '' }
    ];

    it('should return original items when luck multiplier is 1.0', () => {
      const result = applyLuckModifier(baseItems, 1.0);
      expect(result).toEqual(baseItems);
    });

    it('should increase probability of higher rarities with luck > 1', () => {
      const result = applyLuckModifier(baseItems, 2.0);
      const legendaryItem = result.find(item => item.rarity === RarityTier.LEGENDARY);
      const commonItem = result.find(item => item.rarity === RarityTier.COMMON);
      
      expect(legendaryItem!.probability).toBeGreaterThan(50);
      expect(commonItem!.probability).toBeLessThan(50);
    });

    it('should maintain 100% total probability after modification', () => {
      const result = applyLuckModifier(baseItems, 3.0);
      const total = result.reduce((sum, item) => sum + item.probability, 0);
      expect(total).toBeCloseTo(100, 5);
    });
  });

  describe('createTierProbabilityDistribution', () => {
    it('should create 7 tiers with correct rarities', () => {
      const distribution = createTierProbabilityDistribution();
      
      expect(Object.keys(distribution)).toHaveLength(7);
      expect(distribution[1].rarity).toBe(RarityTier.COMMON);
      expect(distribution[2].rarity).toBe(RarityTier.UNCOMMON);
      expect(distribution[3].rarity).toBe(RarityTier.RARE);
      expect(distribution[4].rarity).toBe(RarityTier.VERY_RARE);
      expect(distribution[5].rarity).toBe(RarityTier.EPIC);
      expect(distribution[6].rarity).toBe(RarityTier.LEGENDARY);
      expect(distribution[7].rarity).toBe(RarityTier.MYTHIC);
    });

    it('should use default probability values', () => {
      const distribution = createTierProbabilityDistribution();
      
      expect(distribution[1].probability).toBe(35);
      expect(distribution[2].probability).toBe(25);
      expect(distribution[3].probability).toBe(15);
      expect(distribution[4].probability).toBe(10);
      expect(distribution[5].probability).toBe(8);
      expect(distribution[6].probability).toBe(5);
      expect(distribution[7].probability).toBe(2);
    });
  });

  describe('calculateTierPowerValue', () => {
    it('should return correct power values for each tier', () => {
      expect(calculateTierPowerValue(1)).toBe(1);
      expect(calculateTierPowerValue(2)).toBe(2);
      expect(calculateTierPowerValue(3)).toBe(3);
      expect(calculateTierPowerValue(4)).toBe(5);
      expect(calculateTierPowerValue(5)).toBe(8);
      expect(calculateTierPowerValue(6)).toBe(15);
      expect(calculateTierPowerValue(7)).toBe(30);
    });

    it('should return 1 for invalid tiers', () => {
      expect(calculateTierPowerValue(0)).toBe(1);
      expect(calculateTierPowerValue(8)).toBe(1);
      expect(calculateTierPowerValue(-1)).toBe(1);
    });
  });
});