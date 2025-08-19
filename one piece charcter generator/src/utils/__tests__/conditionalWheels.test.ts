// Tests for conditional wheel systems
import { 
  getNextConditionalWheel, 
  shouldSkipSubsequentWheels, 
  validateConditionalWheels,
  validateWheelConfig,
  getWheelPaths
} from '../conditionalWheels';
import { 
  devilFruitWheelConfig,
  devilFruitTypeWheelConfig,
  weaponWheelConfig,
  weaponTypeWheelConfig,
  raceWheelConfig
} from '../../data/wheels';
import { WheelItem, RarityTier, WheelCategory, WheelConfig } from '../../types';

describe('Conditional Wheels', () => {
  describe('getNextConditionalWheel', () => {
    it('should return no trigger when no conditional wheels exist', () => {
      const selectedItem: WheelItem = {
        id: 'test',
        name: 'Test',
        rarity: RarityTier.COMMON,
        probability: 100,
        icon: '🧪',
        color: '#000000'
      };

      const result = getNextConditionalWheel(selectedItem, undefined);
      expect(result.shouldTrigger).toBe(false);
      expect(result.nextWheel).toBeUndefined();
    });

    it('should trigger Devil Fruit type wheel when "has_fruit" is selected', () => {
      const hasFruitItem = devilFruitWheelConfig.items.find(item => item.id === 'has_fruit')!;
      
      const result = getNextConditionalWheel(hasFruitItem, devilFruitWheelConfig.conditionalWheels);
      
      expect(result.shouldTrigger).toBe(true);
      expect(result.nextWheel).toBeDefined();
      expect(result.nextWheel!.id).toBe('devil_fruit_type');
    });

    it('should not trigger when "no_fruit" is selected', () => {
      const noFruitItem = devilFruitWheelConfig.items.find(item => item.id === 'no_fruit')!;
      
      const result = getNextConditionalWheel(noFruitItem, devilFruitWheelConfig.conditionalWheels);
      
      expect(result.shouldTrigger).toBe(false);
    });

    it('should trigger weapon type wheel for weapon usage selections', () => {
      const singleWeaponItem = weaponWheelConfig.items.find(item => item.id === 'single')!;
      
      const result = getNextConditionalWheel(singleWeaponItem, weaponWheelConfig.conditionalWheels);
      
      expect(result.shouldTrigger).toBe(true);
      expect(result.nextWheel).toBeDefined();
      expect(result.nextWheel!.id).toBe('weapon_type');
    });

    it('should not trigger weapon type wheel for barehanded selection', () => {
      const barehandedItem = weaponWheelConfig.items.find(item => item.id === 'barehanded')!;
      
      const result = getNextConditionalWheel(barehandedItem, weaponWheelConfig.conditionalWheels);
      
      expect(result.shouldTrigger).toBe(false);
    });

    it('should trigger subrace wheel for races with subraces', () => {
      const fishmanItem = raceWheelConfig.items.find(item => item.id === 'fishman')!;
      
      const result = getNextConditionalWheel(fishmanItem, raceWheelConfig.conditionalWheels);
      
      expect(result.shouldTrigger).toBe(true);
      expect(result.nextWheel).toBeDefined();
      expect(result.nextWheel!.id).toBe('fishman_subrace');
    });
  });

  describe('shouldSkipSubsequentWheels', () => {
    it('should skip for "no_fruit" selection', () => {
      const noFruitItem: WheelItem = {
        id: 'no_fruit',
        name: 'No Devil Fruit',
        rarity: RarityTier.COMMON,
        probability: 70,
        icon: '❌',
        color: '#808080'
      };

      expect(shouldSkipSubsequentWheels(noFruitItem)).toBe(true);
    });

    it('should skip for "barehanded" selection', () => {
      const barehandedItem: WheelItem = {
        id: 'barehanded',
        name: 'Barehanded',
        rarity: RarityTier.COMMON,
        probability: 40,
        icon: '✊',
        color: '#8B4513'
      };

      expect(shouldSkipSubsequentWheels(barehandedItem)).toBe(true);
    });

    it('should not skip for regular selections', () => {
      const regularItem: WheelItem = {
        id: 'has_fruit',
        name: 'Has Devil Fruit',
        rarity: RarityTier.RARE,
        probability: 30,
        icon: '🍎',
        color: '#FF6347'
      };

      expect(shouldSkipSubsequentWheels(regularItem)).toBe(false);
    });
  });

  describe('validateConditionalWheels', () => {
    it('should validate Devil Fruit wheel configuration', () => {
      const errors = validateConditionalWheels(devilFruitWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should validate weapon wheel configuration', () => {
      const errors = validateConditionalWheels(weaponWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should validate race wheel configuration', () => {
      const errors = validateConditionalWheels(raceWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should detect invalid trigger values', () => {
      const invalidWheelConfig: WheelConfig = {
        id: 'test',
        name: 'Test',
        category: WheelCategory.DEVIL_FRUIT,
        isRequired: true,
        items: [
          {
            id: 'valid_item',
            name: 'Valid Item',
            rarity: RarityTier.COMMON,
            probability: 100,
            icon: '🧪',
            color: '#000000'
          }
        ],
        conditionalWheels: [
          {
            triggerValue: 'invalid_trigger',
            wheelConfig: devilFruitTypeWheelConfig
          }
        ]
      };

      const errors = validateConditionalWheels(invalidWheelConfig);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain('invalid_trigger');
    });
  });

  describe('validateWheelConfig', () => {
    it('should validate correct wheel configurations', () => {
      const errors = validateWheelConfig(devilFruitWheelConfig);
      expect(errors).toHaveLength(0);
    });

    it('should detect probability sum errors', () => {
      const invalidWheelConfig: WheelConfig = {
        id: 'test',
        name: 'Test',
        category: WheelCategory.DEVIL_FRUIT,
        isRequired: true,
        items: [
          {
            id: 'item1',
            name: 'Item 1',
            rarity: RarityTier.COMMON,
            probability: 60,
            icon: '🧪',
            color: '#000000'
          },
          {
            id: 'item2',
            name: 'Item 2',
            rarity: RarityTier.COMMON,
            probability: 60, // Total = 120%
            icon: '🧪',
            color: '#000000'
          }
        ]
      };

      const errors = validateWheelConfig(invalidWheelConfig);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors[0]).toContain('120');
    });

    it('should detect duplicate item IDs', () => {
      const invalidWheelConfig: WheelConfig = {
        id: 'test',
        name: 'Test',
        category: WheelCategory.DEVIL_FRUIT,
        isRequired: true,
        items: [
          {
            id: 'duplicate',
            name: 'Item 1',
            rarity: RarityTier.COMMON,
            probability: 50,
            icon: '🧪',
            color: '#000000'
          },
          {
            id: 'duplicate',
            name: 'Item 2',
            rarity: RarityTier.COMMON,
            probability: 50,
            icon: '🧪',
            color: '#000000'
          }
        ]
      };

      const errors = validateWheelConfig(invalidWheelConfig);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.some(error => error.includes('Duplicate'))).toBe(true);
    });
  });

  describe('getWheelPaths', () => {
    it('should return all possible paths for Devil Fruit wheels', () => {
      const paths = getWheelPaths(devilFruitWheelConfig);
      
      // Should have paths for:
      // 1. No fruit (ends immediately)
      // 2. Has fruit -> Each fruit type -> Each specific fruit
      expect(paths.length).toBeGreaterThan(1);
      
      // Check that some paths include the type wheel
      const pathsWithType = paths.filter(path => 
        path.some(wheel => wheel.id === 'devil_fruit_type')
      );
      expect(pathsWithType.length).toBeGreaterThan(0);
    });

    it('should return all possible paths for weapon wheels', () => {
      const paths = getWheelPaths(weaponWheelConfig);
      
      // Should have paths for:
      // 1. Barehanded (ends immediately)
      // 2. Single/Dual/Master -> Weapon type -> Weapon grade
      expect(paths.length).toBeGreaterThan(1);
      
      // Check that some paths include the type wheel
      const pathsWithType = paths.filter(path => 
        path.some(wheel => wheel.id === 'weapon_type')
      );
      expect(pathsWithType.length).toBeGreaterThan(0);
    });

    it('should return paths for race wheels with subraces', () => {
      const paths = getWheelPaths(raceWheelConfig);
      
      // Should have paths for races with and without subraces
      expect(paths.length).toBeGreaterThan(1);
      
      // Check that some paths include subrace wheels
      const pathsWithSubrace = paths.filter(path => 
        path.some(wheel => wheel.category === WheelCategory.SUBRACE)
      );
      expect(pathsWithSubrace.length).toBeGreaterThan(0);
    });
  });
});