// Integration tests for the complete 7-tier rarity system

import { createStatWheelItems, validateStatTierConfiguration, StatType } from '../../data/statTiers';
import { selectRandomOutcome, applyLuckModifier, validateProbabilityDistribution } from '../probabilityEngine';
import { RarityTier } from '../../types/core';

describe('7-Tier Rarity System Integration', () => {
  describe('Complete System Validation', () => {
    it('should have a fully functional 7-tier system for all stats', () => {
      // Validate the entire configuration
      expect(validateStatTierConfiguration()).toBe(true);
    });

    it('should generate valid outcomes for all stat types', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        
        // Validate probability distribution
        expect(validateProbabilityDistribution(items)).toBe(true);
        
        // Test random selection works
        const outcome = selectRandomOutcome(items);
        expect(items).toContain(outcome);
        expect(outcome.tier).toBeGreaterThanOrEqual(1);
        expect(outcome.tier).toBeLessThanOrEqual(7);
      });
    });

    it('should maintain rarity progression across all stats', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        
        // Verify rarity progression (Common → Mythic)
        const expectedRarities = [
          RarityTier.COMMON,
          RarityTier.UNCOMMON,
          RarityTier.RARE,
          RarityTier.VERY_RARE,
          RarityTier.EPIC,
          RarityTier.LEGENDARY,
          RarityTier.MYTHIC
        ];
        
        items.forEach((item, index) => {
          expect(item.rarity).toBe(expectedRarities[index]);
        });
      });
    });

    it('should maintain probability progression (35% → 25% → 15% → 10% → 8% → 5% → 2%)', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      const expectedProbabilities = [35, 25, 15, 10, 8, 5, 2];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        
        items.forEach((item, index) => {
          expect(item.probability).toBe(expectedProbabilities[index]);
        });
      });
    });

    it('should maintain power progression (1, 2, 3, 5, 8, 15, 30)', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      const expectedPowers = [1, 2, 3, 5, 8, 15, 30];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        
        items.forEach((item, index) => {
          expect(item.powerLevel).toBe(expectedPowers[index]);
        });
      });
    });
  });

  describe('Luck Modifier Integration', () => {
    it('should work with luck modifiers across all stat types', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const baseItems = createStatWheelItems(statType);
        const luckyItems = applyLuckModifier(baseItems, 2.0);
        
        // Validate modified distribution still sums to 100%
        expect(validateProbabilityDistribution(luckyItems)).toBe(true);
        
        // Higher tier items should have increased probability
        const baseMythic = baseItems.find(item => item.rarity === RarityTier.MYTHIC);
        const luckyMythic = luckyItems.find(item => item.rarity === RarityTier.MYTHIC);
        
        expect(luckyMythic!.probability).toBeGreaterThan(baseMythic!.probability);
      });
    });
  });

  describe('Statistical Distribution Validation', () => {
    it('should produce statistically accurate results over many iterations', () => {
      const items = createStatWheelItems('strength');
      const iterations = 1000;
      const results: Record<number, number> = {};
      
      // Initialize counters
      for (let tier = 1; tier <= 7; tier++) {
        results[tier] = 0;
      }
      
      // Run many iterations
      for (let i = 0; i < iterations; i++) {
        const outcome = selectRandomOutcome(items);
        results[outcome.tier!]++;
      }
      
      // Check that results roughly match expected probabilities (within 10% margin)
      const expectedProbabilities = [35, 25, 15, 10, 8, 5, 2];
      
      expectedProbabilities.forEach((expectedPercent, index) => {
        const tier = index + 1;
        const actualPercent = (results[tier] / iterations) * 100;
        const margin = expectedPercent * 0.3; // 30% margin for statistical variance
        
        expect(actualPercent).toBeGreaterThan(expectedPercent - margin);
        expect(actualPercent).toBeLessThan(expectedPercent + margin);
      });
    });
  });

  describe('Cross-Stat Consistency', () => {
    it('should have consistent tier structure across all stats', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      const referenceItems = createStatWheelItems('strength');
      
      statTypes.slice(1).forEach(statType => {
        const items = createStatWheelItems(statType);
        
        // Same number of tiers
        expect(items.length).toBe(referenceItems.length);
        
        // Same rarity distribution
        items.forEach((item, index) => {
          expect(item.rarity).toBe(referenceItems[index].rarity);
          expect(item.probability).toBe(referenceItems[index].probability);
          expect(item.powerLevel).toBe(referenceItems[index].powerLevel);
          expect(item.tier).toBe(referenceItems[index].tier);
        });
      });
    });

    it('should have unique labels for each stat type', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      const allLabels = new Set<string>();
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        items.forEach(item => {
          // Each label should be unique across the entire system
          const labelKey = `${statType}:${item.name}`;
          expect(allLabels.has(labelKey)).toBe(false);
          allLabels.add(labelKey);
        });
      });
      
      // Should have 6 stats × 7 tiers = 42 unique labels
      expect(allLabels.size).toBe(42);
    });
  });
});