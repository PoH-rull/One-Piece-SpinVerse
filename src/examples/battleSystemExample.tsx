import React from 'react';
import BattleSystem from '../components/Battle/BattleSystem';
import { OnePieceCharacter } from '../types/character';
import { RarityTier } from '../types/core';
import { addCharacterToCollection } from '../utils/characterStorage';

// Example characters for battle system demonstration
const createExampleCharacters = (): OnePieceCharacter[] => {
  const luffyCharacter: OnePieceCharacter = {
    id: 'example-luffy',
    name: 'Monkey D. Luffy',
    race: {
      mainRace: { id: 'human', name: 'Human', rarity: RarityTier.COMMON, probability: 40, icon: '👤', color: '#8B8B8B' }
    },
    birthplace: { id: 'east_blue', name: 'East Blue', rarity: RarityTier.COMMON, probability: 25, icon: '🌊', color: '#2196F3' },
    willOfD: true,
    stats: {
      strength: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
      speed: { tier: 5, label: 'Supersonic', rarity: RarityTier.EPIC, powerValue: 8 },
      endurance: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
      intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
      battleIQ: { tier: 5, label: 'Strategic', rarity: RarityTier.EPIC, powerValue: 8 },
      luck: { tier: 7, label: 'Fate-Controller', rarity: RarityTier.MYTHIC, powerValue: 30 }
    },
    devilFruit: {
      hasFruit: true,
      type: 'Mythical Zoan',
      name: 'Hito Hito no Mi, Model: Nika',
      ability: 'Rubber body with godlike powers',
      awakened: true
    },
    fightingStyle: { id: 'brawler', name: 'Brawler', rarity: RarityTier.COMMON, probability: 20, icon: '👊', color: '#8B8B8B' },
    haki: {
      observation: { level: 4, mastery: 'Advanced' },
      armament: { level: 4, mastery: 'Advanced' },
      conquerors: { level: 5, mastery: 'Advanced' }
    },
    bounty: 3000000000, // 3 Billion Berry
    crewRole: { id: 'captain', name: 'Captain', rarity: RarityTier.RARE, probability: 10, icon: '👑', color: '#FFD700' },
    allegiance: { id: 'pirate', name: 'Pirate', rarity: RarityTier.COMMON, probability: 30, icon: '🏴‍☠️', color: '#000000' },
    goal: { id: 'pirate_king', name: 'Become Pirate King', rarity: RarityTier.MYTHIC, probability: 1, icon: '👑', color: '#FFD700' },
    personality: { id: 'optimistic', name: 'Optimistic', rarity: RarityTier.COMMON, probability: 15, icon: '😄', color: '#FFA500' },
    overallPower: 850, // Will be recalculated
    createdAt: new Date()
  };

  const kaidoCharacter: OnePieceCharacter = {
    id: 'example-kaido',
    name: 'Kaido of the Beasts',
    race: {
      mainRace: { id: 'human', name: 'Human', rarity: RarityTier.COMMON, probability: 40, icon: '👤', color: '#8B8B8B' }
    },
    birthplace: { id: 'new_world', name: 'New World', rarity: RarityTier.RARE, probability: 15, icon: '🌊', color: '#8B0000' },
    willOfD: false,
    stats: {
      strength: { tier: 7, label: 'One-Shot God', rarity: RarityTier.MYTHIC, powerValue: 30 },
      speed: { tier: 5, label: 'Supersonic', rarity: RarityTier.EPIC, powerValue: 8 },
      endurance: { tier: 7, label: 'Immortal', rarity: RarityTier.MYTHIC, powerValue: 30 },
      intelligence: { tier: 4, label: 'Smart', rarity: RarityTier.VERY_RARE, powerValue: 5 },
      battleIQ: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
      luck: { tier: 4, label: 'Lucky', rarity: RarityTier.VERY_RARE, powerValue: 5 }
    },
    devilFruit: {
      hasFruit: true,
      type: 'Mythical Zoan',
      name: 'Uo Uo no Mi, Model: Seiryu',
      ability: 'Azure Dragon transformation',
      awakened: true
    },
    weapon: {
      hasWeapon: true,
      usage: 'Single',
      type: { id: 'club', name: 'Club', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🏏', color: '#8B4513' },
      grade: 'Supreme'
    },
    fightingStyle: { id: 'brawler', name: 'Brawler', rarity: RarityTier.COMMON, probability: 20, icon: '👊', color: '#8B8B8B' },
    haki: {
      observation: { level: 4, mastery: 'Advanced' },
      armament: { level: 5, mastery: 'Advanced' },
      conquerors: { level: 5, mastery: 'Advanced' }
    },
    bounty: 4611100000, // 4.6 Billion Berry
    crewRole: { id: 'captain', name: 'Captain', rarity: RarityTier.RARE, probability: 10, icon: '👑', color: '#FFD700' },
    allegiance: { id: 'yonko', name: 'Yonko', rarity: RarityTier.MYTHIC, probability: 0.5, icon: '👑', color: '#8B0000' },
    goal: { id: 'war', name: 'Start Great War', rarity: RarityTier.EPIC, probability: 3, icon: '⚔️', color: '#8B0000' },
    personality: { id: 'ruthless', name: 'Ruthless', rarity: RarityTier.RARE, probability: 8, icon: '😈', color: '#8B0000' },
    overallPower: 950, // Will be recalculated
    createdAt: new Date()
  };

  const usoppCharacter: OnePieceCharacter = {
    id: 'example-usopp',
    name: 'God Usopp',
    race: {
      mainRace: { id: 'human', name: 'Human', rarity: RarityTier.COMMON, probability: 40, icon: '👤', color: '#8B8B8B' }
    },
    birthplace: { id: 'east_blue', name: 'East Blue', rarity: RarityTier.COMMON, probability: 25, icon: '🌊', color: '#2196F3' },
    willOfD: false,
    stats: {
      strength: { tier: 2, label: 'Weak', rarity: RarityTier.UNCOMMON, powerValue: 2 },
      speed: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
      endurance: { tier: 2, label: 'Brittle', rarity: RarityTier.UNCOMMON, powerValue: 2 },
      intelligence: { tier: 4, label: 'Smart', rarity: RarityTier.VERY_RARE, powerValue: 5 },
      battleIQ: { tier: 5, label: 'Strategic', rarity: RarityTier.EPIC, powerValue: 8 },
      luck: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 }
    },
    weapon: {
      hasWeapon: true,
      usage: 'Single',
      type: { id: 'slingshot', name: 'Slingshot', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🏹', color: '#8B4513' },
      grade: 'Skillful'
    },
    fightingStyle: { id: 'sniper', name: 'Sniper', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🎯', color: '#228B22' },
    haki: {
      observation: { level: 3, mastery: 'Intermediate' },
      armament: { level: 1, mastery: 'Basic' },
      conquerors: null
    },
    bounty: 500000000, // 500 Million Berry
    crewRole: { id: 'sniper', name: 'Sniper', rarity: RarityTier.UNCOMMON, probability: 12, icon: '🎯', color: '#228B22' },
    allegiance: { id: 'pirate', name: 'Pirate', rarity: RarityTier.COMMON, probability: 30, icon: '🏴‍☠️', color: '#000000' },
    goal: { id: 'brave_warrior', name: 'Become Brave Warrior', rarity: RarityTier.COMMON, probability: 18, icon: '🛡️', color: '#4169E1' },
    personality: { id: 'cowardly', name: 'Cowardly', rarity: RarityTier.COMMON, probability: 12, icon: '😰', color: '#FFD700' },
    overallPower: 120, // Will be recalculated
    createdAt: new Date()
  };

  return [luffyCharacter, kaidoCharacter, usoppCharacter];
};

// Component to demonstrate the battle system
const BattleSystemExample: React.FC = () => {
  const [charactersCreated, setCharactersCreated] = React.useState(false);

  const createExampleCharactersForBattle = () => {
    const characters = createExampleCharacters();
    
    // Save characters to storage so BattleSystem can load them
    characters.forEach(character => {
      addCharacterToCollection(character);
    });
    
    setCharactersCreated(true);
  };

  const handleBattleComplete = (result: any) => {
    console.log('Battle completed:', result);
    alert(`Battle Winner: ${result.winner.name}!`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Battle System Example</h1>
      
      {!charactersCreated ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2>Create Example Characters</h2>
          <p>Click the button below to create example characters for battle testing:</p>
          <ul style={{ textAlign: 'left', display: 'inline-block' }}>
            <li><strong>Monkey D. Luffy</strong> - Mythical Zoan user with Conqueror's Haki</li>
            <li><strong>Kaido of the Beasts</strong> - Yonko-level powerhouse with Azure Dragon fruit</li>
            <li><strong>God Usopp</strong> - Sniper with incredible luck but low physical stats</li>
          </ul>
          <br />
          <button 
            onClick={createExampleCharactersForBattle}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              backgroundColor: '#FF6B6B',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Create Example Characters
          </button>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#e8f5e8', borderRadius: '8px' }}>
            <h3>✅ Example Characters Created!</h3>
            <p>Three example characters have been created and saved. You can now use the battle system below to make them fight!</p>
          </div>
          
          <BattleSystem onBattleComplete={handleBattleComplete} />
        </div>
      )}
    </div>
  );
};

export default BattleSystemExample;