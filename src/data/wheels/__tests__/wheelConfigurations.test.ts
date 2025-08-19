// Unit tests to validate all wheel configurations sum to 100% probability
import { raceWheelConfig, fishmanSubraces, minkSubraces, giantSubraces, skyIslanderSubraces } from '../raceWheel';
import { birthplaceWheelConfig } from '../birthplaceWheel';
import { willOfDWheelConfig } from '../willOfDWheel';
import { statsWheelConfigs } from '../statsWheels';
import { fightingStyleWheelConfig } from '../fightingStyleWheel';
import { WheelConfig, WheelItem } from '../../../types';

describe('Wheel Configuration Probability Validation', () => {
  const validateProbabilitySum = (items: WheelItem[], wheelName: string, tolerance = 0.01) => {
    const totalProbability = items.reduce((sum, item) => sum + item.probability, 0);
    expect(totalProbability).toBeCloseTo(100, 1);
    
    if (Math.abs(totalProbability - 100) > tolerance) {
      console.warn(`${wheelName} probability sum: ${totalProbability}% (expected: 100%)`);
    }
  };

  const validateWheelConfig = (config: WheelConfig) => {
    expect(config.id).toBeDefined();
    expect(config.name).toBeDefined();
    expect(config.category).toBeDefined();
    expect(config.items).toBeDefined();
    expect(Array.isArray(config.items)).toBe(true);
    expect(config.items.length).toBeGreaterThan(0);
    
    // Validate each item has required properties
    config.items.forEach((item, index) => {
      expect(item.id).toBeDefined();
      expect(item.name).toBeDefined();
      expect(item.rarity).toBeDefined();
      expect(typeof item.probability).toBe('number');
      expect(item.probability).toBeGreaterThan(0);
      expect(item.icon).toBeDefined();
      expect(item.color).toBeDefined();
    });
  };

  describe('Race Wheel Configuration', () => {
    test('should have valid configuration structure', () => {
      validateWheelConfig(raceWheelConfig);
    });

    test('should have probabilities that sum to 100%', () => {
      validateProbabilitySum(raceWheelConfig.items, 'Race Wheel');
    });

    test('should have valid subrace configurations', () => {
      validateProbabilitySum(fishmanSubraces, 'Fishman Subraces');
      validateProbabilitySum(minkSubraces, 'Mink Subraces');
      validateProbabilitySum(giantSubraces, 'Giant Subraces');
      validateProbabilitySum(skyIslanderSubraces, 'Sky Islander Subraces');
    });

    test('should have races with subrace flags properly configured', () => {
      const racesWithSubraces = raceWheelConfig.items.filter(item => item.subrace);
      expect(racesWithSubraces.length).toBeGreaterThan(0);
      
      // Verify specific races have subrace flags
      const fishman = raceWheelConfig.items.find(item => item.id === 'fishman');
      const mink = raceWheelConfig.items.find(item => item.id === 'mink');
      const giant = raceWheelConfig.items.find(item => item.id === 'giant');
      const skyIslander = raceWheelConfig.items.find(item => item.id === 'sky_islander');
      
      expect(fishman?.subrace).toBe('fishman');
      expect(mink?.subrace).toBe('mink');
      expect(giant?.subrace).toBe('giant');
      expect(skyIslander?.subrace).toBe('sky_islander');
    });
  });

  describe('Birthplace Wheel Configuration', () => {
    test('should have valid configuration structure', () => {
      validateWheelConfig(birthplaceWheelConfig);
    });

    test('should have probabilities that sum to 100%', () => {
      validateProbabilitySum(birthplaceWheelConfig.items, 'Birthplace Wheel');
    });

    test('should include One Piece locations', () => {
      const locationIds = birthplaceWheelConfig.items.map(item => item.id);
      expect(locationIds).toContain('east_blue');
      expect(locationIds).toContain('west_blue');
      expect(locationIds).toContain('north_blue');
      expect(locationIds).toContain('south_blue');
      expect(locationIds).toContain('grand_line_paradise');
      expect(locationIds).toContain('new_world');
      expect(locationIds).toContain('wano');
    });
  });

  describe('Will of D. Wheel Configuration', () => {
    test('should have valid configuration structure', () => {
      validateWheelConfig(willOfDWheelConfig);
    });

    test('should have probabilities that sum to 100%', () => {
      validateProbabilitySum(willOfDWheelConfig.items, 'Will of D. Wheel');
    });

    test('should have appropriate rarity distribution', () => {
      const yesItem = willOfDWheelConfig.items.find(item => item.id === 'yes');
      const noItem = willOfDWheelConfig.items.find(item => item.id === 'no');
      const unknownItem = willOfDWheelConfig.items.find(item => item.id === 'unknown');
      
      expect(yesItem?.rarity).toBe('mythic');
      expect(noItem?.rarity).toBe('common');
      expect(unknownItem?.rarity).toBe('rare');
      
      // Yes should be very rare (mythic)
      expect(yesItem?.probability).toBeLessThan(1);
      // No should be most common
      expect(noItem?.probability).toBeGreaterThan(90);
    });
  });

  describe('Stats Wheel Configurations', () => {
    test('should have 6 stat wheels', () => {
      expect(statsWheelConfigs).toHaveLength(6);
    });

    test('should have valid configuration structure for all stats', () => {
      statsWheelConfigs.forEach(config => {
        validateWheelConfig(config);
      });
    });

    test('should have probabilities that sum to 100% for all stats', () => {
      statsWheelConfigs.forEach(config => {
        validateProbabilitySum(config.items, `${config.name} Wheel`);
      });
    });

    test('should have 7-tier progression for all stats', () => {
      statsWheelConfigs.forEach(config => {
        expect(config.items).toHaveLength(7);
        
        // Check that tiers 1-7 are present
        const tiers = config.items.map(item => item.tier).sort();
        expect(tiers).toEqual([1, 2, 3, 4, 5, 6, 7]);
      });
    });

    test('should have stat-themed labels', () => {
      const strengthConfig = statsWheelConfigs.find(config => config.id === 'strength');
      const speedConfig = statsWheelConfigs.find(config => config.id === 'speed');
      const luckConfig = statsWheelConfigs.find(config => config.id === 'luck');
      
      expect(strengthConfig?.items.find(item => item.tier === 7)?.name).toBe('One-Shot God');
      expect(speedConfig?.items.find(item => item.tier === 1)?.name).toBe('Snail');
      expect(luckConfig?.items.find(item => item.tier === 1)?.name).toBe('Cursed');
    });

    test('should have consistent rarity distribution across stats', () => {
      const expectedRarities = ['common', 'uncommon', 'rare', 'very_rare', 'epic', 'legendary', 'mythic'];
      
      statsWheelConfigs.forEach(config => {
        const rarities = config.items.map(item => item.rarity);
        expect(rarities).toEqual(expectedRarities);
      });
    });
  });

  describe('Fighting Style Wheel Configuration', () => {
    test('should have valid configuration structure', () => {
      validateWheelConfig(fightingStyleWheelConfig);
    });

    test('should have probabilities that sum to 100%', () => {
      validateProbabilitySum(fightingStyleWheelConfig.items, 'Fighting Style Wheel');
    });

    test('should include One Piece martial arts', () => {
      const styleIds = fightingStyleWheelConfig.items.map(item => item.id);
      expect(styleIds).toContain('fishman_karate');
      expect(styleIds).toContain('black_leg_style');
      expect(styleIds).toContain('rokushiki');
      expect(styleIds).toContain('electro');
      expect(styleIds).toContain('hasshoken');
    });

    test('should have appropriate rarity for legendary styles', () => {
      const odenStyle = fightingStyleWheelConfig.items.find(item => item.id === 'oden_two_sword_style');
      expect(odenStyle?.rarity).toBe('mythic');
      expect(odenStyle?.probability).toBeLessThan(1);
    });
  });

  describe('Cross-Wheel Validation', () => {
    test('should have consistent power level scaling', () => {
      // Mythic items should have higher power levels than common items
      const allWheels = [
        raceWheelConfig,
        birthplaceWheelConfig,
        willOfDWheelConfig,
        ...statsWheelConfigs,
        fightingStyleWheelConfig
      ];

      allWheels.forEach(wheel => {
        const mythicItems = wheel.items.filter(item => item.rarity === 'mythic');
        const commonItems = wheel.items.filter(item => item.rarity === 'common');
        
        if (mythicItems.length > 0 && commonItems.length > 0) {
          const avgMythicPower = mythicItems.reduce((sum, item) => sum + (item.powerLevel || 0), 0) / mythicItems.length;
          const avgCommonPower = commonItems.reduce((sum, item) => sum + (item.powerLevel || 0), 0) / commonItems.length;
          
          expect(avgMythicPower).toBeGreaterThan(avgCommonPower);
        }
      });
    });

    test('should have unique IDs across all items', () => {
      const allWheels = [
        raceWheelConfig,
        birthplaceWheelConfig,
        willOfDWheelConfig,
        ...statsWheelConfigs,
        fightingStyleWheelConfig
      ];

      const allIds: string[] = [];
      allWheels.forEach(wheel => {
        wheel.items.forEach(item => {
          expect(allIds).not.toContain(item.id);
          allIds.push(item.id);
        });
      });
    });
  });
});