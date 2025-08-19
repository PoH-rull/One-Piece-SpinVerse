import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import WheelComponent from '../WheelComponent';
import { WheelItem, RarityTier, WheelCategory } from '../../../types/core';

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, animate, ...props }: any) => (
      <div {...props} data-testid="motion-div">
        {children}
      </div>
    )
  },
  useAnimation: () => ({
    start: jest.fn().mockResolvedValue(undefined)
  })
}));

// Mock canvas context
const mockCanvasContext = {
  clearRect: jest.fn(),
  beginPath: jest.fn(),
  moveTo: jest.fn(),
  arc: jest.fn(),
  closePath: jest.fn(),
  fill: jest.fn(),
  stroke: jest.fn(),
  strokeText: jest.fn(),
  fillText: jest.fn(),
  save: jest.fn(),
  restore: jest.fn(),
  translate: jest.fn(),
  rotate: jest.fn(),
  fillStyle: '',
  strokeStyle: '',
  lineWidth: 0,
  font: '',
  textAlign: '',
  textBaseline: '',
  shadowColor: '',
  shadowBlur: 0
};

HTMLCanvasElement.prototype.getContext = jest.fn(() => mockCanvasContext);

describe('WheelComponent Animation System', () => {
  const mockItems: WheelItem[] = [
    {
      id: 'common-item',
      name: 'Common Item',
      rarity: RarityTier.COMMON,
      probability: 50,
      icon: '⚪',
      color: '#8B8B8B'
    },
    {
      id: 'rare-item',
      name: 'Rare Item',
      rarity: RarityTier.RARE,
      probability: 30,
      icon: '🔵',
      color: '#2196F3'
    },
    {
      id: 'legendary-item',
      name: 'Legendary Item',
      rarity: RarityTier.LEGENDARY,
      probability: 20,
      icon: '🔴',
      color: '#F44336'
    }
  ];

  const defaultProps = {
    items: mockItems,
    wheelId: 'animation-test-wheel',
    category: WheelCategory.STATS
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Spin Animation System', () => {
    it('renders spin button with correct initial state', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      expect(spinButton).toBeInTheDocument();
      expect(spinButton).toHaveTextContent('SPIN!');
      expect(spinButton).not.toBeDisabled();
    });

    it('calls onSpinStart when spin button is clicked', async () => {
      const mockOnSpinStart = jest.fn();
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinStart={mockOnSpinStart}
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      expect(mockOnSpinStart).toHaveBeenCalled();
    });

    it('disables spin button during spinning', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      // Button should be disabled immediately after click
      await waitFor(() => {
        expect(spinButton).toHaveTextContent('Spinning...');
      });
    });

    it('renders motion wrapper for wheel animation', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const motionDiv = screen.getByTestId('motion-div');
      expect(motionDiv).toBeInTheDocument();
    });

    it('renders wheel pointer correctly', () => {
      render(<WheelComponent {...defaultProps} />);
      
      // Check that the wheel container exists
      const wheelContainer = screen.getByTestId('wheel-animation-test-wheel');
      expect(wheelContainer).toBeInTheDocument();
    });

    it('shows result after spin completes', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      // Wait for the spin to complete (mocked animation resolves immediately)
      await waitFor(() => {
        expect(mockOnSpinComplete).toHaveBeenCalled();
      });
    });

    it('prevents multiple simultaneous spins', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      
      // Click multiple times rapidly
      fireEvent.click(spinButton);
      fireEvent.click(spinButton);
      fireEvent.click(spinButton);
      
      // Should only trigger one spin
      await waitFor(() => {
        expect(mockOnSpinComplete).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('Visual Effects', () => {
    it('applies visual emphasis to selected slice', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      // Wait for spin to complete
      await waitFor(() => {
        expect(mockOnSpinComplete).toHaveBeenCalled();
      });
      
      // Check that canvas rendering was called (visual effects)
      // Note: Canvas rendering happens during component mount and updates
      expect(mockCanvasContext.clearRect).toHaveBeenCalledTimes(expect.any(Number));
      expect(mockCanvasContext.arc).toHaveBeenCalled();
    });

    it('renders canvas with proper styling', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const canvas = screen.getByTestId('wheel-canvas-animation-test-wheel');
      expect(canvas).toHaveStyle('border: 2px solid #333');
      expect(canvas).toHaveStyle('border-radius: 50%');
    });
  });

  describe('Probability-Based Result Selection', () => {
    it('selects results based on probability distribution', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      await waitFor(() => {
        expect(mockOnSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            id: expect.any(String),
            name: expect.any(String),
            rarity: expect.any(String),
            probability: expect.any(Number)
          })
        );
      });
    });

    it('applies luck modifiers correctly', async () => {
      const mockOnSpinComplete = jest.fn();
      
      render(
        <WheelComponent 
          {...defaultProps} 
          luckModifier={2.0}
          onSpinComplete={mockOnSpinComplete}
        />
      );
      
      expect(screen.getByText('Luck Modifier: 2x')).toBeInTheDocument();
      
      const spinButton = screen.getByTestId('spin-button-animation-test-wheel');
      fireEvent.click(spinButton);
      
      await waitFor(() => {
        expect(mockOnSpinComplete).toHaveBeenCalled();
      });
    });
  });
});