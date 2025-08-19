// Tests for bounty calculation system
import { calculateBounty, formatBounty } from '../bountyCalculation';
import { OnePieceCharacter } from '../../types/character';
import { RarityTier } from '../../types/core';

// Mock character data for testing
const createMockCharacter = (overrides: Partial<OnePieceCharacter> = {}): OnePieceCharacter => ({
  id: 'test-char',
  name: 'Test Character',
  race: {
    mainRace: { id: 'human', name: 'Human', rarity: RarityTier.COMMON, probability: 40, icon: '👤', color: '#8B4513', powerLevel: 1 }
  },
  birthplace: { id: 'east_blue', name: 'East Blue', rarity: RarityTier.COMMON, probability: 25, icon: '🌊', color: '#4169E1', powerLevel: 1 },
  willOfD: false,
  stats: {
    strength: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    speed: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    endurance: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    battleIQ: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    luck: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 }
  },
  devilFruit: { hasFruit: false },
  weapon: { hasWeapon: false },
  fightingStyle: { id: 'brawling', name: 'Brawling', rarity: RarityTier.COMMON, probability: 30.5, icon: '👊', color: '#8B4513', powerLevel: 1 },
  haki: {
    observation: { level: 0, mastery: 'None' },
    armament: { level: 0, mastery: 'None' },
    conquerors: null
  },
  bounty: 0,
  crewRole: { id: 'crew_member', name: 'Crew Member', rarity: RarityTier.COMMON, probability: 35, icon: '👤', color: '#8B4513', powerLevel: 1 },
  allegiance: { id: 'pirate', name: 'Pirate', rarity: RarityTier.COMMON, probability: 40, icon: '🏴‍☠️', color: '#8B0000', powerLevel: 2 },
  goal: { id: 'adventure', name: 'Adventure', rarity: RarityTier.COMMON, probability: 20, icon: '🗺️', color: '#8B4513', powerLevel: 1 },
  personality: { id: 'cheerful', name: 'Cheerful', rarity: RarityTier.COMMON, probability: 15, icon: '😄', color: '#FFD700', powerLevel: 1 },
  overallPower: 0,
  createdAt: new Date(),
  ...overrides
});

describe('bountyCalculation', () => {
  describe('calculateBounty', () => {
    test('calculates basic bounty for average character', () => {
      const character = createMockCharacter();
      const result = calculateBounty(character);
      
      expect(result.baseBounty).toBe(1000);
      expect(result.finalBounty).toBeGreaterThan(1000);
      expect(result.statMultiplier).toBeGreaterThan(1);
      expect(result.devilFruitBonus).toBe(1); // No Devil Fruit
      expect(result.hakiBonus).toBe(1); // No Haki
      expect(result.raceBonus).toBe(1); // Human
      expect(result.allegianceModifier).toBe(1); // Pirate
    });

    test('applies Devil Fruit bonuses correctly', () => {
      const logiaCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Logia',
          name: 'Mera Mera no Mi'
        }
      });
      
      const result = calculateBounty(logiaCharacter);
      expect(result.devilFruitBonus).toBe(30);
      
      const parameciaCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Paramecia',
          name: 'Gomu Gomu no Mi'
        }
      });
      
      const parameciaResult = calculateBounty(parameciaCharacter);
      expect(parameciaResult.devilFruitBonus).toBe(5);
    });

    test('applies Haki bonuses correctly', () => {
      const hakiCharacter = createMockCharacter({
        haki: {
          observation: { level: 3, mastery: 'Advanced' },
          armament: { level: 2, mastery: 'Intermediate' },
          conquerors: { level: 1, mastery: 'Basic' }
        }
      });
      
      const result = calculateBounty(hakiCharacter);
      expect(result.hakiBonus).toBeGreaterThan(1);
      // Should include Conqueror's Haki exponential bonus
      expect(result.hakiBonus).toBeGreaterThan(10);
    });

    test('applies race bonuses correctly', () => {
      const giantCharacter = createMockCharacter({
        race: {
          mainRace: { id: 'giant', name: 'Giant', rarity: RarityTier.RARE, probability: 8, icon: '🗿', color: '#A0522D', powerLevel: 5 }
        }
      });
      
      const result = calculateBounty(giantCharacter);
      expect(result.raceBonus).toBe(10);
      
      const lunarianCharacter = createMockCharacter({
        race: {
          mainRace: { id: 'lunarian', name: 'Lunarian', rarity: RarityTier.LEGENDARY, probability: 3, icon: '🔥', color: '#FF4500', powerLevel: 8 }
        }
      });
      
      const lunarianResult = calculateBounty(lunarianCharacter);
      expect(lunarianResult.raceBonus).toBe(20);
    });

    test('applies allegiance modifiers correctly', () => {
      const marineCharacter = createMockCharacter({
        allegiance: { id: 'marine', name: 'Marine', rarity: RarityTier.COMMON, probability: 25, icon: '⚓', color: '#000080', powerLevel: 3 }
      });
      
      const result = calculateBounty(marineCharacter);
      expect(result.allegianceModifier).toBe(-0.5);
      expect(result.finalBounty).toBe(0); // Marines don't have bounties
      
      const revolutionaryCharacter = createMockCharacter({
        allegiance: { id: 'revolutionary', name: 'Revolutionary Army', rarity: RarityTier.RARE, probability: 5, icon: '🔥', color: '#228B22', powerLevel: 4 }
      });
      
      const revolutionaryResult = calculateBounty(revolutionaryCharacter);
      expect(revolutionaryResult.allegianceModifier).toBe(1.5);
    });

    test('enforces minimum and maximum bounty limits', () => {
      // Test minimum bounty
      const weakCharacter = createMockCharacter({
        stats: {
          strength: { tier: 1, label: 'Weakling', rarity: RarityTier.COMMON, powerValue: 1 },
          speed: { tier: 1, label: 'Snail', rarity: RarityTier.COMMON, powerValue: 1 },
          endurance: { tier: 1, label: 'Fragile', rarity: RarityTier.COMMON, powerValue: 1 },
          intelligence: { tier: 1, label: 'Idiot', rarity: RarityTier.COMMON, powerValue: 1 },
          battleIQ: { tier: 1, label: 'Clueless', rarity: RarityTier.COMMON, powerValue: 1 },
          luck: { tier: 1, label: 'Cursed', rarity: RarityTier.COMMON, powerValue: 1 }
        }
      });
      
      const weakResult = calculateBounty(weakCharacter);
      expect(weakResult.finalBounty).toBeGreaterThanOrEqual(1000);
      
      // Test maximum bounty (should be capped at 10 billion)
      const godCharacter = createMockCharacter({
        stats: {
          strength: { tier: 7, label: 'One-Shot God', rarity: RarityTier.MYTHIC, powerValue: 30 },
          speed: { tier: 7, label: 'Omnipresent', rarity: RarityTier.MYTHIC, powerValue: 30 },
          endurance: { tier: 7, label: 'Immortal', rarity: RarityTier.MYTHIC, powerValue: 30 },
          intelligence: { tier: 7, label: 'All-Knowing', rarity: RarityTier.MYTHIC, powerValue: 30 },
          battleIQ: { tier: 7, label: 'Omniscient', rarity: RarityTier.MYTHIC, powerValue: 30 },
          luck: { tier: 7, label: 'Fate-Controller', rarity: RarityTier.MYTHIC, powerValue: 30 }
        },
        devilFruit: { hasFruit: true, type: 'Logia' },
        haki: {
          observation: { level: 5, mastery: 'Master' },
          armament: { level: 5, mastery: 'Master' },
          conquerors: { level: 5, mastery: 'Master' }
        },
        race: {
          mainRace: { id: 'buccaneer', name: 'Buccaneer', rarity: RarityTier.MYTHIC, probability: 0.5, icon: '⚓', color: '#FFD700', powerLevel: 10 }
        }
      });
      
      const godResult = calculateBounty(godCharacter);
      expect(godResult.finalBounty).toBeLessThanOrEqual(10000000000);
    });

    test('calculates stat multiplier based on average tier', () => {
      const mixedStatsCharacter = createMockCharacter({
        stats: {
          strength: { tier: 1, label: 'Weakling', rarity: RarityTier.COMMON, powerValue: 1 },
          speed: { tier: 7, label: 'Omnipresent', rarity: RarityTier.MYTHIC, powerValue: 30 },
          endurance: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          battleIQ: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          luck: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 }
        }
      });
      
      const result = calculateBounty(mixedStatsCharacter);
      // Average tier should be (1+7+3+3+3+3)/6 = 3.33
      const expectedMultiplier = Math.pow(10, (20/6) - 1);
      expect(result.statMultiplier).toBeCloseTo(expectedMultiplier, 2);
    });
  });

  describe('formatBounty', () => {
    test('formats bounties correctly', () => {
      expect(formatBounty(0)).toBe('No Bounty');
      expect(formatBounty(1000)).toBe('1.0K Berry');
      expect(formatBounty(1500000)).toBe('1.5M Berry');
      expect(formatBounty(2500000000)).toBe('2.5B Berry');
      expect(formatBounty(500)).toBe('500 Berry');
    });

    test('handles edge cases', () => {
      expect(formatBounty(999)).toBe('999 Berry');
      expect(formatBounty(1000000)).toBe('1.0M Berry');
      expect(formatBounty(1000000000)).toBe('1.0B Berry');
    });
  });
});