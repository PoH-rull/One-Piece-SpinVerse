// Tests for Haki generation system
import { generateHakiLevel, generateHakiAbilities, getHakiPowerBonus } from '../hakiGeneration';
import { WheelItem } from '../../types/core';
import { RarityTier } from '../../types/core';

const createMockWheelItem = (tier: number, name: string): WheelItem => ({
  id: `test_${tier}`,
  name,
  rarity: RarityTier.COMMON,
  probability: 10,
  icon: '⚡',
  color: '#FFD700',
  tier,
  powerLevel: tier
});

describe('hakiGeneration', () => {
  describe('generateHakiLevel', () => {
    test('generates correct Haki level for each tier', () => {
      const testCases = [
        { tier: 0, expectedMastery: 'None' },
        { tier: 1, expectedMastery: 'Basic' },
        { tier: 2, expectedMastery: 'Intermediate' },
        { tier: 3, expectedMastery: 'Advanced' },
        { tier: 4, expectedMastery: 'Expert' },
        { tier: 5, expectedMastery: 'Master' }
      ];

      testCases.forEach(({ tier, expectedMastery }) => {
        const wheelItem = createMockWheelItem(tier, `Level ${tier}`);
        const result = generateHakiLevel(wheelItem);
        
        expect(result.level).toBe(tier);
        expect(result.mastery).toBe(expectedMastery);
      });
    });

    test('handles wheel item without tier', () => {
      const wheelItem: WheelItem = {
        id: 'no_tier',
        name: 'No Tier',
        rarity: RarityTier.COMMON,
        probability: 10,
        icon: '❌',
        color: '#808080'
      };
      
      const result = generateHakiLevel(wheelItem);
      expect(result.level).toBe(0);
      expect(result.mastery).toBe('None');
    });

    test('handles invalid tier values', () => {
      const wheelItem = createMockWheelItem(10, 'Invalid Tier');
      const result = generateHakiLevel(wheelItem);
      
      expect(result.level).toBe(10);
      expect(result.mastery).toBe('None'); // Falls back to 'None' for invalid indices
    });
  });

  describe('generateHakiAbilities', () => {
    test('generates complete Haki abilities', () => {
      const observationItem = createMockWheelItem(2, 'Intermediate Observation');
      const armamentItem = createMockWheelItem(3, 'Advanced Armament');
      const conquerorsItem = createMockWheelItem(1, 'Basic Conquerors');
      
      const result = generateHakiAbilities(observationItem, armamentItem, conquerorsItem);
      
      expect(result.observation.level).toBe(2);
      expect(result.observation.mastery).toBe('Intermediate');
      
      expect(result.armament.level).toBe(3);
      expect(result.armament.mastery).toBe('Advanced');
      
      expect(result.conquerors).not.toBeNull();
      expect(result.conquerors!.level).toBe(1);
      expect(result.conquerors!.mastery).toBe('Basic');
    });

    test('handles no Conqueror\'s Haki', () => {
      const observationItem = createMockWheelItem(1, 'Basic Observation');
      const armamentItem = createMockWheelItem(1, 'Basic Armament');
      const conquerorsItem = createMockWheelItem(0, 'None');
      
      const result = generateHakiAbilities(observationItem, armamentItem, conquerorsItem);
      
      expect(result.observation.level).toBe(1);
      expect(result.armament.level).toBe(1);
      expect(result.conquerors).toBeNull();
    });

    test('generates abilities with all Haki types at maximum level', () => {
      const observationItem = createMockWheelItem(5, 'Master Observation');
      const armamentItem = createMockWheelItem(5, 'Master Armament');
      const conquerorsItem = createMockWheelItem(5, 'Master Conquerors');
      
      const result = generateHakiAbilities(observationItem, armamentItem, conquerorsItem);
      
      expect(result.observation.level).toBe(5);
      expect(result.observation.mastery).toBe('Master');
      
      expect(result.armament.level).toBe(5);
      expect(result.armament.mastery).toBe('Master');
      
      expect(result.conquerors).not.toBeNull();
      expect(result.conquerors!.level).toBe(5);
      expect(result.conquerors!.mastery).toBe('Master');
    });
  });

  describe('getHakiPowerBonus', () => {
    test('calculates power bonus for no Haki', () => {
      const hakiAbilities = {
        observation: { level: 0, mastery: 'None' },
        armament: { level: 0, mastery: 'None' },
        conquerors: null
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      expect(bonus).toBe(0);
    });

    test('calculates power bonus for basic Haki', () => {
      const hakiAbilities = {
        observation: { level: 1, mastery: 'Basic' },
        armament: { level: 1, mastery: 'Basic' },
        conquerors: null
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      // (1 * 2) + (1 * 3) = 5
      expect(bonus).toBe(5);
    });

    test('calculates power bonus with Conqueror\'s Haki', () => {
      const hakiAbilities = {
        observation: { level: 2, mastery: 'Intermediate' },
        armament: { level: 2, mastery: 'Intermediate' },
        conquerors: { level: 1, mastery: 'Basic' }
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      // (2 * 2) + (2 * 3) + (2^1 * 5) = 4 + 6 + 10 = 20
      expect(bonus).toBe(20);
    });

    test('calculates power bonus for maximum Haki levels', () => {
      const hakiAbilities = {
        observation: { level: 5, mastery: 'Master' },
        armament: { level: 5, mastery: 'Master' },
        conquerors: { level: 5, mastery: 'Master' }
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      // (5 * 2) + (5 * 3) + (2^5 * 5) = 10 + 15 + 160 = 185
      expect(bonus).toBe(185);
    });

    test('calculates power bonus with mixed Haki levels', () => {
      const hakiAbilities = {
        observation: { level: 3, mastery: 'Advanced' },
        armament: { level: 1, mastery: 'Basic' },
        conquerors: { level: 2, mastery: 'Intermediate' }
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      // (3 * 2) + (1 * 3) + (2^2 * 5) = 6 + 3 + 20 = 29
      expect(bonus).toBe(29);
    });

    test('handles edge case with high Conqueror\'s Haki level', () => {
      const hakiAbilities = {
        observation: { level: 0, mastery: 'None' },
        armament: { level: 0, mastery: 'None' },
        conquerors: { level: 4, mastery: 'Expert' }
      };
      
      const bonus = getHakiPowerBonus(hakiAbilities);
      // 0 + 0 + (2^4 * 5) = 80
      expect(bonus).toBe(80);
    });
  });
});