// Unit tests for stat tier mapping system

import {
  STAT_TIER_LABELS,
  StatType,
  createStatWheelItems,
  createStatResult,
  validateStatTierConfiguration
} from '../statTiers';
import { RarityTier } from '../../types/core';

describe('Stat Tier Mapping System', () => {
  describe('STAT_TIER_LABELS', () => {
    it('should have labels for all 6 stat types', () => {
      const expectedStats: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      const actualStats = Object.keys(STAT_TIER_LABELS) as StatType[];
      
      expect(actualStats.sort()).toEqual(expectedStats.sort());
    });

    it('should have exactly 7 tiers for each stat', () => {
      Object.values(STAT_TIER_LABELS).forEach(labels => {
        expect(labels).toHaveLength(7);
      });
    });

    it('should have correct strength labels', () => {
      expect(STAT_TIER_LABELS.strength).toEqual([
        'Weakling', 'Weak', 'Average', 'Strong', 'Superhuman', 'Universal', 'One-Shot God'
      ]);
    });

    it('should have correct speed labels', () => {
      expect(STAT_TIER_LABELS.speed).toEqual([
        'Snail', 'Slow', 'Average', 'Fast', 'Supersonic', 'Universal', 'Omnipresent'
      ]);
    });

    it('should have correct endurance labels', () => {
      expect(STAT_TIER_LABELS.endurance).toEqual([
        'Fragile', 'Brittle', 'Average', 'Tough', 'Indestructible', 'Universal', 'Immortal'
      ]);
    });

    it('should have correct intelligence labels', () => {
      expect(STAT_TIER_LABELS.intelligence).toEqual([
        'Idiot', 'Dumb', 'Average', 'Smart', 'Genius', 'Omniscient', 'All-Knowing'
      ]);
    });

    it('should have correct battleIQ labels', () => {
      expect(STAT_TIER_LABELS.battleIQ).toEqual([
        'Clueless', 'Poor', 'Average', 'Tactical', 'Strategic', 'Universal', 'Omniscient'
      ]);
    });

    it('should have correct luck labels', () => {
      expect(STAT_TIER_LABELS.luck).toEqual([
        'Cursed', 'Unlucky', 'Average', 'Lucky', 'Blessed', 'Universal', 'Fate-Controller'
      ]);
    });
  });

  describe('createStatWheelItems', () => {
    it('should create 7 wheel items for any stat type', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        expect(items).toHaveLength(7);
      });
    });

    it('should create items with correct tier progression', () => {
      const items = createStatWheelItems('strength');
      
      items.forEach((item, index) => {
        expect(item.tier).toBe(index + 1);
        expect(item.name).toBe(STAT_TIER_LABELS.strength[index]);
      });
    });

    it('should assign correct rarities to tiers', () => {
      const items = createStatWheelItems('speed');
      
      expect(items[0].rarity).toBe(RarityTier.COMMON);      // Tier 1
      expect(items[1].rarity).toBe(RarityTier.UNCOMMON);    // Tier 2
      expect(items[2].rarity).toBe(RarityTier.RARE);        // Tier 3
      expect(items[3].rarity).toBe(RarityTier.VERY_RARE);   // Tier 4
      expect(items[4].rarity).toBe(RarityTier.EPIC);        // Tier 5
      expect(items[5].rarity).toBe(RarityTier.LEGENDARY);   // Tier 6
      expect(items[6].rarity).toBe(RarityTier.MYTHIC);      // Tier 7
    });

    it('should assign correct probabilities (35% → 25% → 15% → 10% → 8% → 5% → 2%)', () => {
      const items = createStatWheelItems('intelligence');
      
      expect(items[0].probability).toBe(35); // Common
      expect(items[1].probability).toBe(25); // Uncommon
      expect(items[2].probability).toBe(15); // Rare
      expect(items[3].probability).toBe(10); // Very Rare
      expect(items[4].probability).toBe(8);  // Epic
      expect(items[5].probability).toBe(5);  // Legendary
      expect(items[6].probability).toBe(2);  // Mythic
    });

    it('should assign correct power values (1, 2, 3, 5, 8, 15, 30)', () => {
      const items = createStatWheelItems('battleIQ');
      
      expect(items[0].powerLevel).toBe(1);  // Tier 1
      expect(items[1].powerLevel).toBe(2);  // Tier 2
      expect(items[2].powerLevel).toBe(3);  // Tier 3
      expect(items[3].powerLevel).toBe(5);  // Tier 4
      expect(items[4].powerLevel).toBe(8);  // Tier 5
      expect(items[5].powerLevel).toBe(15); // Tier 6
      expect(items[6].powerLevel).toBe(30); // Tier 7
    });

    it('should assign appropriate icons for each stat type', () => {
      expect(createStatWheelItems('strength')[0].icon).toBe('💪');
      expect(createStatWheelItems('speed')[0].icon).toBe('⚡');
      expect(createStatWheelItems('endurance')[0].icon).toBe('🛡️');
      expect(createStatWheelItems('intelligence')[0].icon).toBe('🧠');
      expect(createStatWheelItems('battleIQ')[0].icon).toBe('⚔️');
      expect(createStatWheelItems('luck')[0].icon).toBe('🍀');
    });

    it('should assign different colors for different rarities', () => {
      const items = createStatWheelItems('luck');
      const colors = items.map(item => item.color);
      
      // All colors should be different (one for each rarity)
      const uniqueColors = new Set(colors);
      expect(uniqueColors.size).toBe(7);
    });

    it('should have probabilities that sum to 100%', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        const total = items.reduce((sum, item) => sum + item.probability, 0);
        expect(total).toBe(100);
      });
    });
  });

  describe('createStatResult', () => {
    it('should create a valid StatResult from a wheel item', () => {
      const wheelItem = createStatWheelItems('strength')[3]; // Tier 4 - Strong
      const statResult = createStatResult(wheelItem, 'strength');
      
      expect(statResult.tier).toBe(4);
      expect(statResult.label).toBe('Strong');
      expect(statResult.rarity).toBe(RarityTier.VERY_RARE);
      expect(statResult.powerValue).toBe(5);
    });

    it('should throw error for wheel item without tier', () => {
      const invalidWheelItem = {
        id: 'invalid',
        name: 'Invalid',
        rarity: RarityTier.COMMON,
        probability: 100,
        icon: '',
        color: ''
        // Missing tier property
      };
      
      expect(() => createStatResult(invalidWheelItem, 'strength')).toThrow('Wheel item must have a tier for stat results');
    });

    it('should use powerLevel from wheel item if available', () => {
      const wheelItem = {
        id: 'custom',
        name: 'Custom',
        rarity: RarityTier.EPIC,
        probability: 100,
        tier: 5,
        powerLevel: 999,
        icon: '',
        color: ''
      };
      
      const statResult = createStatResult(wheelItem, 'strength');
      expect(statResult.powerValue).toBe(999);
    });
  });

  describe('validateStatTierConfiguration', () => {
    it('should return true for valid configuration', () => {
      expect(validateStatTierConfiguration()).toBe(true);
    });

    it('should validate all stat types have 7 tiers', () => {
      // This test ensures our configuration is correct
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        expect(items).toHaveLength(7);
        
        // Check sequential tiers 1-7
        items.forEach((item, index) => {
          expect(item.tier).toBe(index + 1);
        });
      });
    });

    it('should validate probability distributions sum to 100%', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        const total = items.reduce((sum, item) => sum + item.probability, 0);
        expect(Math.abs(total - 100)).toBeLessThan(0.001);
      });
    });
  });

  describe('Tier Progression Validation', () => {
    it('should have consistent tier progression across all stats', () => {
      const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        
        // Verify power values increase with tier
        for (let i = 1; i < items.length; i++) {
          expect(items[i].powerLevel).toBeGreaterThan(items[i - 1].powerLevel!);
        }
        
        // Verify rarity increases with tier (probability decreases)
        for (let i = 1; i < items.length; i++) {
          expect(items[i].probability).toBeLessThan(items[i - 1].probability);
        }
      });
    });

    it('should maintain exponential power scaling', () => {
      const items = createStatWheelItems('strength');
      const expectedPowers = [1, 2, 3, 5, 8, 15, 30];
      
      items.forEach((item, index) => {
        expect(item.powerLevel).toBe(expectedPowers[index]);
      });
    });
  });
});