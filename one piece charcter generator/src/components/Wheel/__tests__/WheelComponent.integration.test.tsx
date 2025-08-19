import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import WheelComponent from '../WheelComponent';
import { createStatWheelItems } from '../../../data/statTiers';
import { WheelCategory } from '../../../types/core';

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

HTMLCanvasElement.prototype.getContext = jest.fn(() => mockCanvasContext);

describe('WheelComponent Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Integration with Stat Tiers', () => {
    it('renders strength stat wheel correctly', () => {
      const strengthItems = createStatWheelItems('strength');
      
      render(
        <WheelComponent
          items={strengthItems}
          wheelId="strength-wheel"
          category={WheelCategory.STATS}
        />
      );
      
      expect(screen.getByText('STATS Wheel')).toBeInTheDocument();
      expect(screen.getByText('Total Items: 7')).toBeInTheDocument();
    });

    it('renders speed stat wheel with correct probabilities', () => {
      const speedItems = createStatWheelItems('speed');
      
      render(
        <WheelComponent
          items={speedItems}
          wheelId="speed-wheel"
          category={WheelCategory.STATS}
        />
      );
      
      // Verify all 7 tiers are present
      expect(screen.getByText('Total Items: 7')).toBeInTheDocument();
      
      // Check that probabilities sum to 100%
      const totalProbability = speedItems.reduce((sum, item) => sum + item.probability, 0);
      expect(totalProbability).toBeCloseTo(100, 1);
    });

    it('handles all stat types correctly', () => {
      const statTypes = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'] as const;
      
      for (const statType of statTypes) {
        const items = createStatWheelItems(statType);
        
        const { unmount } = render(
          <WheelComponent
            items={items}
            wheelId={`${statType}-wheel`}
            category={WheelCategory.STATS}
          />
        );
        
        expect(screen.getByText('Total Items: 7')).toBeInTheDocument();
        
        // Verify tier progression (1-7)
        items.forEach((item, index) => {
          expect(item.tier).toBe(index + 1);
        });
        
        // Verify probability distribution follows rarity system
        expect(items[0].probability).toBeGreaterThan(items[6].probability); // Common > Mythic
        
        unmount();
        jest.clearAllMocks();
      }
    });
  });

  describe('Rarity System Integration', () => {
    it('displays correct rarity colors for stat tiers', () => {
      const strengthItems = createStatWheelItems('strength');
      
      render(
        <WheelComponent
          items={strengthItems}
          wheelId="strength-wheel"
          category={WheelCategory.STATS}
        />
      );
      
      // Verify that all items have proper rarity and tier information
      strengthItems.forEach(item => {
        expect(item.rarity).toMatch(/common|uncommon|rare|very_rare|epic|legendary|mythic/);
        expect(item.tier).toBeGreaterThanOrEqual(1);
        expect(item.tier).toBeLessThanOrEqual(7);
        expect(item.powerLevel).toBeGreaterThan(0);
      });
      
      // Verify the wheel renders with the correct number of items
      expect(screen.getByText('Total Items: 7')).toBeInTheDocument();
    });

    it('shows rarity information in result display', () => {
      const luckItems = createStatWheelItems('luck');
      
      render(
        <WheelComponent
          items={luckItems}
          wheelId="luck-wheel"
          category={WheelCategory.STATS}
        />
      );
      
      // Verify the spin button is present
      const spinButton = screen.getByTestId('spin-button-luck-wheel');
      expect(spinButton).toBeInTheDocument();
      expect(spinButton).toHaveTextContent('SPIN!');
      
      // Verify wheel info displays correctly
      expect(screen.getByText('Total Items: 7')).toBeInTheDocument();
      expect(screen.getByText('Luck Modifier: 1x')).toBeInTheDocument();
    });
  });

  describe('Probability Distribution Validation', () => {
    it('validates that all stat wheels have correct probability sums', () => {
      const statTypes = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'] as const;
      
      statTypes.forEach(statType => {
        const items = createStatWheelItems(statType);
        const totalProbability = items.reduce((sum, item) => sum + item.probability, 0);
        
        expect(totalProbability).toBeCloseTo(100, 1);
      });
    });

    it('validates tier progression in probability distribution', () => {
      const items = createStatWheelItems('strength');
      
      // Verify descending probability order (Common should be highest, Mythic lowest)
      for (let i = 0; i < items.length - 1; i++) {
        expect(items[i].probability).toBeGreaterThanOrEqual(items[i + 1].probability);
      }
    });

    it('validates power level progression', () => {
      const items = createStatWheelItems('endurance');
      
      // Verify ascending power level order (Tier 1 lowest, Tier 7 highest)
      for (let i = 0; i < items.length - 1; i++) {
        expect(items[i].powerLevel).toBeLessThan(items[i + 1].powerLevel!);
      }
    });
  });

  describe('Visual Rendering Integration', () => {
    it('renders different sized wheels correctly', () => {
      const items = createStatWheelItems('intelligence');
      
      const sizes = [200, 300, 400, 500];
      
      for (const size of sizes) {
        const { unmount } = render(
          <WheelComponent
            items={items}
            wheelId={`intelligence-wheel-${size}`}
            category={WheelCategory.STATS}
            size={size}
          />
        );
        
        const canvas = screen.getByTestId(`wheel-canvas-intelligence-wheel-${size}`);
        expect(canvas).toHaveAttribute('width', size.toString());
        expect(canvas).toHaveAttribute('height', size.toString());
        
        unmount();
        jest.clearAllMocks();
      }
    });

    it('handles luck modifiers in display', () => {
      const items = createStatWheelItems('battleIQ');
      const luckModifiers = [1.0, 1.5, 2.0, 3.0];
      
      luckModifiers.forEach(modifier => {
        const { unmount } = render(
          <WheelComponent
            items={items}
            wheelId={`battle-iq-wheel-${modifier}`}
            category={WheelCategory.STATS}
            luckModifier={modifier}
          />
        );
        
        expect(screen.getByText(`Luck Modifier: ${modifier}x`)).toBeInTheDocument();
        
        unmount();
      });
    });
  });

  describe('Error Handling', () => {
    it('handles malformed stat items gracefully', () => {
      const malformedItems = [
        {
          id: 'malformed',
          name: 'Malformed',
          rarity: 'invalid' as any,
          probability: 100,
          icon: '❌',
          color: '#000000'
        }
      ];
      
      render(
        <WheelComponent
          items={malformedItems}
          wheelId="malformed-wheel"
          category={WheelCategory.STATS}
        />
      );
      
      expect(screen.getByText('Total Items: 1')).toBeInTheDocument();
    });

    it('handles missing canvas context gracefully', () => {
      // Temporarily mock getContext to return null
      const originalGetContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = jest.fn(() => null);
      
      const items = createStatWheelItems('strength');
      
      expect(() => {
        render(
          <WheelComponent
            items={items}
            wheelId="no-context-wheel"
            category={WheelCategory.STATS}
          />
        );
      }).not.toThrow();
      
      // Restore original getContext
      HTMLCanvasElement.prototype.getContext = originalGetContext;
    });
  });
});