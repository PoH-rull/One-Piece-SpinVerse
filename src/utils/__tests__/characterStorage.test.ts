// Tests for character storage utilities
import {
  serializeCharacterForExport,
  deserializeCharacterFromImport,
  saveCharacterCollection,
  loadCharacterCollection,
  addCharacterToCollection,
  removeCharacterFromCollection,
  clearCharacterCollection,
  getStorageInfo
} from '../characterStorage';
import { OnePieceCharacter } from '../../types/character';
import { RarityTier } from '../../types/core';

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

// Mock character data
const createMockCharacter = (overrides: Partial<OnePieceCharacter> = {}): OnePieceCharacter => ({
  id: 'test-char-1',
  name: 'Monkey D. Test',
  race: {
    mainRace: {
      id: 'human',
      name: 'Human',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '👤',
      color: '#8B4513'
    }
  },
  birthplace: {
    id: 'east_blue',
    name: 'East Blue',
    rarity: RarityTier.COMMON,
    probability: 25,
    icon: '🌊',
    color: '#4169E1'
  },
  willOfD: true,
  stats: {
    strength: {
      tier: 5,
      label: 'Superhuman',
      rarity: RarityTier.EPIC,
      powerValue: 8
    },
    speed: {
      tier: 4,
      label: 'Fast',
      rarity: RarityTier.VERY_RARE,
      powerValue: 5
    },
    endurance: {
      tier: 6,
      label: 'Universal',
      rarity: RarityTier.LEGENDARY,
      powerValue: 15
    },
    intelligence: {
      tier: 3,
      label: 'Average',
      rarity: RarityTier.RARE,
      powerValue: 3
    },
    battleIQ: {
      tier: 7,
      label: 'Omniscient',
      rarity: RarityTier.MYTHIC,
      powerValue: 30
    },
    luck: {
      tier: 2,
      label: 'Unlucky',
      rarity: RarityTier.UNCOMMON,
      powerValue: 2
    }
  },
  devilFruit: {
    hasFruit: true,
    type: 'Paramecia',
    name: 'Gomu Gomu no Mi',
    ability: 'Rubber body'
  },
  weapon: {
    hasWeapon: false
  },
  fightingStyle: {
    id: 'brawling',
    name: 'Brawling',
    rarity: RarityTier.COMMON,
    probability: 30,
    icon: '👊',
    color: '#CD853F'
  },
  haki: {
    observation: {
      level: 3,
      mastery: 'Advanced'
    },
    armament: {
      level: 4,
      mastery: 'Expert'
    },
    conquerors: {
      level: 2,
      mastery: 'Basic'
    }
  },
  bounty: 1500000000,
  crewRole: {
    id: 'captain',
    name: 'Captain',
    rarity: RarityTier.RARE,
    probability: 10,
    icon: '👑',
    color: '#FFD700'
  },
  allegiance: {
    id: 'pirate',
    name: 'Pirate',
    rarity: RarityTier.COMMON,
    probability: 40,
    icon: '🏴‍☠️',
    color: '#000000'
  },
  goal: {
    id: 'pirate_king',
    name: 'Become Pirate King',
    rarity: RarityTier.MYTHIC,
    probability: 1,
    icon: '👑',
    color: '#FFD700'
  },
  personality: {
    id: 'optimistic',
    name: 'Optimistic',
    rarity: RarityTier.COMMON,
    probability: 20,
    icon: '😊',
    color: '#FFA500'
  },
  overallPower: 850,
  createdAt: new Date('2024-01-01T12:00:00Z'),
  ...overrides
});

describe('Character Storage Utilities', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('serializeCharacterForExport', () => {
    it('should serialize character with export metadata', () => {
      const character = createMockCharacter();
      const serialized = serializeCharacterForExport(character);
      const parsed = JSON.parse(serialized);

      expect(parsed).toHaveProperty('character');
      expect(parsed).toHaveProperty('exportedAt');
      expect(parsed).toHaveProperty('version');
      expect(parsed.character.id).toBe(character.id);
      expect(parsed.character.name).toBe(character.name);
      expect(parsed.version).toBe('1.0.0');
    });

    it('should preserve all character properties', () => {
      const character = createMockCharacter();
      const serialized = serializeCharacterForExport(character);
      const parsed = JSON.parse(serialized);

      expect(parsed.character.stats.strength.tier).toBe(5);
      expect(parsed.character.devilFruit.hasFruit).toBe(true);
      expect(parsed.character.haki.conquerors.level).toBe(2);
      expect(parsed.character.bounty).toBe(1500000000);
    });
  });

  describe('deserializeCharacterFromImport', () => {
    it('should deserialize valid export format', () => {
      const character = createMockCharacter();
      const serialized = serializeCharacterForExport(character);
      const result = deserializeCharacterFromImport(serialized);

      expect(result.success).toBe(true);
      expect(result.character).toBeDefined();
      expect(result.character!.id).toBe(character.id);
      expect(result.character!.name).toBe(character.name);
      expect(result.character!.createdAt).toBeInstanceOf(Date);
    });

    it('should deserialize legacy format (direct character object)', () => {
      const character = createMockCharacter();
      const legacyFormat = JSON.stringify(character);
      const result = deserializeCharacterFromImport(legacyFormat);

      expect(result.success).toBe(true);
      expect(result.character).toBeDefined();
      expect(result.character!.id).toBe(character.id);
    });

    it('should reject invalid JSON', () => {
      const result = deserializeCharacterFromImport('invalid json');

      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid JSON');
    });

    it('should reject character missing required fields', () => {
      const invalidCharacter = { id: 'test', name: 'Test' };
      const result = deserializeCharacterFromImport(JSON.stringify(invalidCharacter));

      expect(result.success).toBe(false);
      expect(result.error).toContain('Missing required field');
    });

    it('should reject character with invalid stats structure', () => {
      const character = createMockCharacter({ stats: null as any });
      const result = deserializeCharacterFromImport(JSON.stringify(character));

      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid stats structure');
    });

    it('should reject character with missing stat fields', () => {
      const character = createMockCharacter();
      delete (character.stats as any).strength;
      const result = deserializeCharacterFromImport(JSON.stringify(character));

      expect(result.success).toBe(false);
      expect(result.error).toContain('Missing stat: strength');
    });

    it('should reject character with invalid haki structure', () => {
      const character = createMockCharacter({ haki: null as any });
      const result = deserializeCharacterFromImport(JSON.stringify(character));

      expect(result.success).toBe(false);
      expect(result.error).toContain('Invalid haki structure');
    });
  });

  describe('localStorage operations', () => {
    it('should save and load character collection', () => {
      const characters = [createMockCharacter(), createMockCharacter({ id: 'test-char-2', name: 'Test Character 2' })];
      
      const saveResult = saveCharacterCollection(characters);
      expect(saveResult.success).toBe(true);

      const loadedCharacters = loadCharacterCollection();
      expect(loadedCharacters).toHaveLength(2);
      expect(loadedCharacters[0].id).toBe('test-char-1');
      expect(loadedCharacters[1].id).toBe('test-char-2');
      expect(loadedCharacters[0].createdAt).toBeInstanceOf(Date);
    });

    it('should return empty array when no characters stored', () => {
      const characters = loadCharacterCollection();
      expect(characters).toEqual([]);
    });

    it('should handle corrupted localStorage data', () => {
      localStorageMock.setItem('onepiece_character_collection', 'invalid json');
      const characters = loadCharacterCollection();
      expect(characters).toEqual([]);
    });

    it('should add character to collection', () => {
      const character1 = createMockCharacter();
      const character2 = createMockCharacter({ id: 'test-char-2', name: 'Test Character 2' });

      let result = addCharacterToCollection(character1);
      expect(result.success).toBe(true);

      result = addCharacterToCollection(character2);
      expect(result.success).toBe(true);

      const characters = loadCharacterCollection();
      expect(characters).toHaveLength(2);
    });

    it('should update existing character when adding duplicate ID', () => {
      const character = createMockCharacter();
      const updatedCharacter = createMockCharacter({ name: 'Updated Name' });

      addCharacterToCollection(character);
      addCharacterToCollection(updatedCharacter);

      const characters = loadCharacterCollection();
      expect(characters).toHaveLength(1);
      expect(characters[0].name).toBe('Updated Name');
    });

    it('should remove character from collection', () => {
      const character1 = createMockCharacter();
      const character2 = createMockCharacter({ id: 'test-char-2', name: 'Test Character 2' });

      addCharacterToCollection(character1);
      addCharacterToCollection(character2);

      const removeResult = removeCharacterFromCollection('test-char-1');
      expect(removeResult.success).toBe(true);

      const characters = loadCharacterCollection();
      expect(characters).toHaveLength(1);
      expect(characters[0].id).toBe('test-char-2');
    });

    it('should clear all characters', () => {
      const character1 = createMockCharacter();
      const character2 = createMockCharacter({ id: 'test-char-2', name: 'Test Character 2' });

      addCharacterToCollection(character1);
      addCharacterToCollection(character2);

      const clearResult = clearCharacterCollection();
      expect(clearResult.success).toBe(true);

      const characters = loadCharacterCollection();
      expect(characters).toEqual([]);
    });
  });

  describe('getStorageInfo', () => {
    it('should return storage information', () => {
      const character = createMockCharacter();
      addCharacterToCollection(character);

      const info = getStorageInfo();
      expect(info.used).toBeGreaterThan(0);
      expect(info.available).toBe(5 * 1024 * 1024); // 5MB
      expect(info.percentage).toBeGreaterThan(0);
      expect(info.percentage).toBeLessThanOrEqual(100);
    });

    it('should return zero usage when no data stored', () => {
      const info = getStorageInfo();
      expect(info.used).toBe(0);
      expect(info.percentage).toBe(0);
    });
  });

  describe('error handling', () => {
    it('should handle localStorage quota exceeded', () => {
      // Mock localStorage to throw quota exceeded error
      const originalSetItem = localStorageMock.setItem;
      localStorageMock.setItem = jest.fn(() => {
        throw new Error('QuotaExceededError');
      });

      const character = createMockCharacter();
      const result = addCharacterToCollection(character);

      expect(result.success).toBe(false);
      expect(result.error).toContain('Failed to save to localStorage');

      // Restore original method
      localStorageMock.setItem = originalSetItem;
    });

    it('should handle localStorage access errors', () => {
      // Mock localStorage to throw access error
      const originalGetItem = localStorageMock.getItem;
      localStorageMock.getItem = jest.fn(() => {
        throw new Error('SecurityError');
      });

      const characters = loadCharacterCollection();
      expect(characters).toEqual([]);

      // Restore original method
      localStorageMock.getItem = originalGetItem;
    });
  });
});