// Integration tests for character storage export/import flow
import {
  serializeCharacterForExport,
  deserializeCharacterFromImport,
  addCharacterToCollection,
  loadCharacterCollection,
  clearCharacterCollection
} from '../characterStorage';
import { OnePieceCharacter } from '../../types/character';
import { RarityTier } from '../../types/core';

// Mock localStorage for integration tests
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

// Create comprehensive test character
const createCompleteCharacter = (): OnePieceCharacter => ({
  id: 'integration-test-char',
  name: 'Monkey D. Integration',
  race: {
    mainRace: {
      id: 'human',
      name: 'Human',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '👤',
      color: '#8B4513'
    },
    subrace: {
      id: 'giant_human',
      name: 'Giant Human',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🏔️',
      color: '#8B7355'
    }
  },
  birthplace: {
    id: 'new_world',
    name: 'New World',
    rarity: RarityTier.VERY_RARE,
    probability: 8,
    icon: '🌊',
    color: '#191970'
  },
  willOfD: true,
  stats: {
    strength: {
      tier: 7,
      label: 'One-Shot God',
      rarity: RarityTier.MYTHIC,
      powerValue: 30
    },
    speed: {
      tier: 6,
      label: 'Universal',
      rarity: RarityTier.LEGENDARY,
      powerValue: 15
    },
    endurance: {
      tier: 5,
      label: 'Indestructible',
      rarity: RarityTier.EPIC,
      powerValue: 8
    },
    intelligence: {
      tier: 4,
      label: 'Genius',
      rarity: RarityTier.VERY_RARE,
      powerValue: 5
    },
    battleIQ: {
      tier: 6,
      label: 'Universal',
      rarity: RarityTier.LEGENDARY,
      powerValue: 15
    },
    luck: {
      tier: 5,
      label: 'Blessed',
      rarity: RarityTier.EPIC,
      powerValue: 8
    }
  },
  devilFruit: {
    hasFruit: true,
    type: 'Mythical Zoan',
    name: 'Hito Hito no Mi, Model: Nika',
    ability: 'Sun God transformation',
    awakened: true
  },
  weapon: {
    hasWeapon: true,
    usage: 'Single',
    type: {
      id: 'sword',
      name: 'Sword',
      rarity: RarityTier.COMMON,
      probability: 30,
      icon: '⚔️',
      color: '#C0C0C0'
    },
    grade: 'Black Blade'
  },
  fightingStyle: {
    id: 'gear_fifth',
    name: 'Gear Fifth',
    rarity: RarityTier.MYTHIC,
    probability: 0.1,
    icon: '🌟',
    color: '#FFD700'
  },
  haki: {
    observation: {
      level: 5,
      mastery: 'Future Sight'
    },
    armament: {
      level: 5,
      mastery: 'Advanced Emission'
    },
    conquerors: {
      level: 5,
      mastery: 'Advanced Infusion'
    }
  },
  bounty: 3000000000,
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
    id: 'carefree',
    name: 'Carefree',
    rarity: RarityTier.UNCOMMON,
    probability: 15,
    icon: '😄',
    color: '#FFA500'
  },
  overallPower: 1250,
  createdAt: new Date('2024-01-15T10:30:00Z')
});

describe('Character Storage Integration Tests', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('Complete Export/Import Flow', () => {
    it('should export and import character with full data integrity', () => {
      const originalCharacter = createCompleteCharacter();

      // Step 1: Serialize character for export
      const exportedData = serializeCharacterForExport(originalCharacter);
      expect(exportedData).toBeTruthy();
      expect(typeof exportedData).toBe('string');

      // Step 2: Deserialize imported character
      const importResult = deserializeCharacterFromImport(exportedData);
      expect(importResult.success).toBe(true);
      expect(importResult.character).toBeDefined();

      const importedCharacter = importResult.character!;

      // Step 3: Verify all character properties are preserved
      expect(importedCharacter.id).toBe(originalCharacter.id);
      expect(importedCharacter.name).toBe(originalCharacter.name);
      expect(importedCharacter.willOfD).toBe(originalCharacter.willOfD);
      expect(importedCharacter.bounty).toBe(originalCharacter.bounty);
      expect(importedCharacter.overallPower).toBe(originalCharacter.overallPower);
      expect(importedCharacter.createdAt).toEqual(originalCharacter.createdAt);

      // Verify race data
      expect(importedCharacter.race.mainRace.name).toBe(originalCharacter.race.mainRace.name);
      expect(importedCharacter.race.subrace?.name).toBe(originalCharacter.race.subrace?.name);

      // Verify stats
      expect(importedCharacter.stats.strength.tier).toBe(originalCharacter.stats.strength.tier);
      expect(importedCharacter.stats.strength.label).toBe(originalCharacter.stats.strength.label);
      expect(importedCharacter.stats.speed.powerValue).toBe(originalCharacter.stats.speed.powerValue);

      // Verify Devil Fruit
      expect(importedCharacter.devilFruit?.hasFruit).toBe(originalCharacter.devilFruit?.hasFruit);
      expect(importedCharacter.devilFruit?.type).toBe(originalCharacter.devilFruit?.type);
      expect(importedCharacter.devilFruit?.name).toBe(originalCharacter.devilFruit?.name);
      expect(importedCharacter.devilFruit?.awakened).toBe(originalCharacter.devilFruit?.awakened);

      // Verify weapon
      expect(importedCharacter.weapon?.hasWeapon).toBe(originalCharacter.weapon?.hasWeapon);
      expect(importedCharacter.weapon?.usage).toBe(originalCharacter.weapon?.usage);
      expect(importedCharacter.weapon?.grade).toBe(originalCharacter.weapon?.grade);

      // Verify Haki
      expect(importedCharacter.haki.observation.level).toBe(originalCharacter.haki.observation.level);
      expect(importedCharacter.haki.armament.mastery).toBe(originalCharacter.haki.armament.mastery);
      expect(importedCharacter.haki.conquerors?.level).toBe(originalCharacter.haki.conquerors?.level);
    });

    it('should handle character with minimal data (no Devil Fruit, no weapon)', () => {
      const minimalCharacter: OnePieceCharacter = {
        ...createCompleteCharacter(),
        devilFruit: { hasFruit: false },
        weapon: { hasWeapon: false },
        haki: {
          observation: { level: 0, mastery: 'None' },
          armament: { level: 0, mastery: 'None' },
          conquerors: null
        }
      };

      const exportedData = serializeCharacterForExport(minimalCharacter);
      const importResult = deserializeCharacterFromImport(exportedData);

      expect(importResult.success).toBe(true);
      expect(importResult.character?.devilFruit?.hasFruit).toBe(false);
      expect(importResult.character?.weapon?.hasWeapon).toBe(false);
      expect(importResult.character?.haki.conquerors).toBeNull();
    });

    it('should maintain data integrity through multiple export/import cycles', () => {
      const originalCharacter = createCompleteCharacter();

      // First cycle
      let exportedData = serializeCharacterForExport(originalCharacter);
      let importResult = deserializeCharacterFromImport(exportedData);
      expect(importResult.success).toBe(true);

      // Second cycle
      exportedData = serializeCharacterForExport(importResult.character!);
      importResult = deserializeCharacterFromImport(exportedData);
      expect(importResult.success).toBe(true);

      // Third cycle
      exportedData = serializeCharacterForExport(importResult.character!);
      importResult = deserializeCharacterFromImport(exportedData);
      expect(importResult.success).toBe(true);

      // Verify final character matches original
      const finalCharacter = importResult.character!;
      expect(finalCharacter.name).toBe(originalCharacter.name);
      expect(finalCharacter.stats.strength.tier).toBe(originalCharacter.stats.strength.tier);
      expect(finalCharacter.devilFruit?.name).toBe(originalCharacter.devilFruit?.name);
    });
  });

  describe('Collection Management Integration', () => {
    it('should export, import, and store multiple characters', () => {
      const character1 = createCompleteCharacter();
      const character2 = {
        ...createCompleteCharacter(),
        id: 'char-2',
        name: 'Roronoa Integration',
        devilFruit: { hasFruit: false },
        weapon: {
          hasWeapon: true,
          usage: 'Single' as const,
          type: {
            id: 'sword',
            name: 'Sword',
            rarity: RarityTier.COMMON,
            probability: 30,
            icon: '⚔️',
            color: '#C0C0C0'
          },
          grade: 'Supreme' as const
        }
      };

      // Export both characters
      const export1 = serializeCharacterForExport(character1);
      const export2 = serializeCharacterForExport(character2);

      // Import and store both
      const import1 = deserializeCharacterFromImport(export1);
      const import2 = deserializeCharacterFromImport(export2);

      expect(import1.success).toBe(true);
      expect(import2.success).toBe(true);

      addCharacterToCollection(import1.character!);
      addCharacterToCollection(import2.character!);

      // Verify collection
      const collection = loadCharacterCollection();
      expect(collection).toHaveLength(2);
      expect(collection.find(c => c.id === 'integration-test-char')).toBeDefined();
      expect(collection.find(c => c.id === 'char-2')).toBeDefined();
    });

    it('should handle character updates through import', () => {
      const originalCharacter = createCompleteCharacter();
      
      // Add to collection
      addCharacterToCollection(originalCharacter);
      let collection = loadCharacterCollection();
      expect(collection).toHaveLength(1);
      expect(collection[0].bounty).toBe(3000000000);

      // Export, modify, and re-import
      const exportedData = serializeCharacterForExport(originalCharacter);
      const importResult = deserializeCharacterFromImport(exportedData);
      
      const modifiedCharacter = {
        ...importResult.character!,
        bounty: 4000000000,
        name: 'Modified Integration'
      };

      // Re-add (should update existing)
      addCharacterToCollection(modifiedCharacter);
      collection = loadCharacterCollection();
      
      expect(collection).toHaveLength(1); // Still only one character
      expect(collection[0].bounty).toBe(4000000000);
      expect(collection[0].name).toBe('Modified Integration');
    });
  });

  describe('Error Recovery and Edge Cases', () => {
    it('should handle corrupted export data gracefully', () => {
      const corruptedData = '{"character": {"id": "test", "name": "Test"}}'; // Missing required fields
      const importResult = deserializeCharacterFromImport(corruptedData);
      
      expect(importResult.success).toBe(false);
      expect(importResult.error).toContain('Missing required field');
    });

    it('should handle legacy format imports', () => {
      const character = createCompleteCharacter();
      const legacyFormat = JSON.stringify(character); // Direct character object without metadata
      
      const importResult = deserializeCharacterFromImport(legacyFormat);
      expect(importResult.success).toBe(true);
      expect(importResult.character?.id).toBe(character.id);
    });

    it('should preserve Date objects correctly', () => {
      const character = createCompleteCharacter();
      const specificDate = new Date('2023-12-25T15:30:45.123Z');
      character.createdAt = specificDate;

      const exportedData = serializeCharacterForExport(character);
      const importResult = deserializeCharacterFromImport(exportedData);

      expect(importResult.success).toBe(true);
      expect(importResult.character?.createdAt).toBeInstanceOf(Date);
      expect(importResult.character?.createdAt.getTime()).toBe(specificDate.getTime());
    });

    it('should handle special characters in character names', () => {
      const character = createCompleteCharacter();
      character.name = 'Monkey D. "Straw Hat" Luffy (海賊王)';

      const exportedData = serializeCharacterForExport(character);
      const importResult = deserializeCharacterFromImport(exportedData);

      expect(importResult.success).toBe(true);
      expect(importResult.character?.name).toBe('Monkey D. "Straw Hat" Luffy (海賊王)');
    });

    it('should handle very large character collections', () => {
      // Create 50 characters
      const characters: OnePieceCharacter[] = [];
      for (let i = 0; i < 50; i++) {
        characters.push({
          ...createCompleteCharacter(),
          id: `bulk-char-${i}`,
          name: `Bulk Character ${i}`,
          bounty: 1000000 * (i + 1)
        });
      }

      // Add all to collection
      characters.forEach(char => addCharacterToCollection(char));

      // Verify collection
      const collection = loadCharacterCollection();
      expect(collection).toHaveLength(50);
      expect(collection[0].name).toBe('Bulk Character 0');
      expect(collection[49].name).toBe('Bulk Character 49');
      expect(collection[49].bounty).toBe(50000000);
    });
  });

  describe('Performance and Storage Limits', () => {
    it('should handle export/import of character with maximum data', () => {
      const maxCharacter = createCompleteCharacter();
      
      // Add maximum length strings
      maxCharacter.name = 'A'.repeat(100);
      maxCharacter.devilFruit!.ability = 'B'.repeat(500);
      
      const exportedData = serializeCharacterForExport(maxCharacter);
      const importResult = deserializeCharacterFromImport(exportedData);

      expect(importResult.success).toBe(true);
      expect(importResult.character?.name).toBe('A'.repeat(100));
      expect(importResult.character?.devilFruit?.ability).toBe('B'.repeat(500));
    });

    it('should provide accurate storage information', () => {
      const character = createCompleteCharacter();
      addCharacterToCollection(character);

      // Import the getStorageInfo function to test it
      const { getStorageInfo } = require('../characterStorage');
      const storageInfo = getStorageInfo();

      expect(storageInfo.used).toBeGreaterThan(0);
      expect(storageInfo.available).toBe(5 * 1024 * 1024); // 5MB
      expect(storageInfo.percentage).toBeGreaterThan(0);
      expect(storageInfo.percentage).toBeLessThan(100);
    });
  });
});