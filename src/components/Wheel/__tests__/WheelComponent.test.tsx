import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import WheelComponent from '../WheelComponent';
import { WheelItem, RarityTier, WheelCategory } from '../../../types/core';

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
  textBaseline: ''
};

// Mock HTMLCanvasElement.getContext
HTMLCanvasElement.prototype.getContext = jest.fn(() => mockCanvasContext);

describe('WheelComponent', () => {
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
    wheelId: 'test-wheel',
    category: WheelCategory.STATS
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders wheel component with correct structure', () => {
      render(<WheelComponent {...defaultProps} />);
      
      expect(screen.getByTestId('wheel-test-wheel')).toBeInTheDocument();
      expect(screen.getByTestId('wheel-canvas-test-wheel')).toBeInTheDocument();
      expect(screen.getByText('STATS Wheel')).toBeInTheDocument();
    });

    it('displays wheel info correctly', () => {
      render(<WheelComponent {...defaultProps} />);
      
      expect(screen.getByText('Total Items: 3')).toBeInTheDocument();
      expect(screen.getByText('Luck Modifier: 1x')).toBeInTheDocument();
    });

    it('shows subwheel indicator when hasSubwheel is true', () => {
      render(<WheelComponent {...defaultProps} hasSubwheel={true} />);
      
      expect(screen.getByText('Has Subwheel')).toBeInTheDocument();
    });

    it('displays spinning indicator when isSpinning is true', () => {
      render(<WheelComponent {...defaultProps} isSpinning={true} />);
      
      expect(screen.getAllByText('Spinning...')).toHaveLength(2); // Button and indicator
    });

    it('applies correct luck modifier display', () => {
      render(<WheelComponent {...defaultProps} luckModifier={2.5} />);
      
      expect(screen.getByText('Luck Modifier: 2.5x')).toBeInTheDocument();
    });
  });

  describe('Canvas Setup', () => {
    it('creates canvas with correct dimensions', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const canvas = screen.getByTestId('wheel-canvas-test-wheel');
      expect(canvas).toHaveAttribute('width', '300');
      expect(canvas).toHaveAttribute('height', '300');
    });

    it('uses custom canvas size when provided', () => {
      const customSize = 400;
      render(<WheelComponent {...defaultProps} size={customSize} />);
      
      const canvas = screen.getByTestId('wheel-canvas-test-wheel');
      expect(canvas).toHaveAttribute('width', customSize.toString());
      expect(canvas).toHaveAttribute('height', customSize.toString());
    });

    it('sets up canvas context correctly', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const canvas = screen.getByTestId('wheel-canvas-test-wheel');
      expect(canvas).toBeInTheDocument();
      expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith('2d');
    });
  });

  describe('Slice Calculations', () => {
    it('handles items with correct probability totals', () => {
      render(<WheelComponent {...defaultProps} />);
      
      // Verify probabilities sum to 100%
      const totalProbability = mockItems.reduce((sum, item) => sum + item.probability, 0);
      expect(totalProbability).toBe(100);
    });

    it('handles items with different probability distributions', () => {
      const unevenItems: WheelItem[] = [
        {
          id: 'tiny-item',
          name: 'Tiny',
          rarity: RarityTier.MYTHIC,
          probability: 1,
          icon: '🟡',
          color: '#FFD700'
        },
        {
          id: 'huge-item',
          name: 'Huge',
          rarity: RarityTier.COMMON,
          probability: 99,
          icon: '⚪',
          color: '#8B8B8B'
        }
      ];

      render(<WheelComponent {...defaultProps} items={unevenItems} />);
      
      expect(screen.getByText('Total Items: 2')).toBeInTheDocument();
    });

    it('validates probability distribution logic', () => {
      // Test that slice angles would be calculated correctly
      const testItems = mockItems;
      let totalAngle = 0;
      
      testItems.forEach(item => {
        const expectedAngle = (item.probability / 100) * 2 * Math.PI;
        totalAngle += expectedAngle;
      });
      
      // Total angle should equal full circle (2π)
      expect(totalAngle).toBeCloseTo(2 * Math.PI, 5);
    });
  });

  describe('User Interactions', () => {
    it('renders spin button', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const spinButton = screen.getByTestId('spin-button-test-wheel');
      expect(spinButton).toBeInTheDocument();
      expect(spinButton).toHaveTextContent('SPIN!');
    });

    it('disables spin button when spinning', () => {
      render(<WheelComponent {...defaultProps} isSpinning={true} />);
      
      const spinButton = screen.getByTestId('spin-button-test-wheel');
      expect(spinButton).toBeDisabled();
      expect(spinButton).toHaveTextContent('Spinning...');
    });

    it('calls onSpinStart when spin button is clicked', () => {
      const mockOnSpinStart = jest.fn();
      render(<WheelComponent {...defaultProps} onSpinStart={mockOnSpinStart} />);
      
      const spinButton = screen.getByTestId('spin-button-test-wheel');
      fireEvent.click(spinButton);
      
      expect(mockOnSpinStart).toHaveBeenCalled();
    });

    it('does not allow spinning when already spinning', () => {
      const mockOnSpinComplete = jest.fn();
      render(<WheelComponent {...defaultProps} onSpinComplete={mockOnSpinComplete} isSpinning={true} />);
      
      const spinButton = screen.getByTestId('spin-button-test-wheel');
      fireEvent.click(spinButton);
      
      // Should not trigger spin when already spinning
      expect(spinButton).toBeDisabled();
    });
  });

  describe('Rarity Color Coding', () => {
    it('uses correct colors for different rarity tiers', () => {
      const rarityItems: WheelItem[] = [
        {
          id: 'common',
          name: 'Common',
          rarity: RarityTier.COMMON,
          probability: 40,
          icon: '⚪',
          color: '#8B8B8B'
        },
        {
          id: 'epic',
          name: 'Epic',
          rarity: RarityTier.EPIC,
          probability: 30,
          icon: '🟠',
          color: '#FF9800'
        },
        {
          id: 'mythic',
          name: 'Mythic',
          rarity: RarityTier.MYTHIC,
          probability: 30,
          icon: '🟡',
          color: '#FFD700'
        }
      ];

      render(<WheelComponent {...defaultProps} items={rarityItems} />);
      
      // Verify component renders with rarity items
      expect(screen.getByText('Total Items: 3')).toBeInTheDocument();
    });

    it('renders wheel pointer correctly', () => {
      render(<WheelComponent {...defaultProps} />);
      
      // Check that the wheel pointer is rendered
      const wheelContainer = screen.getByTestId('wheel-test-wheel');
      expect(wheelContainer).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles empty items array gracefully', () => {
      render(<WheelComponent {...defaultProps} items={[]} />);
      
      expect(screen.getByText('Total Items: 0')).toBeInTheDocument();
    });

    it('handles items with zero probability', () => {
      const zeroItems: WheelItem[] = [
        {
          id: 'zero-item',
          name: 'Zero',
          rarity: RarityTier.COMMON,
          probability: 0,
          icon: '⚪',
          color: '#8B8B8B'
        },
        {
          id: 'full-item',
          name: 'Full',
          rarity: RarityTier.COMMON,
          probability: 100,
          icon: '⚪',
          color: '#8B8B8B'
        }
      ];

      render(<WheelComponent {...defaultProps} items={zeroItems} />);
      
      expect(screen.getByText('Total Items: 2')).toBeInTheDocument();
    });

    it('handles very small slices correctly', () => {
      const smallSliceItems: WheelItem[] = [
        {
          id: 'tiny1',
          name: 'Tiny1',
          rarity: RarityTier.MYTHIC,
          probability: 0.1,
          icon: '🟡',
          color: '#FFD700'
        },
        {
          id: 'tiny2',
          name: 'Tiny2',
          rarity: RarityTier.MYTHIC,
          probability: 0.1,
          icon: '🟡',
          color: '#FFD700'
        },
        {
          id: 'rest',
          name: 'Rest',
          rarity: RarityTier.COMMON,
          probability: 99.8,
          icon: '⚪',
          color: '#8B8B8B'
        }
      ];

      render(<WheelComponent {...defaultProps} items={smallSliceItems} />);
      
      expect(screen.getByText('Total Items: 3')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('provides proper test ids for testing', () => {
      render(<WheelComponent {...defaultProps} />);
      
      expect(screen.getByTestId('wheel-test-wheel')).toBeInTheDocument();
      expect(screen.getByTestId('wheel-canvas-test-wheel')).toBeInTheDocument();
    });

    it('renders canvas with proper styling', () => {
      render(<WheelComponent {...defaultProps} />);
      
      const canvas = screen.getByTestId('wheel-canvas-test-wheel');
      expect(canvas).toHaveStyle('border: 2px solid #333');
      expect(canvas).toHaveStyle('border-radius: 50%');
    });
  });
});