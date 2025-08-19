// Tests for pirate name generation system
import { generatePirateName, validateCustomName } from '../nameGeneration';
import { OnePieceCharacter } from '../../types/character';
import { RarityTier } from '../../types/core';

// Mock character for testing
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

describe('nameGeneration', () => {
  describe('generatePirateName', () => {
    test('generates a name without character context', () => {
      const result = generatePirateName();
      
      expect(result.fullName).toBeTruthy();
      expect(result.firstName).toBeTruthy();
      expect(result.lastName).toBeTruthy();
      expect(typeof result.fullName).toBe('string');
      expect(typeof result.firstName).toBe('string');
      expect(typeof result.lastName).toBe('string');
    });

    test('generates consistent name structure', () => {
      const result = generatePirateName();
      
      // Should contain first and last name
      expect(result.fullName).toContain(result.firstName);
      expect(result.fullName).toContain(result.lastName);
    });

    test('generates epithet based on character traits', () => {
      const logiaCharacter = createMockCharacter({
        devilFruit: {
          hasFruit: true,
          type: 'Logia',
          name: 'Mera Mera no Mi'
        }
      });
      
      const result = generatePirateName(logiaCharacter);
      
      // Should have an epithet for Logia users
      expect(result.epithet).toBeTruthy();
      if (result.epithet) {
        expect(result.fullName).toContain(`"${result.epithet}"`);
      }
    });

    test('generates title based on crew role', () => {
      const captainCharacter = createMockCharacter({
        crewRole: { id: 'captain', name: 'Captain', rarity: RarityTier.LEGENDARY, probability: 2, icon: '👑', color: '#FFD700', powerLevel: 8 }
      });
      
      const result = generatePirateName(captainCharacter);
      
      expect(result.title).toBe('Captain');
      expect(result.fullName).toContain('Captain');
    });

    test('generates title based on allegiance', () => {
      const marineCharacter = createMockCharacter({
        allegiance: { id: 'marine', name: 'Marine', rarity: RarityTier.COMMON, probability: 25, icon: '⚓', color: '#000080', powerLevel: 3 }
      });
      
      const result = generatePirateName(marineCharacter);
      
      expect(result.title).toBe('Admiral');
      expect(result.fullName).toContain('Admiral');
    });

    test('generates epithet for swordsman', () => {
      const swordsmanCharacter = createMockCharacter({
        fightingStyle: { id: 'swordsmanship', name: 'Swordsmanship', rarity: RarityTier.COMMON, probability: 25, icon: '⚔️', color: '#C0C0C0', powerLevel: 2 }
      });
      
      const result = generatePirateName(swordsmanCharacter);
      
      // Should generate sword-related epithet
      expect(result.epithet).toBeTruthy();
    });

    test('generates epithet for Conqueror\'s Haki users', () => {
      const conquerorsCharacter = createMockCharacter({
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: { level: 3, mastery: 'Advanced' }
        }
      });
      
      const result = generatePirateName(conquerorsCharacter);
      
      // Should generate conqueror-related epithet
      expect(result.epithet).toBeTruthy();
    });

    test('generates epithet for high-tier stats', () => {
      const strongCharacter = createMockCharacter({
        stats: {
          strength: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
          speed: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          endurance: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          battleIQ: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
          luck: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 }
        }
      });
      
      const result = generatePirateName(strongCharacter);
      
      // Should generate strength-related epithet
      expect(result.epithet).toBeTruthy();
    });

    test('generates epithet for personality traits', () => {
      const ruthlessCharacter = createMockCharacter({
        personality: { id: 'ruthless', name: 'Ruthless', rarity: RarityTier.VERY_RARE, probability: 3, icon: '💀', color: '#8B0000', powerLevel: 2 }
      });
      
      const result = generatePirateName(ruthlessCharacter);
      
      // Should generate ruthless-related epithet
      expect(result.epithet).toBeTruthy();
    });

    test('handles Yonko crew role', () => {
      const yonkoCharacter = createMockCharacter({
        crewRole: { id: 'yonko', name: 'Yonko', rarity: RarityTier.MYTHIC, probability: 1, icon: '👑', color: '#8B0000', powerLevel: 15 }
      });
      
      const result = generatePirateName(yonkoCharacter);
      
      expect(result.title).toBe('Yonko');
    });

    test('handles Celestial Dragon allegiance', () => {
      const celestialCharacter = createMockCharacter({
        allegiance: { id: 'celestial_dragon', name: 'Celestial Dragon', rarity: RarityTier.MYTHIC, probability: 0.5, icon: '👑', color: '#FFD700', powerLevel: 5 }
      });
      
      const result = generatePirateName(celestialCharacter);
      
      expect(result.title).toBe('Saint');
    });

    test('handles Warlord allegiance', () => {
      const warlordCharacter = createMockCharacter({
        allegiance: { id: 'warlord', name: 'Warlord', rarity: RarityTier.EPIC, probability: 1.5, icon: '⚔️', color: '#9370DB', powerLevel: 8 }
      });
      
      const result = generatePirateName(warlordCharacter);
      
      expect(result.title).toBe('Warlord');
    });
  });

  describe('validateCustomName', () => {
    test('validates correct names', () => {
      const validNames = [
        'Monkey D. Luffy',
        'Roronoa Zoro',
        'Test Character',
        'A',
        'Captain Hook'
      ];
      
      validNames.forEach(name => {
        const result = validateCustomName(name);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    test('rejects empty names', () => {
      const result = validateCustomName('');
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name cannot be empty');
      
      const whitespaceResult = validateCustomName('   ');
      expect(whitespaceResult.isValid).toBe(false);
      expect(whitespaceResult.error).toBe('Name cannot be empty');
    });

    test('rejects names that are too long', () => {
      const longName = 'A'.repeat(51);
      const result = validateCustomName(longName);
      
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Name must be 50 characters or less');
    });

    test('accepts names at the character limit', () => {
      const maxLengthName = 'A'.repeat(50);
      const result = validateCustomName(maxLengthName);
      
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    test('rejects names with invalid characters', () => {
      const invalidNames = [
        'Test<Character>',
        'Test{Character}',
        'Test[Character]',
        'Test\\Character',
        'Test/Character'
      ];
      
      invalidNames.forEach(name => {
        const result = validateCustomName(name);
        expect(result.isValid).toBe(false);
        expect(result.error).toBe('Name contains invalid characters');
      });
    });

    test('allows special characters that are valid', () => {
      const validNames = [
        'Monkey D. Luffy',
        'Test-Character',
        'Test_Character',
        'Test Character!',
        'Test@Character',
        'Test#Character',
        'Test$Character',
        'Test%Character',
        'Test^Character',
        'Test&Character',
        'Test*Character',
        'Test(Character)',
        'Test+Character',
        'Test=Character',
        'Test|Character',
        'Test:Character',
        'Test;Character',
        'Test"Character"',
        'Test\'Character\'',
        'Test,Character',
        'Test.Character',
        'Test?Character'
      ];
      
      validNames.forEach(name => {
        const result = validateCustomName(name);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });
  });
});