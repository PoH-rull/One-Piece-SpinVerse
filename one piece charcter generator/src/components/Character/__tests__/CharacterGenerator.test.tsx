// Tests for OnePieceCharacterGenerator component
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CharacterGenerator from '../CharacterGenerator';
import { LuckModifierContext } from '../../../contexts/LuckModifierContext';
import { luckModifiers } from '../../../data/luckModifiers';

// Mock the wheel component
jest.mock('../../Wheel/WheelComponent', () => ({
  WheelComponent: ({ onSpinComplete, items }: any) => (
    <div data-testid="wheel-component">
      <button 
        onClick={() => onSpinComplete(items[0])}
        data-testid="spin-button"
      >
        Spin Wheel
      </button>
    </div>
  )
}));

// Mock utility functions
jest.mock('../../../utils/conditionalWheels', () => ({
  handleConditionalWheels: jest.fn().mockResolvedValue([])
}));

const mockLuckContext = {
  currentModifier: luckModifiers[0], // Normal luck
  setLuckModifier: jest.fn()
};

const renderWithContext = (component: React.ReactElement) => {
  return render(
    <LuckModifierContext.Provider value={mockLuckContext}>
      {component}
    </LuckModifierContext.Provider>
  );
};

describe('CharacterGenerator', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders initial generation screen', () => {
    renderWithContext(<CharacterGenerator />);
    
    expect(screen.getByText('One Piece Character Generator')).toBeInTheDocument();
    expect(screen.getByText('Step 1 of 19: Race')).toBeInTheDocument();
    expect(screen.getByLabelText('Custom Name (optional):')).toBeInTheDocument();
    expect(screen.getByTestId('wheel-component')).toBeInTheDocument();
  });

  test('allows custom name input', () => {
    renderWithContext(<CharacterGenerator />);
    
    const nameInput = screen.getByLabelText('Custom Name (optional):');
    fireEvent.change(nameInput, { target: { value: 'Test Pirate' } });
    
    expect(nameInput).toHaveValue('Test Pirate');
  });

  test('validates custom name length', () => {
    renderWithContext(<CharacterGenerator />);
    
    const nameInput = screen.getByLabelText('Custom Name (optional):');
    const longName = 'A'.repeat(51); // Exceeds 50 character limit
    
    fireEvent.change(nameInput, { target: { value: longName } });
    
    // Should not accept the long name
    expect(nameInput).not.toHaveValue(longName);
  });

  test('progresses through generation steps', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Start with race step
    expect(screen.getByText('Step 1 of 19: Race')).toBeInTheDocument();
    
    // Spin the wheel
    const spinButton = screen.getByTestId('spin-button');
    fireEvent.click(spinButton);
    
    // Should progress to next step
    await waitFor(() => {
      expect(screen.getByText('Step 2 of 19: Birthplace')).toBeInTheDocument();
    });
  });

  test('displays completed results', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Complete first step
    const spinButton = screen.getByTestId('spin-button');
    fireEvent.click(spinButton);
    
    await waitFor(() => {
      expect(screen.getByText('Results So Far:')).toBeInTheDocument();
    });
  });

  test('shows generating overlay when creating character sheet', async () => {
    renderWithContext(<CharacterGenerator />);
    
    // Mock completing all steps quickly
    const spinButton = screen.getByTestId('spin-button');
    
    // Complete all 19 steps
    for (let i = 0; i < 19; i++) {
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Should show generating overlay
    await waitFor(() => {
      expect(screen.getByText('Generating Character Sheet...')).toBeInTheDocument();
    });
  });

  test('displays character sheet when generation is complete', async () => {
    renderWithContext(<CharacterGenerator />);
    
    const spinButton = screen.getByTestId('spin-button');
    
    // Complete all steps
    for (let i = 0; i < 19; i++) {
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character sheet to appear
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 5000 });
  });

  test('allows resetting generation', async () => {
    renderWithContext(<CharacterGenerator />);
    
    const spinButton = screen.getByTestId('spin-button');
    
    // Complete all steps
    for (let i = 0; i < 19; i++) {
      fireEvent.click(spinButton);
      await waitFor(() => {}, { timeout: 100 });
    }
    
    // Wait for character sheet
    await waitFor(() => {
      expect(screen.getByText('Character Generated!')).toBeInTheDocument();
    }, { timeout: 5000 });
    
    // Click reset button
    const resetButton = screen.getByText('Generate New Character');
    fireEvent.click(resetButton);
    
    // Should return to initial state
    expect(screen.getByText('Step 1 of 19: Race')).toBeInTheDocument();
  });

  test('progress bar updates correctly', async () => {
    renderWithContext(<CharacterGenerator />);
    
    const progressBar = document.querySelector('.progress-fill') as HTMLElement;
    expect(progressBar).toHaveStyle('width: 0%');
    
    // Complete first step
    const spinButton = screen.getByTestId('spin-button');
    fireEvent.click(spinButton);
    
    await waitFor(() => {
      expect(progressBar).toHaveStyle('width: 5.263157894736842%'); // 1/19 * 100
    });
  });

  test('handles wheel completion with conditional wheels', async () => {
    const mockHandleConditionalWheels = require('../../../utils/conditionalWheels').handleConditionalWheels;
    mockHandleConditionalWheels.mockResolvedValue([
      { category: 'subrace', result: { id: 'shark', name: 'Shark' } }
    ]);
    
    renderWithContext(<CharacterGenerator />);
    
    const spinButton = screen.getByTestId('spin-button');
    fireEvent.click(spinButton);
    
    await waitFor(() => {
      expect(mockHandleConditionalWheels).toHaveBeenCalled();
    });
  });

  test('displays error handling for generation failures', async () => {
    // Mock console.error to avoid test output noise
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    
    // Mock a function to throw an error
    const mockHandleConditionalWheels = require('../../../utils/conditionalWheels').handleConditionalWheels;
    mockHandleConditionalWheels.mockRejectedValue(new Error('Test error'));
    
    renderWithContext(<CharacterGenerator />);
    
    const spinButton = screen.getByTestId('spin-button');
    fireEvent.click(spinButton);
    
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });
    
    consoleSpy.mockRestore();
  });
});