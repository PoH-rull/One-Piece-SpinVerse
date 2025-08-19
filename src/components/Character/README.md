# Character Export/Import System

This module provides comprehensive character sheet export, import, and collection management functionality for the One Piece Spinverse Character Generator.

## Features

### ✅ JSON Serialization & Export
- **Metadata Inclusion**: Exports include version info and export timestamp
- **Complete Data Preservation**: All character attributes, stats, abilities, and metadata
- **Automatic Download**: One-click download as formatted JSON files
- **Filename Generation**: Auto-generates descriptive filenames based on character names

### ✅ File Import & Validation
- **Format Support**: Handles both new export format and legacy character objects
- **Data Validation**: Comprehensive validation of required fields and data structures
- **Error Handling**: Clear error messages for invalid or corrupted files
- **Date Restoration**: Properly restores Date objects from JSON

### ✅ localStorage Persistence
- **Automatic Saving**: Characters are automatically saved to browser storage
- **Collection Management**: Add, update, remove, and clear character collections
- **Storage Monitoring**: Real-time storage usage information and limits
- **Error Recovery**: Graceful handling of storage quota and access errors

### ✅ User Interface
- **Character Manager Component**: Full-featured UI for collection management
- **Import/Export Controls**: Intuitive buttons for file operations
- **Visual Feedback**: Success/error messages and loading states
- **Battle Mode Support**: Character selection for battle system integration

## Components

### CharacterStorage Utilities (`src/utils/characterStorage.ts`)

Core utilities for character data management:

```typescript
// Export character as downloadable JSON
downloadCharacterSheet(character: OnePieceCharacter): void

// Serialize character with metadata
serializeCharacterForExport(character: OnePieceCharacter): string

// Import and validate character from JSON
deserializeCharacterFromImport(jsonData: string): ImportResult

// localStorage operations
addCharacterToCollection(character: OnePieceCharacter): StorageResult
loadCharacterCollection(): OnePieceCharacter[]
removeCharacterFromCollection(characterId: string): StorageResult
clearCharacterCollection(): StorageResult

// Storage monitoring
getStorageInfo(): { used: number; available: number; percentage: number }
```

### CharacterManager Component (`src/components/Character/CharacterManager.tsx`)

React component providing full character collection management:

```typescript
interface CharacterManagerProps {
  onCharacterSelect?: (character: OnePieceCharacter) => void;
  onCharacterImport?: (character: OnePieceCharacter) => void;
  showBattleMode?: boolean;
}
```

**Features:**
- Character grid display with detailed info cards
- Import/export buttons with file handling
- Delete and clear all functionality
- Battle mode character selection (up to 2 characters)
- Storage usage display
- Success/error message handling

## Usage Examples

### Basic Export/Import

```typescript
import { downloadCharacterSheet, deserializeCharacterFromImport } from '../utils/characterStorage';

// Export character
const handleExport = (character: OnePieceCharacter) => {
  downloadCharacterSheet(character);
};

// Import character from file
const handleImport = (file: File) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    const content = e.target?.result as string;
    const result = deserializeCharacterFromImport(content);
    
    if (result.success) {
      console.log('Imported character:', result.character);
    } else {
      console.error('Import failed:', result.error);
    }
  };
  reader.readAsText(file);
};
```

### Collection Management

```typescript
import { 
  addCharacterToCollection, 
  loadCharacterCollection,
  getStorageInfo 
} from '../utils/characterStorage';

// Save character to collection
const saveCharacter = (character: OnePieceCharacter) => {
  const result = addCharacterToCollection(character);
  if (result.success) {
    console.log('Character saved successfully');
  }
};

// Load all characters
const characters = loadCharacterCollection();

// Check storage usage
const storageInfo = getStorageInfo();
console.log(`Storage: ${storageInfo.percentage.toFixed(1)}% used`);
```

### Using CharacterManager Component

```typescript
import CharacterManager from '../components/Character/CharacterManager';

const MyApp = () => {
  const handleCharacterSelect = (character: OnePieceCharacter) => {
    console.log('Selected character:', character.name);
  };

  const handleCharacterImport = (character: OnePieceCharacter) => {
    console.log('Imported character:', character.name);
  };

  return (
    <CharacterManager 
      onCharacterSelect={handleCharacterSelect}
      onCharacterImport={handleCharacterImport}
      showBattleMode={false}
    />
  );
};
```

## Data Format

### Export Format (v1.0.0)

```json
{
  "character": {
    "id": "char_1234567890_abcdef123",
    "name": "Monkey D. Luffy",
    "race": {
      "mainRace": { "id": "human", "name": "Human", ... },
      "subrace": null
    },
    "stats": {
      "strength": { "tier": 5, "label": "Superhuman", ... },
      ...
    },
    "devilFruit": {
      "hasFruit": true,
      "type": "Paramecia",
      "name": "Gomu Gomu no Mi",
      ...
    },
    "bounty": 1500000000,
    "overallPower": 850,
    "createdAt": "2024-01-01T12:00:00.000Z",
    ...
  },
  "exportedAt": "2024-01-15T10:30:00.000Z",
  "version": "1.0.0"
}
```

### Legacy Format Support

The system also supports importing direct character objects (without metadata wrapper) for backward compatibility.

## Error Handling

### Import Validation

- **Required Fields**: Validates presence of all required character properties
- **Data Types**: Ensures proper data types for all fields
- **Structure Validation**: Checks nested objects (stats, haki, race, etc.)
- **Date Handling**: Properly converts date strings back to Date objects

### Storage Errors

- **Quota Exceeded**: Graceful handling when localStorage is full
- **Access Denied**: Handles cases where localStorage is disabled
- **Corrupted Data**: Recovery from invalid JSON in storage

### User Feedback

- **Success Messages**: Clear confirmation of successful operations
- **Error Messages**: Descriptive error messages with actionable information
- **Loading States**: Visual feedback during file operations

## Testing

Comprehensive test coverage includes:

- **Unit Tests**: All utility functions with edge cases
- **Integration Tests**: Complete export/import workflows
- **Component Tests**: UI interactions and error handling
- **Performance Tests**: Large character collections and storage limits

Run tests:
```bash
npm test -- --testPathPattern=characterStorage
npm test -- --testPathPattern=CharacterManager
```

## Browser Compatibility

- **localStorage**: All modern browsers (IE8+)
- **File API**: Modern browsers (IE10+)
- **JSON**: All browsers with native JSON support
- **Blob/URL**: Modern browsers for file downloads

## Storage Limits

- **localStorage Limit**: ~5-10MB per domain (browser dependent)
- **Character Size**: ~2-5KB per character (depending on complexity)
- **Estimated Capacity**: 1000-2500 characters per browser
- **Monitoring**: Real-time storage usage tracking

## Security Considerations

- **Input Validation**: All imported data is validated before processing
- **XSS Prevention**: No direct HTML injection from imported data
- **File Type Validation**: Only JSON files accepted for import
- **Error Sanitization**: Error messages don't expose sensitive information