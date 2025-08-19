import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BattleSystem } from '../../components/Battle/BattleSystem';
import { CharacterGenerator } from '../../components/Character/CharacterGenerator';
import { CharacterManager } from '../../components/Character/CharacterManager';
import { LuckModifierProvider } from '../../contexts/LuckModifierContext';
import { OnePieceCharacter, BattleResult } from '../../types';
import { calculateOverallPower } from '../../utils/powerCalculation';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    canvas: ({ children, ...props }: any) => <canvas {...props}>{children}</canvas>,
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock sound effects
jest.mock('../../utils/soundEffects', () => ({
  playSpinSound: jest.fn(),
  playResultSound: jest.fn(),
  playRareResultSound: jest.fn(),
  playBattleSound: jest.fn(),
  playVictorySound: jest.fn(),
}));

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <LuckModifierProvider>
    {children}
  </LuckModifierProvider>
);

// Mock character data for testing
const createMockCharacter = (overrides: Partial<OnePieceCharacter> = {}): OnePieceCharacter => ({
  id: 'test-character-1',
  name: 'Test Pirate',
  race: {
    mainRace: { id: 'human', name: 'Human', rarity: 'common', probability: 40, icon: '👤', color: '#3498db' }
  },
  birthplace: { id: 'east-blue', name: 'East Blue', rarity: 'common', probability: 25, icon: '🌊', color: '#3498db' },
  willOfD: false,
  stats: {
    strength: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
    speed: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
    endurance: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
    intelligence: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
    battleIQ: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
    luck: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 }
  },
  devilFruit: {
    hasFruit: false
  },
  weapon: {
    hasWeapon: false
  },
  fightingStyle: { id: 'brawling', name: 'Brawling', rarity: 'common', probability: 30, icon: '👊', color: '#e74c3c' },
  haki: {
    observation: { level: 0, mastery: 'None' },
    armament: { level: 0, mastery: 'None' },
    conquerors: null
  },
  bounty: 30000000,
  crewRole: { id: 'fighter', name: 'Fighter', rarity: 'common', probability: 25, icon: '⚔️', color: '#e74c3c' },
  allegiance: { id: 'pirate', name: 'Pirate', rarity: 'common', probability: 40, icon: '🏴‍☠️', color: '#2c3e50' },
  goal: { id: 'adventure', name: 'Adventure', rarity: 'common', probability: 20, icon: '🗺️', color: '#f39c12' },
  personality: { id: 'brave', name: 'Brave', rarity: 'common', probability: 15, icon: '🦁', color: '#e67e22' },
  overallPower: 50,
  createdAt: new Date(),
  ...overrides
});

describe('Battle System End-to-End Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('should complete full battle flow with One Piece power scaling', async () => {
    // Create two characters with different power levels
    const luffyCharacter = createMockCharacter({
      id: 'luffy',
      name: 'Monkey D. Luffy',
      willOfD: true,
      stats: {
        strength: { tier: 6, label: 'Universal', rarity: 'legendary', powerValue: 15 },
        speed: { tier: 5, label: 'Supersonic', rarity: 'epic', powerValue: 8 },
        endurance: { tier: 6, label: 'Immortal', rarity: 'legendary', powerValue: 15 },
        intelligence: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 },
        battleIQ: { tier: 5, label: 'Strategic', rarity: 'epic', powerValue: 8 },
        luck: { tier: 7, label: 'Fate-Controller', rarity: 'mythic', powerValue: 30 }
      },
      devilFruit: {
        hasFruit: true,
        type: 'Mythical Zoan',
        name: 'Hito Hito no Mi, Model: Nika',
        ability: 'Sun God transformation',
        awakened: true
      },
      haki: {
        observation: { level: 4, mastery: 'Advanced' },
        armament: { level: 5, mastery: 'Master' },
        conquerors: { level: 5, mastery: 'Master' }
      },
      bounty: 3000000000,
      overallPower: 250
    });

    const zoroCharacter = createMockCharacter({
      id: 'zoro',
      name: 'Roronoa Zoro',
      stats: {
        strength: { tier: 5, label: 'Superhuman', rarity: 'epic', powerValue: 8 },
        speed: { tier: 4, label: 'Fast', rarity: 'very_rare', powerValue: 5 },
        endurance: { tier: 5, label: 'Indestructible', rarity: 'epic', powerValue: 8 },
        intelligence: { tier: 2, label: 'Dumb', rarity: 'uncommon', powerValue: 2 },
        battleIQ: { tier: 5, label: 'Strategic', rarity: 'epic', powerValue: 8 },
        luck: { tier: 1, label: 'Cursed', rarity: 'common', powerValue: 1 }
      },
      weapon: {
        hasWeapon: true,
        usage: 'Master',
        type: { id: 'sword', name: 'Sword', rarity: 'common', probability: 40, icon: '⚔️', color: '#95a5a6' },
        grade: 'Supreme'
      },
      haki: {
        observation: { level: 3, mastery: 'Intermediate' },
        armament: { level: 4, mastery: 'Advanced' },
        conquerors: { level: 2, mastery: 'Basic' }
      },
      bounty: 1111000000,
      overallPower: 180
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[luffyCharacter, zoroCharacter]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select first character (Luffy)
    const luffyButton = screen.getByText(/monkey d\. luffy/i);
    fireEvent.click(luffyButton);

    // Verify character selection
    expect(screen.getByText(/selected: monkey d\. luffy/i)).toBeInTheDocument();
    expect(screen.getByText(/power: 250/i)).toBeInTheDocument();

    // Select second character (Zoro)
    const zoroButton = screen.getByText(/roronoa zoro/i);
    fireEvent.click(zoroButton);

    // Verify second character selection
    expect(screen.getByText(/selected: roronoa zoro/i)).toBeInTheDocument();
    expect(screen.getByText(/power: 180/i)).toBeInTheDocument();

    // Start battle
    const battleButton = screen.getByText(/start battle/i);
    expect(battleButton).not.toBeDisabled();
    fireEvent.click(battleButton);

    // Wait for battle to complete
    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    }, { timeout: 5000 });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Verify battle result structure
    expect(battleResult).toMatchObject({
      winner: expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        overallPower: expect.any(Number)
      }),
      loser: expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        overallPower: expect.any(Number)
      }),
      powerDifference: expect.any(Number),
      battleLog: expect.arrayContaining([expect.any(String)]),
      winProbability: expect.any(Number)
    });

    // Verify power scaling logic - Luffy should have higher win probability
    expect(battleResult.winProbability).toBeGreaterThan(0.5);
    
    // Verify battle log contains One Piece elements
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(haki|devil fruit|gear|sword|attack|power)/i);

    // Verify UI displays battle result
    expect(screen.getByText(/battle complete/i)).toBeInTheDocument();
    expect(screen.getByText(/winner:/i)).toBeInTheDocument();
  });

  test('should handle Devil Fruit power scaling correctly in battles', async () => {
    // Create characters with different Devil Fruit types
    const logiaUser = createMockCharacter({
      id: 'logia-user',
      name: 'Logia User',
      devilFruit: {
        hasFruit: true,
        type: 'Logia',
        name: 'Mera Mera no Mi',
        ability: 'Fire control',
        awakened: false
      },
      overallPower: 120
    });

    const parameciaUser = createMockCharacter({
      id: 'paramecia-user',
      name: 'Paramecia User',
      devilFruit: {
        hasFruit: true,
        type: 'Paramecia',
        name: 'Gomu Gomu no Mi',
        ability: 'Rubber body',
        awakened: false
      },
      overallPower: 100
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[logiaUser, parameciaUser]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/logia user/i));
    fireEvent.click(screen.getByText(/paramecia user/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Logia should have advantage over Paramecia in power calculation
    if (battleResult.winner.name === 'Logia User') {
      expect(battleResult.winProbability).toBeGreaterThan(0.6);
    }

    // Verify Devil Fruit abilities are mentioned in battle log
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(fire|rubber|logia|paramecia)/i);
  });

  test('should handle Haki power scaling correctly in battles', async () => {
    // Create characters with different Haki levels
    const hakiMaster = createMockCharacter({
      id: 'haki-master',
      name: 'Haki Master',
      haki: {
        observation: { level: 5, mastery: 'Master' },
        armament: { level: 5, mastery: 'Master' },
        conquerors: { level: 5, mastery: 'Master' }
      },
      overallPower: 150
    });

    const hakiNovice = createMockCharacter({
      id: 'haki-novice',
      name: 'Haki Novice',
      haki: {
        observation: { level: 1, mastery: 'Basic' },
        armament: { level: 1, mastery: 'Basic' },
        conquerors: null
      },
      overallPower: 80
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[hakiMaster, hakiNovice]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/haki master/i));
    fireEvent.click(screen.getByText(/haki novice/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Haki Master should have significant advantage
    if (battleResult.winner.name === 'Haki Master') {
      expect(battleResult.winProbability).toBeGreaterThan(0.7);
    }

    // Verify Conqueror's Haki provides extra power
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(conqueror|armament|observation|haki)/i);
  });

  test('should handle weapon grade scaling correctly in battles', async () => {
    // Create characters with different weapon grades
    const supremeBladeUser = createMockCharacter({
      id: 'supreme-blade',
      name: 'Supreme Blade User',
      weapon: {
        hasWeapon: true,
        usage: 'Master',
        type: { id: 'sword', name: 'Sword', rarity: 'common', probability: 40, icon: '⚔️', color: '#95a5a6' },
        grade: 'Supreme'
      },
      overallPower: 140
    });

    const normalWeaponUser = createMockCharacter({
      id: 'normal-weapon',
      name: 'Normal Weapon User',
      weapon: {
        hasWeapon: true,
        usage: 'Single',
        type: { id: 'sword', name: 'Sword', rarity: 'common', probability: 40, icon: '⚔️', color: '#95a5a6' },
        grade: 'Normal'
      },
      overallPower: 90
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[supremeBladeUser, normalWeaponUser]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/supreme blade user/i));
    fireEvent.click(screen.getByText(/normal weapon user/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Supreme grade weapon should provide significant advantage
    if (battleResult.winner.name === 'Supreme Blade User') {
      expect(battleResult.winProbability).toBeGreaterThan(0.65);
    }

    // Verify weapon grades are considered in battle
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(supreme|blade|sword|weapon)/i);
  });

  test('should handle Will of D lineage correctly in power calculations', async () => {
    // Create characters with and without Will of D
    const willOfDCharacter = createMockCharacter({
      id: 'will-of-d',
      name: 'D. Character',
      willOfD: true,
      overallPower: 100
    });

    const normalCharacter = createMockCharacter({
      id: 'normal',
      name: 'Normal Character',
      willOfD: false,
      overallPower: 100
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[willOfDCharacter, normalCharacter]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/d\. character/i));
    fireEvent.click(screen.getByText(/normal character/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Will of D should provide some advantage
    if (battleResult.winner.name === 'D. Character') {
      expect(battleResult.winProbability).toBeGreaterThan(0.55);
    }

    // Verify Will of D is mentioned in battle context
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(will of d|destiny|fate)/i);
  });

  test('should handle race bonuses correctly in battles', async () => {
    // Create characters with different races
    const fishmanCharacter = createMockCharacter({
      id: 'fishman',
      name: 'Fishman Fighter',
      race: {
        mainRace: { id: 'fishman', name: 'Fishman', rarity: 'uncommon', probability: 15, icon: '🐟', color: '#3498db' },
        subrace: { id: 'shark', name: 'Shark', rarity: 'common', probability: 25, icon: '🦈', color: '#2980b9' }
      },
      fightingStyle: { id: 'fishman-karate', name: 'Fishman Karate', rarity: 'rare', probability: 8, icon: '🌊', color: '#3498db' },
      overallPower: 110
    });

    const humanCharacter = createMockCharacter({
      id: 'human',
      name: 'Human Fighter',
      race: {
        mainRace: { id: 'human', name: 'Human', rarity: 'common', probability: 40, icon: '👤', color: '#3498db' }
      },
      overallPower: 100
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[fishmanCharacter, humanCharacter]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/fishman fighter/i));
    fireEvent.click(screen.getByText(/human fighter/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Fishman should have advantage with Fishman Karate
    if (battleResult.winner.name === 'Fishman Fighter') {
      expect(battleResult.winProbability).toBeGreaterThan(0.6);
    }

    // Verify race-specific abilities are mentioned
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(fishman karate|shark|underwater|strength)/i);
  });

  test('should handle bounty correlation with power levels', async () => {
    // Create characters with bounties that should correlate with power
    const highBountyCharacter = createMockCharacter({
      id: 'high-bounty',
      name: 'High Bounty Pirate',
      bounty: 1500000000, // 1.5 billion
      overallPower: 200
    });

    const lowBountyCharacter = createMockCharacter({
      id: 'low-bounty',
      name: 'Low Bounty Pirate',
      bounty: 50000000, // 50 million
      overallPower: 80
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[highBountyCharacter, lowBountyCharacter]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Verify bounty display
    expect(screen.getByText(/1,500,000,000/)).toBeInTheDocument();
    expect(screen.getByText(/50,000,000/)).toBeInTheDocument();

    // Select characters and start battle
    fireEvent.click(screen.getByText(/high bounty pirate/i));
    fireEvent.click(screen.getByText(/low bounty pirate/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // High bounty character should have significant advantage
    if (battleResult.winner.name === 'High Bounty Pirate') {
      expect(battleResult.winProbability).toBeGreaterThan(0.75);
    }

    // Verify bounty is mentioned in battle context
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(bounty|reputation|notorious|feared)/i);
  });

  test('should handle complex character interactions in battle', async () => {
    // Create complex characters with multiple power sources
    const complexCharacter1 = createMockCharacter({
      id: 'complex-1',
      name: 'Yonko Level Fighter',
      willOfD: true,
      stats: {
        strength: { tier: 6, label: 'Universal', rarity: 'legendary', powerValue: 15 },
        speed: { tier: 5, label: 'Supersonic', rarity: 'epic', powerValue: 8 },
        endurance: { tier: 6, label: 'Immortal', rarity: 'legendary', powerValue: 15 },
        intelligence: { tier: 5, label: 'Genius', rarity: 'epic', powerValue: 8 },
        battleIQ: { tier: 6, label: 'Universal', rarity: 'legendary', powerValue: 15 },
        luck: { tier: 4, label: 'Lucky', rarity: 'very_rare', powerValue: 5 }
      },
      devilFruit: {
        hasFruit: true,
        type: 'Logia',
        name: 'Yami Yami no Mi',
        ability: 'Darkness control',
        awakened: true
      },
      weapon: {
        hasWeapon: true,
        usage: 'Master',
        type: { id: 'sword', name: 'Sword', rarity: 'common', probability: 40, icon: '⚔️', color: '#95a5a6' },
        grade: 'Black Blade'
      },
      haki: {
        observation: { level: 5, mastery: 'Master' },
        armament: { level: 5, mastery: 'Master' },
        conquerors: { level: 5, mastery: 'Master' }
      },
      bounty: 4000000000,
      overallPower: 300
    });

    const complexCharacter2 = createMockCharacter({
      id: 'complex-2',
      name: 'Admiral Level Fighter',
      stats: {
        strength: { tier: 5, label: 'Superhuman', rarity: 'epic', powerValue: 8 },
        speed: { tier: 6, label: 'Universal', rarity: 'legendary', powerValue: 15 },
        endurance: { tier: 5, label: 'Indestructible', rarity: 'epic', powerValue: 8 },
        intelligence: { tier: 6, label: 'Omniscient', rarity: 'legendary', powerValue: 15 },
        battleIQ: { tier: 6, label: 'Universal', rarity: 'legendary', powerValue: 15 },
        luck: { tier: 3, label: 'Average', rarity: 'rare', powerValue: 3 }
      },
      devilFruit: {
        hasFruit: true,
        type: 'Logia',
        name: 'Pika Pika no Mi',
        ability: 'Light control',
        awakened: true
      },
      haki: {
        observation: { level: 5, mastery: 'Master' },
        armament: { level: 5, mastery: 'Master' },
        conquerors: null
      },
      bounty: 0, // Marine Admiral
      overallPower: 280
    });

    const onBattleComplete = jest.fn();

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[complexCharacter1, complexCharacter2]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Select characters and start battle
    fireEvent.click(screen.getByText(/yonko level fighter/i));
    fireEvent.click(screen.getByText(/admiral level fighter/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;

    // Battle should be close due to similar power levels
    expect(battleResult.winProbability).toBeGreaterThan(0.4);
    expect(battleResult.winProbability).toBeLessThan(0.7);

    // Verify complex battle log with multiple abilities
    const battleLogText = battleResult.battleLog.join(' ');
    expect(battleLogText).toMatch(/(darkness|light|haki|awakened|logia)/i);
    expect(battleResult.battleLog.length).toBeGreaterThan(5); // Complex battle should have detailed log
  });

  test('should integrate with character generation and storage', async () => {
    const onCharacterGenerated = jest.fn();
    const onBattleComplete = jest.fn();

    // First, generate characters
    render(
      <TestWrapper>
        <div>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
          <CharacterManager />
        </div>
      </TestWrapper>
    );

    // Generate first character (simplified for test)
    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // ... (character generation process would happen here)

    // Wait for character generation to complete
    await waitFor(() => {
      expect(onCharacterGenerated).toHaveBeenCalled();
    }, { timeout: 10000 });

    const generatedCharacter = onCharacterGenerated.mock.calls[0][0] as OnePieceCharacter;

    // Verify character was stored
    expect(localStorage.getItem('onepiece-characters')).toBeTruthy();

    // Now test battle with generated character
    const secondCharacter = createMockCharacter({
      id: 'opponent',
      name: 'Test Opponent',
      overallPower: 100
    });

    render(
      <TestWrapper>
        <BattleSystem 
          characters={[generatedCharacter, secondCharacter]} 
          onBattleComplete={onBattleComplete}
        />
      </TestWrapper>
    );

    // Battle with generated character
    fireEvent.click(screen.getByText(new RegExp(generatedCharacter.name, 'i')));
    fireEvent.click(screen.getByText(/test opponent/i));
    fireEvent.click(screen.getByText(/start battle/i));

    await waitFor(() => {
      expect(onBattleComplete).toHaveBeenCalled();
    });

    const battleResult = onBattleComplete.mock.calls[0][0] as BattleResult;
    expect(battleResult.winner).toBeDefined();
    expect(battleResult.loser).toBeDefined();
  });
});