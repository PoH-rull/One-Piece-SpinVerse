import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import BattleSystem from '../BattleSystem';
import { OnePieceCharacter } from '../../../types/character';
import { RarityTier } from '../../../types/core';
import * as characterStorage from '../../../utils/characterStorage';

// Mock the character storage module
jest.mock('../../../utils/characterStorage');
const mockCharacterStorage = characterStorage as jest.Mocked<typeof characterStorage>;

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  useAnimation: () => ({
    start: jest.fn().mockResolvedValue(undefined),
  }),
}));

// Mock the WheelComponent
jest.mock('../../Wheel/WheelComponent', () => {
  return function MockWheelComponent({ onSpinComplete, items }: any) {
    return (
      <div data-testid="battle-wheel">
        <button
          onClick={() => onSpinComplete && onSpinComplete(items[0])}
          data-testid="mock-spin-button"
        >
          Mock Spin
        </button>
      </div>
    );
  };
});

const createMockCharacter = (
  id: string,
  name: string,
  overallPower: number,
  overrides: Partial<OnePieceCharacter> = {}
): OnePieceCharacter => ({
  id,
  name,
  race: {
    mainRace: { id: 'human', name: 'Human', rarity: RarityTier.COMMON, probability: 40, icon: '👤', color: '#8B8B8B' }
  },
  birthplace: { id: 'east_blue', name: 'East Blue', rarity: RarityTier.COMMON, probability: 25, icon: '🌊', color: '#2196F3' },
  willOfD: false,
  stats: {
    strength: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    speed: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    endurance: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    battleIQ: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    luck: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 }
  },
  fightingStyle: { id: 'brawler', name: 'Brawler', rarity: RarityTier.COMMON, probability: 20, icon: '👊', color: '#8B8B8B' },
  haki: {
    observation: { level: 1, mastery: 'Basic' },
    armament: { level: 1, mastery: 'Basic' },
    conquerors: null
  },
  bounty: 50000000,
  crewRole: { id: 'captain', name: 'Captain', rarity: RarityTier.RARE, probability: 10, icon: '👑', color: '#FFD700' },
  allegiance: { id: 'pirate', name: 'Pirate', rarity: RarityTier.COMMON, probability: 30, icon: '🏴‍☠️', color: '#000000' },
  goal: { id: 'treasure', name: 'Find Treasure', rarity: RarityTier.COMMON, probability: 20, icon: '💰', color: '#FFD700' },
  personality: { id: 'brave', name: 'Brave', rarity: RarityTier.COMMON, probability: 15, icon: '🦁', color: '#FFA500' },
  overallPower,
  createdAt: new Date(),
  ...overrides
});

describe('BattleSystem', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Empty State', () => {
    it('shows empty state when no characters are available', () => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([]);
      
      render(<BattleSystem />);
      
      expect(screen.getByText('No Characters Available')).toBeInTheDocument();
      expect(screen.getByText('You need at least 2 characters to start a battle.')).toBeInTheDocument();
    });

    it('shows need more characters state when only one character is available', () => {
      const character = createMockCharacter('1', 'Luffy', 100);
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      
      render(<BattleSystem />);
      
      expect(screen.getByText('Need More Characters')).toBeInTheDocument();
      expect(screen.getByText('You have 1 character(s), but need at least 2 to battle.')).toBeInTheDocument();
    });
  });

  describe('Character Selection', () => {
    const character1 = createMockCharacter('1', 'Luffy', 150);
    const character2 = createMockCharacter('2', 'Zoro', 140);
    const character3 = createMockCharacter('3', 'Sanji', 130);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2, character3]);
    });

    it('renders character selection interface with multiple characters', () => {
      render(<BattleSystem />);
      
      expect(screen.getByText('⚔️ One Piece Battle Arena ⚔️')).toBeInTheDocument();
      expect(screen.getByText('Fighter 1')).toBeInTheDocument();
      expect(screen.getByText('Fighter 2')).toBeInTheDocument();
      
      // Check that character options are available
      const selects = screen.getAllByRole('combobox');
      expect(selects).toHaveLength(2);
    });

    it('allows selecting characters for battle', () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      // Select first character
      fireEvent.change(select1, { target: { value: character1.id } });
      expect(screen.getByText(character1.name)).toBeInTheDocument();
      
      // Select second character
      fireEvent.change(select2, { target: { value: character2.id } });
      expect(screen.getByText(character2.name)).toBeInTheDocument();
    });

    it('prevents selecting the same character for both fighters', () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      // Select first character
      fireEvent.change(select1, { target: { value: character1.id } });
      
      // Check that the same character is disabled in second select
      const option = select2.querySelector(`option[value="${character1.id}"]`) as HTMLOptionElement;
      expect(option?.disabled).toBe(true);
    });

    it('displays character information when selected', () => {
      render(<BattleSystem />);
      
      const [select1] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      
      expect(screen.getByText(`Power Level: ${character1.overallPower}`)).toBeInTheDocument();
      expect(screen.getByText(`Bounty: ${character1.bounty.toLocaleString()} Berry`)).toBeInTheDocument();
      expect(screen.getByText(`Race: ${character1.race.mainRace.name}`)).toBeInTheDocument();
    });
  });

  describe('Battle Analysis', () => {
    const strongCharacter = createMockCharacter('1', 'Kaido', 800, {
      haki: {
        observation: { level: 5, mastery: 'Advanced' },
        armament: { level: 5, mastery: 'Advanced' },
        conquerors: { level: 5, mastery: 'Advanced' }
      }
    });
    const weakCharacter = createMockCharacter('2', 'Usopp', 50);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([strongCharacter, weakCharacter]);
    });

    it('shows battle analysis when both characters are selected', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: strongCharacter.id } });
      fireEvent.change(select2, { target: { value: weakCharacter.id } });
      
      await waitFor(() => {
        expect(screen.getByText('📊 Battle Analysis')).toBeInTheDocument();
        expect(screen.getByText('Power Comparison')).toBeInTheDocument();
        expect(screen.getByText('Win Probability')).toBeInTheDocument();
      });
    });

    it('shows start battle button when analysis is complete', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: strongCharacter.id } });
      fireEvent.change(select2, { target: { value: weakCharacter.id } });
      
      await waitFor(() => {
        expect(screen.getByText('Start Battle!')).toBeInTheDocument();
      });
    });

    it('displays key advantages for stronger character', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: strongCharacter.id } });
      fireEvent.change(select2, { target: { value: weakCharacter.id } });
      
      await waitFor(() => {
        expect(screen.getByText('Key Advantages')).toBeInTheDocument();
        expect(screen.getByText("Conqueror's Haki")).toBeInTheDocument();
      });
    });
  });

  describe('Battle Wheel', () => {
    const character1 = createMockCharacter('1', 'Luffy', 150);
    const character2 = createMockCharacter('2', 'Zoro', 140);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2]);
    });

    it('shows battle wheel when start battle is clicked', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });
      
      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });
      
      expect(screen.getByTestId('battle-wheel')).toBeInTheDocument();
      expect(screen.getByText('🎯 Battle Resolution Wheel')).toBeInTheDocument();
    });

    it('completes battle when wheel spin finishes', async () => {
      const mockOnBattleComplete = jest.fn();
      render(<BattleSystem onBattleComplete={mockOnBattleComplete} />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });
      
      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });
      
      // Simulate wheel spin completion
      const mockSpinButton = screen.getByTestId('mock-spin-button');
      fireEvent.click(mockSpinButton);
      
      await waitFor(() => {
        expect(screen.getByText('🏆 Battle Complete! 🏆')).toBeInTheDocument();
        expect(mockOnBattleComplete).toHaveBeenCalled();
      });
    });
  });

  describe('Battle Results', () => {
    const character1 = createMockCharacter('1', 'Luffy', 150);
    const character2 = createMockCharacter('2', 'Zoro', 140);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2]);
    });

    it('displays battle results with winner and battle log', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });
      
      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });
      
      // Complete the battle
      const mockSpinButton = screen.getByTestId('mock-spin-button');
      fireEvent.click(mockSpinButton);
      
      await waitFor(() => {
        expect(screen.getByText('🏆 Battle Complete! 🏆')).toBeInTheDocument();
        expect(screen.getByText('📜 Battle Log')).toBeInTheDocument();
        expect(screen.getByText('Start New Battle')).toBeInTheDocument();
      });
    });

    it('allows starting a new battle after completion', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });
      
      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });
      
      // Complete the battle
      const mockSpinButton = screen.getByTestId('mock-spin-button');
      fireEvent.click(mockSpinButton);
      
      await waitFor(() => {
        const newBattleButton = screen.getByText('Start New Battle');
        fireEvent.click(newBattleButton);
      });
      
      // Should reset to initial state
      expect(screen.getByText('Select Character 1')).toBeInTheDocument();
      expect(screen.getByText('Select Character 2')).toBeInTheDocument();
    });
  });

  describe('Reset Functionality', () => {
    const character1 = createMockCharacter('1', 'Luffy', 150);
    const character2 = createMockCharacter('2', 'Zoro', 140);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2]);
    });

    it('resets battle when reset button is clicked', async () => {
      render(<BattleSystem />);
      
      const [select1, select2] = screen.getAllByRole('combobox');
      
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });
      
      await waitFor(() => {
        const resetButton = screen.getByText('Reset Battle');
        fireEvent.click(resetButton);
      });
      
      // Should reset selections
      expect(screen.getByDisplayValue('')).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    const character1 = createMockCharacter('1', 'Luffy', 150);
    const character2 = createMockCharacter('2', 'Zoro', 140);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2]);
    });

    it('renders properly on mobile viewport', () => {
      // Mock mobile viewport
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 480,
      });

      render(<BattleSystem />);
      
      expect(screen.getByText('⚔️ One Piece Battle Arena ⚔️')).toBeInTheDocument();
      expect(screen.getByText('Fighter 1')).toBeInTheDocument();
      expect(screen.getByText('Fighter 2')).toBeInTheDocument();
    });
  });
});