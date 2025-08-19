// Character sheet export, import, and localStorage persistence utilities
import { OnePieceCharacter } from '../types/character';

export interface CharacterCollection {
  characters: OnePieceCharacter[];
  lastUpdated: Date;
  version: string;
}

export interface ExportData {
  character: OnePieceCharacter;
  exportedAt: Date;
  version: string;
}

export interface ImportResult {
  success: boolean;
  character?: OnePieceCharacter;
  error?: string;
}

export interface StorageResult {
  success: boolean;
  error?: string;
}

const STORAGE_KEY = 'onepiece_character_collection';
const CURRENT_VERSION = '1.0.0';

/**
 * Serializes a character for JSON export with metadata
 */
export const serializeCharacterForExport = (character: OnePieceCharacter): string => {
  const exportData: ExportData = {
    character: {
      ...character,
      // Ensure Date objects are properly serialized
      createdAt: character.createdAt
    },
    exportedAt: new Date(),
    version: CURRENT_VERSION
  };

  return JSON.stringify(exportData, null, 2);
};

/**
 * Downloads a character sheet as JSON file
 */
export const downloadCharacterSheet = (character: OnePieceCharacter): void => {
  try {
    const serializedData = serializeCharacterForExport(character);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(serializedData);
    
    const exportFileName = `${character.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_character_sheet.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileName);
    linkElement.click();
  } catch (error) {
    console.error('Error downloading character sheet:', error);
    throw new Error('Failed to download character sheet');
  }
};

/**
 * Deserializes and validates imported character data
 */
export const deserializeCharacterFromImport = (jsonData: string): ImportResult => {
  try {
    const parsedData = JSON.parse(jsonData);
    
    // Check if it's the new export format with metadata
    let character: OnePieceCharacter;
    if (parsedData.character && parsedData.version) {
      character = parsedData.character;
    } else {
      // Legacy format - direct character object
      character = parsedData;
    }

    // Validate required character properties
    const validationResult = validateCharacterData(character);
    if (!validationResult.success) {
      return {
        success: false,
        error: validationResult.error
      };
    }

    // Ensure Date objects are properly restored
    character.createdAt = new Date(character.createdAt);

    return {
      success: true,
      character
    };
  } catch (error) {
    return {
      success: false,
      error: 'Invalid JSON format or corrupted file'
    };
  }
};

/**
 * Validates character data structure
 */
const validateCharacterData = (character: any): { success: boolean; error?: string } => {
  const requiredFields = [
    'id', 'name', 'race', 'birthplace', 'stats', 'fightingStyle', 
    'haki', 'bounty', 'crewRole', 'allegiance', 'goal', 'personality', 
    'overallPower', 'createdAt'
  ];

  for (const field of requiredFields) {
    if (!(field in character)) {
      return {
        success: false,
        error: `Missing required field: ${field}`
      };
    }
  }

  // Validate stats structure
  if (!character.stats || typeof character.stats !== 'object') {
    return {
      success: false,
      error: 'Invalid stats structure'
    };
  }

  const requiredStats = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
  for (const stat of requiredStats) {
    if (!(stat in character.stats)) {
      return {
        success: false,
        error: `Missing stat: ${stat}`
      };
    }
  }

  // Validate haki structure
  if (!character.haki || typeof character.haki !== 'object') {
    return {
      success: false,
      error: 'Invalid haki structure'
    };
  }

  if (!character.haki.observation || !character.haki.armament) {
    return {
      success: false,
      error: 'Missing required haki abilities'
    };
  }

  return { success: true };
};

/**
 * Saves character collection to localStorage
 */
export const saveCharacterCollection = (characters: OnePieceCharacter[]): StorageResult => {
  try {
    const collection: CharacterCollection = {
      characters,
      lastUpdated: new Date(),
      version: CURRENT_VERSION
    };

    const serializedCollection = JSON.stringify(collection);
    localStorage.setItem(STORAGE_KEY, serializedCollection);

    return { success: true };
  } catch (error) {
    console.error('Error saving character collection:', error);
    return {
      success: false,
      error: 'Failed to save to localStorage. Storage may be full.'
    };
  }
};

/**
 * Loads character collection from localStorage
 */
export const loadCharacterCollection = (): OnePieceCharacter[] => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (!storedData) {
      return [];
    }

    const collection: CharacterCollection = JSON.parse(storedData);
    
    // Restore Date objects
    return collection.characters.map(character => ({
      ...character,
      createdAt: new Date(character.createdAt)
    }));
  } catch (error) {
    console.error('Error loading character collection:', error);
    return [];
  }
};

/**
 * Adds a character to the stored collection
 */
export const addCharacterToCollection = (character: OnePieceCharacter): StorageResult => {
  try {
    const existingCharacters = loadCharacterCollection();
    
    // Check for duplicate IDs
    const existingIndex = existingCharacters.findIndex(c => c.id === character.id);
    if (existingIndex !== -1) {
      // Update existing character
      existingCharacters[existingIndex] = character;
    } else {
      // Add new character
      existingCharacters.push(character);
    }

    return saveCharacterCollection(existingCharacters);
  } catch (error) {
    console.error('Error adding character to collection:', error);
    return {
      success: false,
      error: 'Failed to add character to collection'
    };
  }
};

/**
 * Removes a character from the stored collection
 */
export const removeCharacterFromCollection = (characterId: string): StorageResult => {
  try {
    const existingCharacters = loadCharacterCollection();
    const filteredCharacters = existingCharacters.filter(c => c.id !== characterId);
    
    return saveCharacterCollection(filteredCharacters);
  } catch (error) {
    console.error('Error removing character from collection:', error);
    return {
      success: false,
      error: 'Failed to remove character from collection'
    };
  }
};

/**
 * Clears all characters from localStorage
 */
export const clearCharacterCollection = (): StorageResult => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error clearing character collection:', error);
    return {
      success: false,
      error: 'Failed to clear character collection'
    };
  }
};

/**
 * Gets storage usage information
 */
export const getStorageInfo = (): { used: number; available: number; percentage: number } => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    const used = storedData ? new Blob([storedData]).size : 0;
    
    // Estimate localStorage limit (usually 5-10MB, we'll use 5MB as conservative estimate)
    const available = 5 * 1024 * 1024; // 5MB in bytes
    const percentage = (used / available) * 100;

    return {
      used,
      available,
      percentage: Math.min(percentage, 100)
    };
  } catch (error) {
    console.error('Error getting storage info:', error);
    return { used: 0, available: 0, percentage: 0 };
  }
};