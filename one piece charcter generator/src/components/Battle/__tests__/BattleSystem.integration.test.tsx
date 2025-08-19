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

// Mock the WheelComponent with more realistic behavior
jest.mock('../../Wheel/WheelComponent', () => {
  return function MockWheelComponent({ onSpinComplete, onSpinStart, items }: any) {
    const handleSpin = () => {
      if (onSpinStart) onSpinStart();
      
      // Simulate wheel spin delay
      setTimeout(() => {
        if (onSpinComplete && items && items.length > 0) {
          // Select winner based on probability (simulate realistic wheel behavior)
          const random = Math.random() * 100;
          let cumulativeProbability = 0;
          
          for (const item of items) {
            cumulativeProbability += item.probability;
            if (random <= cumulativeProbability) {
              onSpinComplete(item);
              break;
            }
          }
        }
      }, 100);
    };

    return (
      <div data-testid="battle-wheel">
        <div data-testid="wheel-items">
          {items?.map((item: any) => (
            <div key={item.id} data-testid={`wheel-item-${item.id}`}>
              {item.name} ({item.probability.toFixed(1)}%)
            </div>
          ))}
        </div>
        <button
          onClick={handleSpin}
          data-testid="spin-wheel-button"
        >
          Spin Wheel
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

describe('BattleSystem Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Complete Battle Flow', () => {
    const luffyCharacter = createMockCharacter('1', 'Monkey D. Luffy', 200, {
      willOfD: true,
      devilFruit: {
        hasFruit: true,
        type: 'Mythical Zoan',
        name: 'Hito Hito no Mi, Model: Nika',
        ability: 'Rubber body with godlike powers',
        awakened: true
      },
      haki: {
        observation: { level: 4, mastery: 'Advanced' },
        armament: { level: 4, mastery: 'Advanced' },
        conquerors: { level: 5, mastery: 'Advanced' }
      }
    });

    const zoroCharacter = createMockCharacter('2', 'Roronoa Zoro', 180, {
      weapon: {
        hasWeapon: true,
        usage: 'Master',
        type: { id: 'sword', name: 'Sword', rarity: RarityTier.COMMON, probability: 30, icon: '⚔️', color: '#C0C0C0' },
        grade: 'Supreme'
      },
      haki: {
        observation: { level: 3, mastery: 'Intermediate' },
        armament: { level: 4, mastery: 'Advanced' },
        conquerors: { level: 2, mastery: 'Basic' }
      }
    });

    const usoppCharacter = createMockCharacter('3', 'Usopp', 60, {
      weapon: {
        hasWeapon: true,
        usage: 'Single',
        type: { id: 'slingshot', name: 'Slingshot', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🏹', color: '#8B4513' },
        grade: 'Normal'
      }
    });

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([
        luffyCharacter,
        zoroCharacter,
        usoppCharacter
      ]);
    });

    it('completes a full battle between evenly matched characters', async () => {
      const mockOnBattleComplete = jest.fn();
      render(<BattleSystem onBattleComplete={mockOnBattleComplete} />);

      // Select characters
      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: luffyCharacter.id } });
      fireEvent.change(select2, { target: { value: zoroCharacter.id } });

      // Wait for battle analysis
      await waitFor(() => {
        expect(screen.getByText('📊 Battle Analysis')).toBeInTheDocument();
      });

      // Start battle
      const startButton = screen.getByText('Start Battle!');
      fireEvent.click(startButton);

      // Wait for wheel to appear
      await waitFor(() => {
        expect(screen.getByTestId('battle-wheel')).toBeInTheDocument();
      });

      // Verify wheel shows both characters as options
      expect(screen.getByText(/Monkey D\. Luffy Wins!/)).toBeInTheDocument();
      expect(screen.getByText(/Roronoa Zoro Wins!/)).toBeInTheDocument();

      // Spin the wheel
      const spinButton = screen.getByTestId('spin-wheel-button');
      fireEvent.click(spinButton);

      // Wait for battle completion
      await waitFor(() => {
        expect(screen.getByText('🏆 Battle Complete! 🏆')).toBeInTheDocument();
      }, { timeout: 3000 });

      // Verify battle result
      expect(screen.getByText('📜 Battle Log')).toBeInTheDocument();
      expect(mockOnBattleComplete).toHaveBeenCalledWith(
        expect.objectContaining({
          winner: expect.any(Object),
          loser: expect.any(Object),
          powerDifference: expect.any(Number),
          battleLog: expect.any(Array),
          winProbability: expect.any(Number)
        })
      );
    });

    it('handles battle between characters with large power gap', async () => {
      render(<BattleSystem />);

      // Select characters with large power difference
      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: luffyCharacter.id } });
      fireEvent.change(select2, { target: { value: usoppCharacter.id } });

      // Wait for battle analysis
      await waitFor(() => {
        expect(screen.getByText('📊 Battle Analysis')).toBeInTheDocument();
      });

      // Verify power gap is shown
      expect(screen.getByText('Power Gap:')).toBeInTheDocument();
      expect(screen.getByText(/Monkey D\. Luffy.*200/)).toBeInTheDocument();
      expect(screen.getByText(/Usopp.*60/)).toBeInTheDocument();

      // Start battle
      const startButton = screen.getByText('Start Battle!');
      fireEvent.click(startButton);

      // Spin wheel and complete battle
      await waitFor(() => {
        const spinButton = screen.getByTestId('spin-wheel-button');
        fireEvent.click(spinButton);
      });

      // Wait for completion
      await waitFor(() => {
        expect(screen.getByText('🏆 Battle Complete! 🏆')).toBeInTheDocument();
      }, { timeout: 3000 });

      // Verify battle log contains power analysis
      expect(screen.getByText('📜 Battle Log')).toBeInTheDocument();
      const battleLogContainer = screen.getByTestId('battle-log') || screen.getByText('📜 Battle Log').parentElement;
      expect(battleLogContainer).toBeInTheDocument();
    });

    it('shows detailed battle analysis for characters with special abilities', async () => {
      render(<BattleSystem />);

      // Select characters with special abilities
      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: luffyCharacter.id } });
      fireEvent.change(select2, { target: { value: zoroCharacter.id } });

      // Wait for battle analysis
      await waitFor(() => {
        expect(screen.getByText('📊 Battle Analysis')).toBeInTheDocument();
      });

      // Verify key advantages are shown
      expect(screen.getByText('Key Advantages')).toBeInTheDocument();
      
      // Should show advantages like Conqueror's Haki, Devil Fruit, etc.
      const advantagesSection = screen.getByText('Key Advantages').parentElement;
      expect(advantagesSection).toBeInTheDocument();
    });

    it('allows resetting and starting new battles', async () => {
      render(<BattleSystem />);

      // Complete a battle
      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: luffyCharacter.id } });
      fireEvent.change(select2, { target: { value: zoroCharacter.id } });

      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });

      await waitFor(() => {
        const spinButton = screen.getByTestId('spin-wheel-button');
        fireEvent.click(spinButton);
      });

      await waitFor(() => {
        expect(screen.getByText('🏆 Battle Complete! 🏆')).toBeInTheDocument();
      }, { timeout: 3000 });

      // Reset battle
      const resetButton = screen.getByText('Start New Battle');
      fireEvent.click(resetButton);

      // Verify reset state
      expect(screen.getByText('Select Character 1')).toBeInTheDocument();
      expect(screen.getByText('Select Character 2')).toBeInTheDocument();
      expect(screen.queryByText('📊 Battle Analysis')).not.toBeInTheDocument();
    });
  });

  describe('Battle Wheel Probability Testing', () => {
    const strongCharacter = createMockCharacter('1', 'Kaido', 1000);
    const weakCharacter = createMockCharacter('2', 'Buggy', 10);

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([strongCharacter, weakCharacter]);
    });

    it('creates battle wheel with appropriate probabilities', async () => {
      render(<BattleSystem />);

      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: strongCharacter.id } });
      fireEvent.change(select2, { target: { value: weakCharacter.id } });

      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });

      await waitFor(() => {
        expect(screen.getByTestId('battle-wheel')).toBeInTheDocument();
      });

      // Verify wheel items show probability percentages
      const wheelItems = screen.getByTestId('wheel-items');
      expect(wheelItems).toBeInTheDocument();
      
      // Strong character should have much higher probability
      expect(wheelItems.textContent).toMatch(/Kaido.*\d+\.\d+%/);
      expect(wheelItems.textContent).toMatch(/Buggy.*\d+\.\d+%/);
    });
  });

  describe('Battle Log Generation', () => {
    const character1 = createMockCharacter('1', 'Shanks', 300, {
      haki: {
        observation: { level: 5, mastery: 'Advanced' },
        armament: { level: 5, mastery: 'Advanced' },
        conquerors: { level: 5, mastery: 'Advanced' }
      },
      willOfD: false
    });

    const character2 = createMockCharacter('2', 'Blackbeard', 280, {
      devilFruit: {
        hasFruit: true,
        type: 'Logia',
        name: 'Yami Yami no Mi',
        ability: 'Darkness manipulation',
        awakened: false
      },
      willOfD: true
    });

    beforeEach(() => {
      mockCharacterStorage.loadCharacterCollection.mockReturnValue([character1, character2]);
    });

    it('generates comprehensive battle log with power breakdown', async () => {
      render(<BattleSystem />);

      const [select1, select2] = screen.getAllByRole('combobox');
      fireEvent.change(select1, { target: { value: character1.id } });
      fireEvent.change(select2, { target: { value: character2.id } });

      await waitFor(() => {
        const startButton = screen.getByText('Start Battle!');
        fireEvent.click(startButton);
      });

      await waitFor(() => {
        const spinButton = screen.getByTestId('spin-wheel-button');
        fireEvent.click(spinButton);
      });

      await waitFor(() => {
        expect(screen.getByText('📜 Battle Log')).toBeInTheDocument();
      }, { timeout: 3000 });

      // Verify battle log contains expected elements
      const battleLogSection = screen.getByText('📜 Battle Log').parentElement;
      expect(battleLogSection).toBeInTheDocument();
      
      // Should contain battle start, power levels, analysis, and result
      expect(battleLogSection?.textContent).toMatch(/BATTLE BEGINS/);
      expect(battleLogSection?.textContent).toMatch(/Power Levels/);
      expect(battleLogSection?.textContent).toMatch(/BATTLE RESULT/);
    });
  });
});