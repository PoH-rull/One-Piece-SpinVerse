// Tests for CharacterManager component
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CharacterManager from '../CharacterManager';
import { OnePieceCharacter } from '../../../types/character';
import { RarityTier } from '../../../types/core';
import * as characterStorage from '../../../utils/characterStorage';

// Mock the character storage utilities
jest.mock('../../../utils/characterStorage');
const mockedCharacterStorage = characterStorage as jest.Mocked<typeof characterStorage>;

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
    strength: { tier: 5, label: 'Superhuman', rarity: RarityTier.EPIC, powerValue: 8 },
    speed: { tier: 4, label: 'Fast', rarity: RarityTier.VERY_RARE, powerValue: 5 },
    endurance: { tier: 6, label: 'Universal', rarity: RarityTier.LEGENDARY, powerValue: 15 },
    intelligence: { tier: 3, label: 'Average', rarity: RarityTier.RARE, powerValue: 3 },
    battleIQ: { tier: 7, label: 'Omniscient', rarity: RarityTier.MYTHIC, powerValue: 30 },
    luck: { tier: 2, label: 'Unlucky', rarity: RarityTier.UNCOMMON, powerValue: 2 }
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
    observation: { level: 3, mastery: 'Advanced' },
    armament: { level: 4, mastery: 'Expert' },
    conquerors: { level: 2, mastery: 'Basic' }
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

// Mock File and FileReader
global.File = class MockFile {
  constructor(public content: string[], public name: string, public options?: any) {}
} as any;

global.FileReader = class MockFileReader {
  result: string | null = null;
  onload: ((event: any) => void) | null = null;
  onerror: ((event: any) => void) | null = null;

  readAsText(file: File) {
    setTimeout(() => {
      this.result = (file as any).content[0];
      if (this.onload) {
        this.onload({ target: { result: this.result } });
      }
    }, 0);
  }
} as any;

// Mock window.confirm
global.confirm = jest.fn();

describe('CharacterManager', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedCharacterStorage.loadCharacterCollection.mockReturnValue([]);
    mockedCharacterStorage.getStorageInfo.mockReturnValue({
      used: 1024,
      available: 5242880,
      percentage: 0.02
    });
  });

  describe('rendering', () => {
    it('should render empty state when no characters', () => {
      render(<CharacterManager />);
      
      expect(screen.getByText('Character Collection')).toBeInTheDocument();
      expect(screen.getByText('No characters saved yet.')).toBeInTheDocument();
      expect(screen.getByText('Import Character')).toBeInTheDocument();
    });

    it('should render character cards when characters exist', () => {
      const characters = [
        createMockCharacter(),
        createMockCharacter({ id: 'test-char-2', name: 'Roronoa Test' })
      ];
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue(characters);

      render(<CharacterManager />);
      
      expect(screen.getByText('Monkey D. Test')).toBeInTheDocument();
      expect(screen.getByText('Roronoa Test')).toBeInTheDocument();
      expect(screen.getByText('Clear All (2)')).toBeInTheDocument();
    });

    it('should display storage information', () => {
      render(<CharacterManager />);
      
      expect(screen.getByText(/Storage:/)).toBeInTheDocument();
      expect(screen.getByText(/1 KB/)).toBeInTheDocument();
      expect(screen.getByText(/0.0%/)).toBeInTheDocument();
    });

    it('should show battle mode instructions when enabled', () => {
      render(<CharacterManager showBattleMode={true} />);
      
      expect(screen.getByText('Select 2 characters to battle: 0/2 selected')).toBeInTheDocument();
    });
  });

  describe('character import', () => {
    it('should import valid character file', async () => {
      const character = createMockCharacter();
      const exportData = {
        character,
        exportedAt: new Date(),
        version: '1.0.0'
      };
      
      mockedCharacterStorage.deserializeCharacterFromImport.mockReturnValue({
        success: true,
        character
      });
      mockedCharacterStorage.addCharacterToCollection.mockReturnValue({ success: true });

      const onCharacterImport = jest.fn();
      render(<CharacterManager onCharacterImport={onCharacterImport} />);
      
      const fileInput = screen.getByRole('button', { name: 'Import Character' }).parentElement?.querySelector('input[type="file"]') as HTMLInputElement;
      
      const file = new File([JSON.stringify(exportData)], 'character.json', { type: 'application/json' });
      fireEvent.change(fileInput, { target: { files: [file] } });

      await waitFor(() => {
        expect(mockedCharacterStorage.deserializeCharacterFromImport).toHaveBeenCalled();
        expect(mockedCharacterStorage.addCharacterToCollection).toHaveBeenCalledWith(character);
        expect(onCharacterImport).toHaveBeenCalledWith(character);
      });

      expect(screen.getByText('Successfully imported Monkey D. Test')).toBeInTheDocument();
    });

    it('should handle import errors', async () => {
      mockedCharacterStorage.deserializeCharacterFromImport.mockReturnValue({
        success: false,
        error: 'Invalid character file'
      });

      render(<CharacterManager />);
      
      const fileInput = screen.getByRole('button', { name: 'Import Character' }).parentElement?.querySelector('input[type="file"]') as HTMLInputElement;
      
      const file = new File(['invalid data'], 'character.json', { type: 'application/json' });
      fireEvent.change(fileInput, { target: { files: [file] } });

      await waitFor(() => {
        expect(screen.getByText('Invalid character file')).toBeInTheDocument();
      });
    });

    it('should handle storage errors during import', async () => {
      const character = createMockCharacter();
      mockedCharacterStorage.deserializeCharacterFromImport.mockReturnValue({
        success: true,
        character
      });
      mockedCharacterStorage.addCharacterToCollection.mockReturnValue({
        success: false,
        error: 'Storage full'
      });

      render(<CharacterManager />);
      
      const fileInput = screen.getByRole('button', { name: 'Import Character' }).parentElement?.querySelector('input[type="file"]') as HTMLInputElement;
      
      const file = new File(['valid data'], 'character.json', { type: 'application/json' });
      fireEvent.change(fileInput, { target: { files: [file] } });

      await waitFor(() => {
        expect(screen.getByText('Storage full')).toBeInTheDocument();
      });
    });
  });

  describe('character export', () => {
    it('should export character when export button clicked', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      mockedCharacterStorage.downloadCharacterSheet.mockImplementation(() => {});

      render(<CharacterManager />);
      
      const exportButton = screen.getByTitle('Export Character');
      fireEvent.click(exportButton);

      expect(mockedCharacterStorage.downloadCharacterSheet).toHaveBeenCalledWith(character);
      expect(screen.getByText('Exported Monkey D. Test successfully')).toBeInTheDocument();
    });

    it('should handle export errors', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      mockedCharacterStorage.downloadCharacterSheet.mockImplementation(() => {
        throw new Error('Export failed');
      });

      render(<CharacterManager />);
      
      const exportButton = screen.getByTitle('Export Character');
      fireEvent.click(exportButton);

      expect(screen.getByText('Failed to export character')).toBeInTheDocument();
    });
  });

  describe('character deletion', () => {
    it('should delete character when confirmed', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      mockedCharacterStorage.removeCharacterFromCollection.mockReturnValue({ success: true });
      (global.confirm as jest.Mock).mockReturnValue(true);

      render(<CharacterManager />);
      
      const deleteButton = screen.getByTitle('Delete Character');
      fireEvent.click(deleteButton);

      expect(global.confirm).toHaveBeenCalledWith('Are you sure you want to delete Monkey D. Test?');
      expect(mockedCharacterStorage.removeCharacterFromCollection).toHaveBeenCalledWith('test-char-1');
      expect(screen.getByText('Deleted Monkey D. Test')).toBeInTheDocument();
    });

    it('should not delete character when cancelled', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      (global.confirm as jest.Mock).mockReturnValue(false);

      render(<CharacterManager />);
      
      const deleteButton = screen.getByTitle('Delete Character');
      fireEvent.click(deleteButton);

      expect(mockedCharacterStorage.removeCharacterFromCollection).not.toHaveBeenCalled();
    });

    it('should handle deletion errors', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      mockedCharacterStorage.removeCharacterFromCollection.mockReturnValue({
        success: false,
        error: 'Deletion failed'
      });
      (global.confirm as jest.Mock).mockReturnValue(true);

      render(<CharacterManager />);
      
      const deleteButton = screen.getByTitle('Delete Character');
      fireEvent.click(deleteButton);

      expect(screen.getByText('Deletion failed')).toBeInTheDocument();
    });
  });

  describe('clear all characters', () => {
    it('should clear all characters when confirmed', () => {
      const characters = [
        createMockCharacter(),
        createMockCharacter({ id: 'test-char-2', name: 'Test 2' })
      ];
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue(characters);
      mockedCharacterStorage.clearCharacterCollection.mockReturnValue({ success: true });
      (global.confirm as jest.Mock).mockReturnValue(true);

      render(<CharacterManager />);
      
      const clearButton = screen.getByText('Clear All (2)');
      fireEvent.click(clearButton);

      expect(global.confirm).toHaveBeenCalledWith('Are you sure you want to delete all 2 characters? This cannot be undone.');
      expect(mockedCharacterStorage.clearCharacterCollection).toHaveBeenCalled();
      expect(screen.getByText('Cleared all characters')).toBeInTheDocument();
    });

    it('should not clear characters when cancelled', () => {
      const characters = [createMockCharacter()];
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue(characters);
      (global.confirm as jest.Mock).mockReturnValue(false);

      render(<CharacterManager />);
      
      const clearButton = screen.getByText('Clear All (1)');
      fireEvent.click(clearButton);

      expect(mockedCharacterStorage.clearCharacterCollection).not.toHaveBeenCalled();
    });
  });

  describe('character selection', () => {
    it('should call onCharacterSelect when character clicked in normal mode', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      const onCharacterSelect = jest.fn();

      render(<CharacterManager onCharacterSelect={onCharacterSelect} />);
      
      const characterCard = screen.getByText('Monkey D. Test').closest('.characterCard');
      fireEvent.click(characterCard!);

      expect(onCharacterSelect).toHaveBeenCalledWith(character);
    });

    it('should handle character selection in battle mode', () => {
      const characters = [
        createMockCharacter(),
        createMockCharacter({ id: 'test-char-2', name: 'Test 2' })
      ];
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue(characters);

      render(<CharacterManager showBattleMode={true} />);
      
      const firstCard = screen.getByText('Monkey D. Test').closest('.characterCard');
      const secondCard = screen.getByText('Test 2').closest('.characterCard');
      
      fireEvent.click(firstCard!);
      expect(screen.getByText('Select 2 characters to battle: 1/2 selected')).toBeInTheDocument();
      
      fireEvent.click(secondCard!);
      expect(screen.getByText('Select 2 characters to battle: 2/2 selected')).toBeInTheDocument();
      expect(screen.getByText('Start Battle')).toBeInTheDocument();
    });

    it('should deselect character when clicked again in battle mode', () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);

      render(<CharacterManager showBattleMode={true} />);
      
      const characterCard = screen.getByText('Monkey D. Test').closest('.characterCard');
      
      fireEvent.click(characterCard!);
      expect(screen.getByText('Select 2 characters to battle: 1/2 selected')).toBeInTheDocument();
      
      fireEvent.click(characterCard!);
      expect(screen.getByText('Select 2 characters to battle: 0/2 selected')).toBeInTheDocument();
    });
  });

  describe('message handling', () => {
    it('should close error messages', () => {
      mockedCharacterStorage.deserializeCharacterFromImport.mockReturnValue({
        success: false,
        error: 'Test error'
      });

      render(<CharacterManager />);
      
      const fileInput = screen.getByRole('button', { name: 'Import Character' }).parentElement?.querySelector('input[type="file"]') as HTMLInputElement;
      const file = new File(['invalid'], 'test.json', { type: 'application/json' });
      fireEvent.change(fileInput, { target: { files: [file] } });

      waitFor(() => {
        const closeButton = screen.getByText('×');
        fireEvent.click(closeButton);
        expect(screen.queryByText('Test error')).not.toBeInTheDocument();
      });
    });

    it('should close success messages', async () => {
      const character = createMockCharacter();
      mockedCharacterStorage.loadCharacterCollection.mockReturnValue([character]);
      mockedCharacterStorage.downloadCharacterSheet.mockImplementation(() => {});

      render(<CharacterManager />);
      
      const exportButton = screen.getByTitle('Export Character');
      fireEvent.click(exportButton);

      const closeButton = screen.getByText('×');
      fireEvent.click(closeButton);
      
      expect(screen.queryByText('Exported Monkey D. Test successfully')).not.toBeInTheDocument();
    });
  });
});