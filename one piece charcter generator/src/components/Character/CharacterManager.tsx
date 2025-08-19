// Character collection management component with import/export functionality
import React, { useState, useEffect, useRef } from 'react';
import { OnePieceCharacter } from '../../types/character';
import {
  loadCharacterCollection,
  addCharacterToCollection,
  removeCharacterFromCollection,
  clearCharacterCollection,
  downloadCharacterSheet,
  deserializeCharacterFromImport,
  getStorageInfo,
  StorageResult
} from '../../utils/characterStorage';
import styles from './CharacterManager.module.scss';

interface CharacterManagerProps {
  onCharacterSelect?: (character: OnePieceCharacter) => void;
  onCharacterImport?: (character: OnePieceCharacter) => void;
  showBattleMode?: boolean;
}

const CharacterManager: React.FC<CharacterManagerProps> = ({
  onCharacterSelect,
  onCharacterImport,
  showBattleMode = false
}) => {
  const [characters, setCharacters] = useState<OnePieceCharacter[]>([]);
  const [selectedCharacters, setSelectedCharacters] = useState<Set<string>>(new Set());
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const [storageInfo, setStorageInfo] = useState({ used: 0, available: 0, percentage: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadCharacters();
    updateStorageInfo();
  }, []);

  const loadCharacters = () => {
    const loadedCharacters = loadCharacterCollection();
    setCharacters(loadedCharacters);
  };

  const updateStorageInfo = () => {
    const info = getStorageInfo();
    setStorageInfo(info);
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (!content) {
        setImportError('Failed to read file content');
        return;
      }

      const importResult = deserializeCharacterFromImport(content);
      if (importResult.success && importResult.character) {
        const storageResult = addCharacterToCollection(importResult.character);
        if (storageResult.success) {
          setImportSuccess(`Successfully imported ${importResult.character.name}`);
          setImportError(null);
          loadCharacters();
          updateStorageInfo();
          
          if (onCharacterImport) {
            onCharacterImport(importResult.character);
          }
        } else {
          setImportError(storageResult.error || 'Failed to save imported character');
        }
      } else {
        setImportError(importResult.error || 'Invalid character file');
      }
    };

    reader.onerror = () => {
      setImportError('Failed to read file');
    };

    reader.readAsText(file);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleExportCharacter = (character: OnePieceCharacter) => {
    try {
      downloadCharacterSheet(character);
      setImportSuccess(`Exported ${character.name} successfully`);
      setImportError(null);
    } catch (error) {
      setImportError('Failed to export character');
    }
  };

  const handleDeleteCharacter = (characterId: string) => {
    const character = characters.find(c => c.id === characterId);
    if (!character) return;

    if (window.confirm(`Are you sure you want to delete ${character.name}?`)) {
      const result = removeCharacterFromCollection(characterId);
      if (result.success) {
        setImportSuccess(`Deleted ${character.name}`);
        setImportError(null);
        loadCharacters();
        updateStorageInfo();
        
        // Remove from selection if selected
        setSelectedCharacters(prev => {
          const newSet = new Set(prev);
          newSet.delete(characterId);
          return newSet;
        });
      } else {
        setImportError(result.error || 'Failed to delete character');
      }
    }
  };

  const handleClearAll = () => {
    if (characters.length === 0) return;

    if (window.confirm(`Are you sure you want to delete all ${characters.length} characters? This cannot be undone.`)) {
      const result = clearCharacterCollection();
      if (result.success) {
        setImportSuccess('Cleared all characters');
        setImportError(null);
        setCharacters([]);
        setSelectedCharacters(new Set());
        updateStorageInfo();
      } else {
        setImportError(result.error || 'Failed to clear characters');
      }
    }
  };

  const handleCharacterSelection = (characterId: string) => {
    if (!showBattleMode) {
      const character = characters.find(c => c.id === characterId);
      if (character && onCharacterSelect) {
        onCharacterSelect(character);
      }
      return;
    }

    // Battle mode - allow selecting up to 2 characters
    setSelectedCharacters(prev => {
      const newSet = new Set(prev);
      if (newSet.has(characterId)) {
        newSet.delete(characterId);
      } else if (newSet.size < 2) {
        newSet.add(characterId);
      }
      return newSet;
    });
  };

  const getSelectedCharactersForBattle = (): OnePieceCharacter[] => {
    return Array.from(selectedCharacters)
      .map(id => characters.find(c => c.id === id))
      .filter(Boolean) as OnePieceCharacter[];
  };

  const formatBounty = (bounty: number): string => {
    if (bounty === 0) return 'No Bounty';
    if (bounty >= 1000000000) return `${(bounty / 1000000000).toFixed(1)}B Berry`;
    if (bounty >= 1000000) return `${(bounty / 1000000).toFixed(1)}M Berry`;
    if (bounty >= 1000) return `${(bounty / 1000).toFixed(1)}K Berry`;
    return `${bounty} Berry`;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div className={styles.characterManager}>
      <div className={styles.managerHeader}>
        <h2>Character Collection</h2>
        <div className={styles.storageInfo}>
          <span>Storage: {formatFileSize(storageInfo.used)} used ({storageInfo.percentage.toFixed(1)}%)</span>
        </div>
      </div>

      <div className={styles.managerActions}>
        <div className={styles.importSection}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileImport}
            style={{ display: 'none' }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className={styles.btnPrimary}
          >
            Import Character
          </button>
        </div>

        {characters.length > 0 && (
          <button
            onClick={handleClearAll}
            className={styles.btnDanger}
          >
            Clear All ({characters.length})
          </button>
        )}

        {showBattleMode && selectedCharacters.size === 2 && (
          <button
            onClick={() => {
              const selected = getSelectedCharactersForBattle();
              if (selected.length === 2 && onCharacterSelect) {
                onCharacterSelect(selected[0]); // Pass first character, component should handle battle logic
              }
            }}
            className={styles.btnSuccess}
          >
            Start Battle
          </button>
        )}
      </div>

      {importError && (
        <div className={styles.errorMessage}>
          {importError}
          <button onClick={() => setImportError(null)} className={styles.closeBtn}>×</button>
        </div>
      )}

      {importSuccess && (
        <div className={styles.successMessage}>
          {importSuccess}
          <button onClick={() => setImportSuccess(null)} className={styles.closeBtn}>×</button>
        </div>
      )}

      {showBattleMode && (
        <div className={styles.battleInstructions}>
          <p>Select 2 characters to battle: {selectedCharacters.size}/2 selected</p>
        </div>
      )}

      <div className={styles.characterGrid}>
        {characters.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No characters saved yet.</p>
            <p>Generate characters or import existing ones to get started!</p>
          </div>
        ) : (
          characters.map(character => (
            <div
              key={character.id}
              className={`${styles.characterCard} ${
                selectedCharacters.has(character.id) ? styles.selected : ''
              }`}
              onClick={() => handleCharacterSelection(character.id)}
            >
              <div className={styles.characterHeader}>
                <h3>{character.name}</h3>
                <div className={styles.characterActions}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExportCharacter(character);
                    }}
                    className={styles.exportBtn}
                    title="Export Character"
                  >
                    📥
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCharacter(character.id);
                    }}
                    className={styles.deleteBtn}
                    title="Delete Character"
                  >
                    🗑️
                  </button>
                </div>
              </div>

              <div className={styles.characterInfo}>
                <div className={styles.basicInfo}>
                  <p><strong>Race:</strong> {character.race.mainRace.name} {character.race.subrace?.name || ''}</p>
                  <p><strong>Allegiance:</strong> {character.allegiance.name}</p>
                  <p><strong>Bounty:</strong> {formatBounty(character.bounty)}</p>
                  <p><strong>Power:</strong> {character.overallPower}</p>
                </div>

                <div className={styles.abilities}>
                  <p><strong>Devil Fruit:</strong> {
                    character.devilFruit?.hasFruit 
                      ? `${character.devilFruit.type} - ${character.devilFruit.name}`
                      : 'None'
                  }</p>
                  <p><strong>Weapon:</strong> {
                    character.weapon?.hasWeapon
                      ? `${character.weapon.type?.name} (${character.weapon.grade})`
                      : 'Barehanded'
                  }</p>
                  <p><strong>Conqueror's Haki:</strong> {
                    character.haki.conquerors 
                      ? `Level ${character.haki.conquerors.level}`
                      : 'None'
                  }</p>
                </div>

                <div className={styles.characterMeta}>
                  <small>Created: {character.createdAt.toLocaleDateString()}</small>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CharacterManager;