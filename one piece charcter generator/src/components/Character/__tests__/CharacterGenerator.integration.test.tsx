// Integration tests for complete One Piece character generation flow
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CharacterGenerator from '../CharacterGenerator';
import LuckModifierContext from '../../../contexts/LuckModifierContext';
import { LUCK_MODIFIERS } from '../../../data/luckModifiers';
import { calculateBounty } from '../../../utils/bountyCalculation';
import { calculateOverallPower } from '../../../utils/powerCalculation';
import { generatePirateName } from '../../../utils/nameGeneration';

// Mock the wheel component to return predictable results
jest.mock('../../Wheel/WheelComponent', () => ({
  WheelComponent: ({ onSpinComplete, items, wheelId }: any) => {
    // Return first item for predictable testing
    const handleSpin = () => onSpinComplete(items[0]);
    
    return (
      <div data-testid={`wheel-${wheelId}`}>
        <button onClick={handleSpin} data-testid={`spin-${wheelId}`}>
          Spin {wheelId}
        </button>
        <div data-testid={`wheel-items-${wheelId}`}>
          {items.map((item: any) => (
            <div key={item.id}>{item.name}</div>
          ))}
        </div>
      </div>
    );
  }
}));

// Mock utility functions
jest.mock('../../../utils/conditionalWheels', () => ({
  handleConditionalWheels: jest.fn().mockResolvedValue([])
}));

jest.mock('../../../utils/bountyCalculation');
jest.mock('../../../utils/powerCalculation');
jest.mock('../../../utils/nameGeneration');

const mockCalculateBounty = calculateBounty as jest.MockedFunction<typeof calculateBounty>;
const mockCalculateOverallPower = calculateOverallPower as jest.MockedFunction<typeof calculateOverallPower>;
const mockGeneratePirateName = generatePirateName as jest.MockedFunction<typeof generatePirateName>;

const mockLuckContext = {
  currentModifier: LUCK_MODIFIERS[0], // Normal luck
  setLuckModifier: jest.fn()
};

const renderWithContext = (component: React.ReactElement) => {
  return render(
    <LuckModifierContext.Provider value={mockLuckContext}>
      {component}
    </LuckModifierContext.Provider>
  );
};

describe('CharacterGenerator Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    
    // Setup default mock returns
    mockCalculateBounty.mockReturnValue({
      baseBounty: 1000,
      statMultiplier: 100,
      devilFruitBonus: 1,
      hakiBonus: 1,
      raceBonus: 1,
      allegianceModifier: 1,
      finalBounty: 100000
    });
    
    mockCalculateOverallPower.mockReturnValue({
      totalPower: 50,
      statsPower: 18,
      abilitiesPower: 20,
      rarityBonus: 12,
      breakdown: {
        baseStats: 18,
        devilFruit: 0,
        haki: 0,
        race: 1,
        weapon: 0,
        fightingStyle: 1,
        willOfD: 0
      }
    });
    
    mockGeneratePirateName.mockReturnValue({
      fullName: 'Test D. Pirate',
      firstName: 'Test',
      lastName: 'D. Pirate',
      epithet: 'Storm',
      title: 'Captain'
    });
  });

  test('completes full character generation flow', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Verify initial state
    expect(screen.getByText('One Piece Character Generator')).toBeInTheDocument();
    expect(screen.getByText('Step 1 of 19: Race')).toBeInTheDocument();
    
    // Complete all 19 steps
    const steps = [
      'race', 'birthplace', 'will_of_d', 'strength', 'speed', 'endurance',
      'intelligence', 'battle_iq', 'luck', 'devil_fruit', 'weapon',
      'fighting_style', 'observation_haki', 'armament_haki', 'conquerors_haki',
      'crew_role', 'allegiance', 'goal', 'personality'
    ];
    
    for (let i = 0; i < steps.length; i++) {
      const stepName = steps[i];
      const spinButton = screen.getByTestId(`spin-${stepName}`);
      
      fireEvent.click(spinButton);
      
      // Wait for step progression (except last step)
      if (i < steps.length - 1) {
        await waitFor(() => {
          expect(screen.getByText(`Step ${i + 2} of 19:`)).toBeInTheDocument();
        });
      }
    }
    
    // Wait for character generation to complete
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 10000 });
    
    // Verify character sheet is displayed
    expect(screen.getByText('Test D. Pirate')).toBeInTheDocument();
    expect(mockCalculateBounty).toHaveBeenCalled();
    expect(mockCalculateOverallPower).toHaveBeenCalled();
  });

  test('displays progress correctly throughout generation', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Check initial progress
    const progressBar = document.querySelector('[class*="progressFill"]') as HTMLElement;
    expect(progressBar).toHaveStyle('width: 0%');
    
    // Complete first step
    const raceSpinButton = screen.getByTestId('spin-race');
    fireEvent.click(raceSpinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Step 2 of 19: Birthplace')).toBeInTheDocument();
    });
    
    // Progress should update
    expect(progressBar).toHaveStyle('width: 5.263157894736842%'); // 1/19 * 100
  });

  test('shows completed results as generation progresses', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Complete first step
    const raceSpinButton = screen.getByTestId('spin-race');
    fireEvent.click(raceSpinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Results So Far:')).toBeInTheDocument();
      expect(screen.getByText('Race:')).toBeInTheDocument();
    });
    
    // Complete second step
    const birthplaceSpinButton = screen.getByTestId('spin-birthplace');
    fireEvent.click(birthplaceSpinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Birthplace:')).toBeInTheDocument();
    });
  });

  test('handles custom name input', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Enter custom name
    const nameInput = screen.getByLabelText('Custom Name (optional):');
    fireEvent.change(nameInput, { target: { value: 'Custom Pirate Name' } });
    
    // Complete all steps
    const steps = [
      'race', 'birthplace', 'will_of_d', 'strength', 'speed', 'endurance',
      'intelligence', 'battle_iq', 'luck', 'devil_fruit', 'weapon',
      'fighting_style', 'observation_haki', 'armament_haki', 'conquerors_haki',
      'crew_role', 'allegiance', 'goal', 'personality'
    ];
    
    for (const stepName of steps) {
      const spinButton = screen.getByTestId(`spin-${stepName}`);
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character generation
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 10000 });
    
    // Should use custom name instead of generated name
    expect(screen.getByText('Custom Pirate Name')).toBeInTheDocument();
    expect(screen.queryByText('Test D. Pirate')).not.toBeInTheDocument();
  });

  test('allows resetting and starting new generation', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Complete a few steps
    const raceSpinButton = screen.getByTestId('spin-race');
    fireEvent.click(raceSpinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Step 2 of 19: Birthplace')).toBeInTheDocument();
    });
    
    const birthplaceSpinButton = screen.getByTestId('spin-birthplace');
    fireEvent.click(birthplaceSpinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Step 3 of 19: Will of D.')).toBeInTheDocument();
    });
    
    // Complete all remaining steps quickly
    const remainingSteps = [
      'will_of_d', 'strength', 'speed', 'endurance', 'intelligence', 'battle_iq',
      'luck', 'devil_fruit', 'weapon', 'fighting_style', 'observation_haki',
      'armament_haki', 'conquerors_haki', 'crew_role', 'allegiance', 'goal', 'personality'
    ];
    
    for (const stepName of remainingSteps) {
      const spinButton = screen.getByTestId(`spin-${stepName}`);
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character generation
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 10000 });
    
    // Click reset button
    const resetButton = screen.getByText('Generate New Character');
    fireEvent.click(resetButton);
    
    // Should return to initial state
    expect(screen.getByText('Step 1 of 19: Race')).toBeInTheDocument();
    expect(screen.queryByText('Character Generated!')).not.toBeInTheDocument();
  });

  test('displays character sheet with all sections', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Complete all steps
    const steps = [
      'race', 'birthplace', 'will_of_d', 'strength', 'speed', 'endurance',
      'intelligence', 'battle_iq', 'luck', 'devil_fruit', 'weapon',
      'fighting_style', 'observation_haki', 'armament_haki', 'conquerors_haki',
      'crew_role', 'allegiance', 'goal', 'personality'
    ];
    
    for (const stepName of steps) {
      const spinButton = screen.getByTestId(`spin-${stepName}`);
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character generation
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 10000 });
    
    // Verify all character sheet sections
    expect(screen.getByText('Stats')).toBeInTheDocument();
    expect(screen.getByText('Abilities')).toBeInTheDocument();
    expect(screen.getByText('Background')).toBeInTheDocument();
    expect(screen.getByText('Haki')).toBeInTheDocument();
    
    // Verify specific fields
    expect(screen.getByText(/Race:/)).toBeInTheDocument();
    expect(screen.getByText(/Birthplace:/)).toBeInTheDocument();
    expect(screen.getByText(/Will of D\.:/)).toBeInTheDocument();
    expect(screen.getByText(/Bounty:/)).toBeInTheDocument();
    expect(screen.getByText(/Overall Power:/)).toBeInTheDocument();
    expect(screen.getByText(/Devil Fruit:/)).toBeInTheDocument();
    expect(screen.getByText(/Weapon:/)).toBeInTheDocument();
    expect(screen.getByText(/Fighting Style:/)).toBeInTheDocument();
    expect(screen.getByText(/Crew Role:/)).toBeInTheDocument();
    expect(screen.getByText(/Allegiance:/)).toBeInTheDocument();
    expect(screen.getByText(/Goal\/Dream:/)).toBeInTheDocument();
    expect(screen.getByText(/Personality:/)).toBeInTheDocument();
  });

  test('provides download functionality', async () => {
    // Mock URL.createObjectURL and document.createElement
    const mockCreateElement = jest.spyOn(document, 'createElement');
    const mockClick = jest.fn();
    const mockSetAttribute = jest.fn();
    
    mockCreateElement.mockReturnValue({
      setAttribute: mockSetAttribute,
      click: mockClick
    } as any);
    
    renderWithContext(<CharacterGenerator />);
    
    // Complete all steps
    const steps = [
      'race', 'birthplace', 'will_of_d', 'strength', 'speed', 'endurance',
      'intelligence', 'battle_iq', 'luck', 'devil_fruit', 'weapon',
      'fighting_style', 'observation_haki', 'armament_haki', 'conquerors_haki',
      'crew_role', 'allegiance', 'goal', 'personality'
    ];
    
    for (const stepName of steps) {
      const spinButton = screen.getByTestId(`spin-${stepName}`);
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character generation
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 10000 });
    
    // Click download button
    const downloadButton = screen.getByText('Download Character Sheet');
    fireEvent.click(downloadButton);
    
    // Verify download was triggered
    expect(mockCreateElement).toHaveBeenCalledWith('a');
    expect(mockSetAttribute).toHaveBeenCalledWith('href', expect.stringContaining('data:application/json'));
    expect(mockSetAttribute).toHaveBeenCalledWith('download', expect.stringContaining('.json'));
    expect(mockClick).toHaveBeenCalled();
    
    mockCreateElement.mockRestore();
  });
});