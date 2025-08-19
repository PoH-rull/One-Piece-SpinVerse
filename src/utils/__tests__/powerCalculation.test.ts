// Tests for One Piece power calculation system
import { calculateOverallPower, comparePowerLevels, getPowerLevelCategory } from '../powerCalculation';
import { OnePieceCharacter } from '../../types/character';
import { RarityTier } from '../../types/core';

// Mock character factory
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

describe('powerCalculation', () => {
  describe('calculateOverallPower', () => {
    test('calculates basic power for average character', () => {
      const character = createMockCharacter();
      const result = calculateOverallPower(character);
      
      // Base stats with exponential scaling: Math.pow(3, 1.5) * 6 = ~31
      expect(result.statsPower).toBe(31);
      expect(result.breakdown.baseStats).toBe(31);
      
      // No Devil Fruit
      expect(result.breakdown.devilFruit).toBe(0);
      
      // No Haki
      expect(result.breakdown.haki).toBe(0);
      
      // Human race with multiplier
      expect(result.breakdown.race).toBe(1);
      
      // No weapon
      expect(result.breakdown.weapon).toBe(0);
      
      // Brawling fighting style
      expect(result.breakdown.fightingStyle).toBe(1);
      
      // No Will of D
      expect(result.breakdown.willOfD).toBe(0);
      
      expect(result.totalPower).toBeGreaterThan(31);
    });

    test('calculates Devil Fruit power bonuses correctly', () => {
      const logiaCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Logia',
          name: 'Mera Mera no Mi'
        }
      });
      
      const result = calculateOverallPower(logiaCharacter);
      // Base DF power (31 * 0.3 = 9.3, max(15, 9.3) = 15) * 5.5 = 82.5 -> 82
      expect(result.breakdown.devilFruit).toBe(82);
      
      const mythicalZoanCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Mythical Zoan',
          name: 'Hito Hito no Mi Model: Nika'
        }
      });
      
      const mythicalResult = calculateOverallPower(mythicalZoanCharacter);
      // Base DF power (15) * 6.0 = 90
      expect(mythicalResult.breakdown.devilFruit).toBe(90);
      
      const parameciaCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Paramecia',
          name: 'Gomu Gomu no Mi'
        }
      });
      
      const parameciaResult = calculateOverallPower(parameciaCharacter);
      // Base DF power (15) * 2.5 = 37.5 -> 37
      expect(parameciaResult.breakdown.devilFruit).toBe(37);
    });

    test('calculates Haki power bonuses correctly', () => {
      const hakiCharacter = createMockCharacter({
        haki: {
          observation: { level: 3, mastery: 'Advanced' },
          armament: { level: 2, mastery: 'Intermediate' },
          conquerors: { level: 1, mastery: 'Basic' }
        }
      });
      
      const result = calculateOverallPower(hakiCharacter);
      // Observation: 3 * max(3, 31*0.05) = 3 * 3 = 9
      // Armament: 2 * max(5, 31*0.08) = 2 * 5 = 10
      // Conqueror's: max(20, 31*0.2) * 3^1 = 20 * 3 = 60
      // Total: 9 + 10 + 60 = 79
      expect(result.breakdown.haki).toBe(79);
    });

    test('calculates race power bonuses correctly', () => {
      const giantCharacter = createMockCharacter({
        race: {
          mainRace: { id: 'giant', name: 'Giant', rarity: RarityTier.RARE, probability: 8, icon: '🗿', color: '#A0522D', powerLevel: 5 }
        }
      });
      
      const result = calculateOverallPower(giantCharacter);
      // Giant: 5 * 2.0 (giant multiplier) = 10
      expect(result.breakdown.race).toBe(10);
      
      const fishmanWithSubrace = createMockCharacter({
        race: {
          mainRace: { id: 'fishman', name: 'Fishman', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🐟', color: '#4682B4', powerLevel: 3 },
          subrace: { id: 'shark', name: 'Shark', rarity: RarityTier.COMMON, probability: 25, icon: '🦈', color: '#708090', powerLevel: 4 }
        }
      });
      
      const fishmanResult = calculateOverallPower(fishmanWithSubrace);
      // Fishman: (3 + 4) * 1.5 (fishman multiplier) = 10.5 -> 10
      expect(fishmanResult.breakdown.race).toBe(10);
    });

    test('calculates weapon power bonuses correctly', () => {
      const swordCharacter = createMockCharacter({
        weapon: {
          hasWeapon: true,
          usage: 'Single',
          type: { id: 'katana', name: 'Katana', rarity: RarityTier.UNCOMMON, probability: 20, icon: '🗡️', color: '#2F4F4F', powerLevel: 4 },
          grade: 'Supreme'
        }
      });
      
      const result = calculateOverallPower(swordCharacter);
      // 4 * 6.0 (Supreme grade multiplier) = 24
      expect(result.breakdown.weapon).toBe(24);
      
      const blackBladeCharacter = createMockCharacter({
        weapon: {
          hasWeapon: true,
          usage: 'Master',
          type: { id: 'sword', name: 'Sword', rarity: RarityTier.COMMON, probability: 30, icon: '⚔️', color: '#C0C0C0', powerLevel: 3 },
          grade: 'Black Blade'
        }
      });
      
      const blackBladeResult = calculateOverallPower(blackBladeCharacter);
      // 3 * 10.0 (Black Blade) * 2.0 (Master usage) = 60
      expect(blackBladeResult.breakdown.weapon).toBe(60);
    });

    test('calculates Will of D power bonus correctly', () => {
      const willOfDCharacter = createMockCharacter({
        willOfD: true
      });
      
      const result = calculateOverallPower(willOfDCharacter);
      // max(25, 31 * 0.15) = max(25, 4.65) = 25
      expect(result.breakdown.willOfD).toBe(25);
      
      const unknownWillCharacter = createMockCharacter({
        willOfD: null
      });
      
      const unknownResult = calculateOverallPower(unknownWillCharacter);
      // max(5, 31 * 0.03) = max(5, 0.93) = 5
      expect(unknownResult.breakdown.willOfD).toBe(5);
      
      const noWillCharacter = createMockCharacter({
        willOfD: false
      });
      
      const noWillResult = calculateOverallPower(noWillCharacter);
      expect(noWillResult.breakdown.willOfD).toBe(0);
    });

    test('calculates rarity bonus correctly', () => {
      const rareCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Logia'
        },
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: { level: 2, mastery: 'Intermediate' }
        },
        willOfD: true,
        race: {
          mainRace: { id: 'lunarian', name: 'Lunarian', rarity: RarityTier.LEGENDARY, probability: 3, icon: '🔥', color: '#FF4500', powerLevel: 8 }
        }
      });
      
      const result = calculateOverallPower(rareCharacter);
      // Logia (20) + Conqueror's (2*15=30) + Will of D (30) + Lunarian (35) = 115
      expect(result.rarityBonus).toBe(115);
    });

    test('handles character with no special abilities', () => {
      const basicCharacter = createMockCharacter({
        stats: {
          strength: { tier: 1, label: 'Weakling', rarity: RarityTier.COMMON, powerValue: 1 },
          speed: { tier: 1, label: 'Snail', rarity: RarityTier.COMMON, powerValue: 1 },
          endurance: { tier: 1, label: 'Fragile', rarity: RarityTier.COMMON, powerValue: 1 },
          intelligence: { tier: 1, label: 'Idiot', rarity: RarityTier.COMMON, powerValue: 1 },
          battleIQ: { tier: 1, label: 'Clueless', rarity: RarityTier.COMMON, powerValue: 1 },
          luck: { tier: 1, label: 'Cursed', rarity: RarityTier.COMMON, powerValue: 1 }
        }
      });
      
      const result = calculateOverallPower(basicCharacter);
      expect(result.statsPower).toBe(6);
      expect(result.abilitiesPower).toBe(2); // race (1) + fighting style (1)
      expect(result.rarityBonus).toBe(0);
      expect(result.totalPower).toBe(8);
    });
  });

  describe('comparePowerLevels', () => {
    test('compares two characters correctly', () => {
      const weakCharacter = createMockCharacter({
        name: 'Weak Character',
        stats: {
          strength: { tier: 1, label: 'Weakling', rarity: RarityTier.COMMON, powerValue: 1 },
          speed: { tier: 1, label: 'Snail', rarity: RarityTier.COMMON, powerValue: 1 },
          endurance: { tier: 1, label: 'Fragile', rarity: RarityTier.COMMON, powerValue: 1 },
          intelligence: { tier: 1, label: 'Idiot', rarity: RarityTier.COMMON, powerValue: 1 },
          battleIQ: { tier: 1, label: 'Clueless', rarity: RarityTier.COMMON, powerValue: 1 },
          luck: { tier: 1, label: 'Cursed', rarity: RarityTier.COMMON, powerValue: 1 }
        }
      });
      
      const strongCharacter = createMockCharacter({
        name: 'Strong Character',
        stats: {
          strength: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          speed: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          endurance: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          intelligence: { tier: 6, label: 'Omniscient', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          battleIQ: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          luck: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 }
        },
        devilFruit: {
          hasFruit: true,
          type: 'Logia'
        }
      });
      
      const comparison = comparePowerLevels(weakCharacter, strongCharacter);
      
      expect(comparison.stronger.name).toBe('Strong Character');
      expect(comparison.weaker.name).toBe('Weak Character');
      expect(comparison.powerDifference).toBeGreaterThan(0);
      expect(comparison.winProbability).toBeGreaterThan(0.5);
      expect(comparison.winProbability).toBeLessThanOrEqual(0.98); // Updated max probability
      expect(comparison.battleFactors).toBeDefined();
      expect(comparison.powerBreakdown).toBeDefined();
    });

    test('handles equal power characters', () => {
      const character1 = createMockCharacter({ name: 'Character 1' });
      const character2 = createMockCharacter({ name: 'Character 2' });
      
      const comparison = comparePowerLevels(character1, character2);
      
      expect(comparison.powerDifference).toBe(0);
      expect(comparison.winProbability).toBe(0.55); // Minimum win probability
    });

    test('calculates win probability correctly', () => {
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
      
      const godCharacter = createMockCharacter({
        stats: {
          strength: { tier: 7, label: 'One-Shot God', rarity: RarityTier.MYTHIC, powerValue: 30 },
          speed: { tier: 7, label: 'Omnipresent', rarity: RarityTier.MYTHIC, powerValue: 30 },
          endurance: { tier: 7, label: 'Immortal', rarity: RarityTier.MYTHIC, powerValue: 30 },
          intelligence: { tier: 7, label: 'All-Knowing', rarity: RarityTier.MYTHIC, powerValue: 30 },
          battleIQ: { tier: 7, label: 'Omniscient', rarity: RarityTier.MYTHIC, powerValue: 30 },
          luck: { tier: 7, label: 'Fate-Controller', rarity: RarityTier.MYTHIC, powerValue: 30 }
        }
      });
      
      const comparison = comparePowerLevels(weakCharacter, godCharacter);
      
      // Should be close to maximum win probability (95%)
      expect(comparison.winProbability).toBeCloseTo(0.95, 1);
    });

    test('enforces win probability bounds', () => {
      const character1 = createMockCharacter();
      const character2 = createMockCharacter();
      
      const comparison = comparePowerLevels(character1, character2);
      
      expect(comparison.winProbability).toBeGreaterThanOrEqual(0.55);
      expect(comparison.winProbability).toBeLessThanOrEqual(0.98);
    });

    test('calculates battle factors correctly', () => {
      const logiaUser = createMockCharacter({
        name: 'Logia User',
        devilFruit: {
          hasFruit: true,
          type: 'Logia'
        },
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: { level: 3, mastery: 'Advanced' }
        },
        willOfD: true
      });

      const normalFighter = createMockCharacter({
        name: 'Normal Fighter'
      });

      const comparison = comparePowerLevels(logiaUser, normalFighter);

      expect(comparison.battleFactors.keyAdvantages).toContain('Devil Fruit Power (Logia)');
      expect(comparison.battleFactors.keyAdvantages).toContain("Conqueror's Haki");
      expect(comparison.battleFactors.keyAdvantages).toContain('Will of D.');
      expect(comparison.battleFactors.powerGap).toBeDefined();
      expect(comparison.battleFactors.battleOutcome).toBeDefined();
    });

    test('handles Conqueror\'s Haki advantage in battles', () => {
      const conquerorsUser = createMockCharacter({
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: { level: 4, mastery: 'Expert' }
        }
      });

      const normalUser = createMockCharacter();

      const comparison = comparePowerLevels(conquerorsUser, normalUser);

      // Conqueror's Haki should provide significant advantage
      expect(comparison.winProbability).toBeGreaterThan(0.7);
    });

    test('calculates bounty power bonus correctly', () => {
      const yonkoCharacter = createMockCharacter({
        bounty: 5000000000 // 5 billion Berry
      });

      const rookieCharacter = createMockCharacter({
        bounty: 50000000 // 50 million Berry
      });

      const yonkoPower = calculateOverallPower(yonkoCharacter);
      const rookiePower = calculateOverallPower(rookieCharacter);

      // Yonko should have higher bounty bonus
      expect(yonkoPower.totalPower).toBeGreaterThan(rookiePower.totalPower);
    });
  });

  describe('getPowerLevelCategory', () => {
    test('categorizes power levels correctly', () => {
      const weakCategory = getPowerLevelCategory(25);
      expect(weakCategory.category).toBe('Civilian/Weak');

      const rookieCategory = getPowerLevelCategory(75);
      expect(rookieCategory.category).toBe('Rookie Pirate');

      const veteranCategory = getPowerLevelCategory(125);
      expect(veteranCategory.category).toBe('Veteran Pirate');

      const admiralCategory = getPowerLevelCategory(550);
      expect(admiralCategory.category).toBe('Admiral Level');

      const yonkoCategory = getPowerLevelCategory(750);
      expect(yonkoCategory.category).toBe('Yonko Level');

      const godCategory = getPowerLevelCategory(1200);
      expect(godCategory.category).toBe('Godlike');
    });

    test('provides examples for each category', () => {
      const category = getPowerLevelCategory(750);
      expect(category.examples).toContain('Whitebeard');
      expect(category.examples).toContain('Kaido');
      expect(category.description).toBeDefined();
    });
  });

  describe('One Piece Power Scaling Edge Cases', () => {
    test('handles awakened Devil Fruit bonus', () => {
      const awakenedUser = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Paramecia',
          awakened: true
        }
      });

      const normalUser = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Paramecia',
          awakened: false
        }
      });

      const awakenedPower = calculateOverallPower(awakenedUser);
      const normalPower = calculateOverallPower(normalUser);

      expect(awakenedPower.breakdown.devilFruit).toBeGreaterThan(normalPower.breakdown.devilFruit);
      expect(awakenedPower.rarityBonus).toBeGreaterThan(normalPower.rarityBonus);
    });

    test('handles extreme stat differences', () => {
      const godTierCharacter = createMockCharacter({
        stats: {
          strength: { tier: 7, label: 'One-Shot God', rarity: RarityTier.MYTHIC, powerValue: 30 },
          speed: { tier: 7, label: 'Omnipresent', rarity: RarityTier.MYTHIC, powerValue: 30 },
          endurance: { tier: 7, label: 'Immortal', rarity: RarityTier.MYTHIC, powerValue: 30 },
          intelligence: { tier: 7, label: 'All-Knowing', rarity: RarityTier.MYTHIC, powerValue: 30 },
          battleIQ: { tier: 7, label: 'Omniscient', rarity: RarityTier.MYTHIC, powerValue: 30 },
          luck: { tier: 7, label: 'Fate-Controller', rarity: RarityTier.MYTHIC, powerValue: 30 }
        }
      });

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

      const comparison = comparePowerLevels(godTierCharacter, weakCharacter);

      expect(comparison.battleFactors.powerGap).toBe('Overwhelming Dominance');
      expect(comparison.battleFactors.battleOutcome).toContain('annihilation');
      expect(comparison.winProbability).toBeGreaterThan(0.9);
    });

    test('handles Logia vs non-Haki user advantage', () => {
      const logiaUser = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Logia'
        }
      });

      const nonHakiUser = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Paramecia'
        },
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: null
        }
      });

      const comparison = comparePowerLevels(logiaUser, nonHakiUser);

      // Logia should have significant advantage against non-Haki user
      expect(comparison.winProbability).toBeGreaterThan(0.7);
      expect(comparison.battleFactors.keyAdvantages).toContain('Logia Intangibility');
    });

    test('handles rare race bonuses correctly', () => {
      const lunarianCharacter = createMockCharacter({
        race: {
          mainRace: { id: 'lunarian', name: 'Lunarian', rarity: RarityTier.LEGENDARY, probability: 3, icon: '🔥', color: '#FF4500', powerLevel: 8 }
        }
      });

      const humanCharacter = createMockCharacter();

      const lunarianPower = calculateOverallPower(lunarianCharacter);
      const humanPower = calculateOverallPower(humanCharacter);

      expect(lunarianPower.breakdown.race).toBeGreaterThan(humanPower.breakdown.race);
      expect(lunarianPower.rarityBonus).toBeGreaterThan(humanPower.rarityBonus);
    });

    test('handles weapon grade scaling correctly', () => {
      const blackBladeUser = createMockCharacter({
        weapon: {
          hasWeapon: true,
          usage: 'Master',
          type: { id: 'sword', name: 'Sword', rarity: RarityTier.COMMON, probability: 30, icon: '⚔️', color: '#C0C0C0', powerLevel: 5 },
          grade: 'Black Blade'
        }
      });

      const normalSwordUser = createMockCharacter({
        weapon: {
          hasWeapon: true,
          usage: 'Single',
          type: { id: 'sword', name: 'Sword', rarity: RarityTier.COMMON, probability: 30, icon: '⚔️', color: '#C0C0C0', powerLevel: 5 },
          grade: 'Normal'
        }
      });

      const blackBladePower = calculateOverallPower(blackBladeUser);
      const normalPower = calculateOverallPower(normalSwordUser);

      // Black Blade should be significantly more powerful
      expect(blackBladePower.breakdown.weapon).toBeGreaterThan(normalPower.breakdown.weapon * 5);
    });
  });
});