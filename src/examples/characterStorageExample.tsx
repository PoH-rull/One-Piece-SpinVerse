// Example demonstrating character export/import functionality
import React, { useState } from 'react';
import { OnePieceCharacter } from '../types/character';
import { RarityTier } from '../types/core';
import CharacterManager from '../components/Character/CharacterManager';
import {
  downloadCharacterSheet,
  addCharacterToCollection,
  loadCharacterCollection,
  clearCharacterCollection
} from '../utils/characterStorage';

// Example character for demonstration
const createExampleCharacter = (): OnePieceCharacter => ({
  id: 'example-char-1',
  name: 'Monkey D. Example',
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
  createdAt: new Date()
});

const CharacterStorageExample: React.FC = () => {
  const [characters, setCharacters] = useState<OnePieceCharacter[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<OnePieceCharacter | null>(null);

  const handleLoadCharacters = () => {
    const loadedCharacters = loadCharacterCollection();
    setCharacters(loadedCharacters);
  };

  const handleAddExampleCharacter = () => {
    const exampleChar = createExampleCharacter();
    const result = addCharacterToCollection(exampleChar);
    if (result.success) {
      handleLoadCharacters();
      alert('Example character added successfully!');
    } else {
      alert(`Failed to add character: ${result.error}`);
    }
  };

  const handleExportCharacter = (character: OnePieceCharacter) => {
    try {
      downloadCharacterSheet(character);
      alert(`${character.name} exported successfully!`);
    } catch (error) {
      alert('Failed to export character');
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all characters?')) {
      const result = clearCharacterCollection();
      if (result.success) {
        setCharacters([]);
        setSelectedCharacter(null);
        alert('All characters cleared!');
      } else {
        alert(`Failed to clear characters: ${result.error}`);
      }
    }
  };

  const handleCharacterSelect = (character: OnePieceCharacter) => {
    setSelectedCharacter(character);
  };

  const handleCharacterImport = (character: OnePieceCharacter) => {
    handleLoadCharacters();
    alert(`${character.name} imported successfully!`);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Character Storage Example</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={handleLoadCharacters} style={{ padding: '10px 20px' }}>
          Load Characters
        </button>
        <button onClick={handleAddExampleCharacter} style={{ padding: '10px 20px' }}>
          Add Example Character
        </button>
        <button onClick={handleClearAll} style={{ padding: '10px 20px' }}>
          Clear All Characters
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Characters in Collection: {characters.length}</h3>
        {characters.length > 0 && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {characters.map(char => (
              <div key={char.id} style={{ 
                border: '1px solid #ccc', 
                padding: '10px', 
                borderRadius: '5px',
                cursor: 'pointer',
                backgroundColor: selectedCharacter?.id === char.id ? '#e3f2fd' : 'white'
              }}
              onClick={() => handleCharacterSelect(char)}>
                <strong>{char.name}</strong>
                <br />
                <small>Power: {char.overallPower}</small>
                <br />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExportCharacter(char);
                  }}
                  style={{ marginTop: '5px', padding: '5px 10px' }}
                >
                  Export
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedCharacter && (
        <div style={{ 
          border: '2px solid #2196f3', 
          padding: '20px', 
          borderRadius: '8px',
          backgroundColor: '#f5f5f5',
          marginBottom: '20px'
        }}>
          <h3>Selected Character: {selectedCharacter.name}</h3>
          <p><strong>Race:</strong> {selectedCharacter.race.mainRace.name}</p>
          <p><strong>Bounty:</strong> {selectedCharacter.bounty.toLocaleString()} Berry</p>
          <p><strong>Devil Fruit:</strong> {
            selectedCharacter.devilFruit?.hasFruit 
              ? `${selectedCharacter.devilFruit.type} - ${selectedCharacter.devilFruit.name}`
              : 'None'
          }</p>
          <p><strong>Overall Power:</strong> {selectedCharacter.overallPower}</p>
          <p><strong>Created:</strong> {selectedCharacter.createdAt.toLocaleString()}</p>
        </div>
      )}

      <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px' }}>
        <h2>Character Manager Component</h2>
        <p>This component provides full import/export functionality:</p>
        <CharacterManager 
          onCharacterSelect={handleCharacterSelect}
          onCharacterImport={handleCharacterImport}
        />
      </div>

      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3>How to Use:</h3>
        <ol>
          <li><strong>Add Example Character:</strong> Click "Add Example Character" to create a sample character</li>
          <li><strong>Export Character:</strong> Click "Export" on any character card to download as JSON</li>
          <li><strong>Import Character:</strong> Use "Import Character" button to upload a previously exported JSON file</li>
          <li><strong>View Collection:</strong> All characters are automatically saved to localStorage</li>
          <li><strong>Clear All:</strong> Remove all characters from storage</li>
        </ol>
        
        <h4>Features Demonstrated:</h4>
        <ul>
          <li>✅ JSON serialization with metadata</li>
          <li>✅ File download functionality</li>
          <li>✅ File import with validation</li>
          <li>✅ localStorage persistence</li>
          <li>✅ Character collection management</li>
          <li>✅ Error handling and user feedback</li>
          <li>✅ Storage usage information</li>
        </ul>
      </div>
    </div>
  );
};

export default CharacterStorageExample;