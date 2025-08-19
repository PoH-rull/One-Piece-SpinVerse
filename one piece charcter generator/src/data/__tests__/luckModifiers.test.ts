// Tests for luck modifier system

import { 
  LUCK_MODIFIERS, 
  getLuckModifierById, 
  getDefaultLuckModifier, 
  calculateProbabilityAdjustment 
} from '../luckModifiers';
import { LuckModifier } from '../../types/core';

describe('Luck Modifiers', () => {
  describe('LUCK_MODIFIERS', () => {
    it('should have exactly 4 predefined luck modifiers', () => {
      expect(LUCK_MODIFIERS).toHaveLength(4);
    });

    it('should include Normal, Blessed, Lucky, and Divine modifiers', () => {
      const modifierNames = LUCK_MODIFIERS.map(m => m.name);
      expect(modifierNames).toContain('Normal Luck');
      expect(modifierNames).toContain('Blessed');
      expect(modifierNames).toContain('Lucky');
      expect(modifierNames).toContain('Divine Favor');
    });

    it('should have correct multiplier values', () => {
      const normalLuck = LUCK_MODIFIERS.find(m => m.id === 'normal');
      const blessed = LUCK_MODIFIERS.find(m => m.id === 'blessed');
      const lucky = LUCK_MODIFIERS.find(m => m.id === 'lucky');
      const divine = LUCK_MODIFIERS.find(m => m.id === 'divine');

      expect(normalLuck?.multiplier).toBe(1.0);
      expect(blessed?.multiplier).toBe(1.5);
      expect(lucky?.multiplier).toBe(2.0);
      expect(divine?.multiplier).toBe(3.0);
    });

    it('should have unique IDs for all modifiers', () => {
      const ids = LUCK_MODIFIERS.map(m => m.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(LUCK_MODIFIERS.length);
    });

    it('should have descriptions for all modifiers', () => {
      LUCK_MODIFIERS.forEach(modifier => {
        expect(modifier.description).toBeDefined();
        expect(modifier.description.length).toBeGreaterThan(0);
      });
    });
  });

  describe('getLuckModifierById', () => {
    it('should return the correct modifier for valid IDs', () => {
      const normal = getLuckModifierById('normal');
      const blessed = getLuckModifierById('blessed');
      const lucky = getLuckModifierById('lucky');
      const divine = getLuckModifierById('divine');

      expect(normal?.name).toBe('Normal Luck');
      expect(blessed?.name).toBe('Blessed');
      expect(lucky?.name).toBe('Lucky');
      expect(divine?.name).toBe('Divine Favor');
    });

    it('should return undefined for invalid IDs', () => {
      const invalid = getLuckModifierById('invalid');
      expect(invalid).toBeUndefined();
    });

    it('should return undefined for empty string', () => {
      const empty = getLuckModifierById('');
      expect(empty).toBeUndefined();
    });
  });

  describe('getDefaultLuckModifier', () => {
    it('should return the Normal Luck modifier', () => {
      const defaultModifier = getDefaultLuckModifier();
      expect(defaultModifier.id).toBe('normal');
      expect(defaultModifier.name).toBe('Normal Luck');
      expect(defaultModifier.multiplier).toBe(1.0);
    });

    it('should always return the same object reference', () => {
      const default1 = getDefaultLuckModifier();
      const default2 = getDefaultLuckModifier();
      expect(default1).toBe(default2);
    });
  });

  describe('calculateProbabilityAdjustment', () => {
    it('should return no change for normal luck (1.0 multiplier)', () => {
      const adjustment = calculateProbabilityAdjustment(2.0, 1.0);
      
      expect(adjustment.originalProbability).toBe(2.0);
      expect(adjustment.adjustedProbability).toBe(2.0);
      expect(adjustment.percentageIncrease).toBe(0);
    });

    it('should show increased probability for luck multipliers > 1.0', () => {
      const adjustment = calculateProbabilityAdjustment(2.0, 2.0);
      
      expect(adjustment.originalProbability).toBe(2.0);
      expect(adjustment.adjustedProbability).toBeGreaterThan(2.0);
      expect(adjustment.percentageIncrease).toBeGreaterThan(0);
    });

    it('should show higher increases for higher luck multipliers', () => {
      const adjustment1_5 = calculateProbabilityAdjustment(2.0, 1.5);
      const adjustment2_0 = calculateProbabilityAdjustment(2.0, 2.0);
      const adjustment3_0 = calculateProbabilityAdjustment(2.0, 3.0);
      
      expect(adjustment2_0.percentageIncrease).toBeGreaterThan(adjustment1_5.percentageIncrease);
      expect(adjustment3_0.percentageIncrease).toBeGreaterThan(adjustment2_0.percentageIncrease);
    });

    it('should handle edge cases gracefully', () => {
      // Zero base probability
      const zeroAdjustment = calculateProbabilityAdjustment(0, 2.0);
      expect(zeroAdjustment.originalProbability).toBe(0);
      expect(zeroAdjustment.adjustedProbability).toBeGreaterThanOrEqual(0);

      // Very high base probability
      const highAdjustment = calculateProbabilityAdjustment(50, 2.0);
      expect(highAdjustment.originalProbability).toBe(50);
      expect(highAdjustment.adjustedProbability).toBeGreaterThan(50);
    });

    it('should return valid percentage values', () => {
      const adjustment = calculateProbabilityAdjustment(2.0, 2.0);
      
      expect(adjustment.originalProbability).toBeGreaterThanOrEqual(0);
      expect(adjustment.originalProbability).toBeLessThanOrEqual(100);
      expect(adjustment.adjustedProbability).toBeGreaterThanOrEqual(0);
      expect(adjustment.adjustedProbability).toBeLessThanOrEqual(100);
      expect(adjustment.percentageIncrease).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Luck Modifier Integration', () => {
    it('should maintain consistent multiplier progression', () => {
      const modifiers = LUCK_MODIFIERS.sort((a, b) => a.multiplier - b.multiplier);
      
      for (let i = 1; i < modifiers.length; i++) {
        expect(modifiers[i].multiplier).toBeGreaterThan(modifiers[i - 1].multiplier);
      }
    });

    it('should have reasonable multiplier ranges', () => {
      LUCK_MODIFIERS.forEach(modifier => {
        expect(modifier.multiplier).toBeGreaterThanOrEqual(1.0);
        expect(modifier.multiplier).toBeLessThanOrEqual(5.0); // Reasonable upper bound
      });
    });

    it('should provide meaningful descriptions that match multipliers', () => {
      const normal = getLuckModifierById('normal');
      const divine = getLuckModifierById('divine');
      
      expect(normal?.description.toLowerCase()).toContain('standard');
      expect(divine?.description.toLowerCase()).toContain('dramatic');
    });
  });
});