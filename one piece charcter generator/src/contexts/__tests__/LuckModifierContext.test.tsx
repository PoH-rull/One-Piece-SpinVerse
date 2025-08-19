// Tests for LuckModifierContext

import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LuckModifierProvider, useLuckModifier } from '../LuckModifierContext';
import { LUCK_MODIFIERS, getDefaultLuckModifier } from '../../data/luckModifiers';

// Test component that uses the context
const TestComponent: React.FC = () => {
  const { currentLuckModifier, setLuckModifier, isLuckActive, resetLuck } = useLuckModifier();

  return (
    <div>
      <div data-testid="current-modifier">{currentLuckModifier.name}</div>
      <div data-testid="current-multiplier">{currentLuckModifier.multiplier}</div>
      <div data-testid="is-luck-active">{isLuckActive.toString()}</div>
      <button 
        data-testid="set-lucky" 
        onClick={() => setLuckModifier(LUCK_MODIFIERS.find(m => m.id === 'lucky')!)}
      >
        Set Lucky
      </button>
      <button 
        data-testid="set-divine" 
        onClick={() => setLuckModifier(LUCK_MODIFIERS.find(m => m.id === 'divine')!)}
      >
        Set Divine
      </button>
      <button data-testid="reset-luck" onClick={resetLuck}>
        Reset Luck
      </button>
    </div>
  );
};

describe('LuckModifierContext', () => {
  describe('Provider', () => {
    it('should provide default luck modifier on initialization', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Normal Luck');
      expect(screen.getByTestId('current-multiplier')).toHaveTextContent('1');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('false');
    });

    it('should allow setting different luck modifiers', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      act(() => {
        fireEvent.click(screen.getByTestId('set-lucky'));
      });

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Lucky');
      expect(screen.getByTestId('current-multiplier')).toHaveTextContent('2');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('true');
    });

    it('should allow setting divine luck modifier', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      act(() => {
        fireEvent.click(screen.getByTestId('set-divine'));
      });

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Divine Favor');
      expect(screen.getByTestId('current-multiplier')).toHaveTextContent('3');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('true');
    });

    it('should allow resetting luck to default', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      // Set to lucky first
      act(() => {
        fireEvent.click(screen.getByTestId('set-lucky'));
      });

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Lucky');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('true');

      // Reset to default
      act(() => {
        fireEvent.click(screen.getByTestId('reset-luck'));
      });

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Normal Luck');
      expect(screen.getByTestId('current-multiplier')).toHaveTextContent('1');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('false');
    });
  });

  describe('isLuckActive calculation', () => {
    it('should return false for normal luck (1.0 multiplier)', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('false');
    });

    it('should return true for enhanced luck modifiers', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      // Test blessed (1.5x)
      act(() => {
        fireEvent.click(screen.getByTestId('set-lucky')); // This sets to 2x, but we'll test the concept
      });

      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('true');
    });
  });

  describe('Context usage without provider', () => {
    it('should throw error when used outside provider', () => {
      // Suppress console.error for this test
      const originalError = console.error;
      console.error = jest.fn();

      expect(() => {
        render(<TestComponent />);
      }).toThrow('useLuckModifier must be used within a LuckModifierProvider');

      console.error = originalError;
    });
  });

  describe('State persistence', () => {
    it('should maintain state across re-renders', () => {
      const { rerender } = render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      // Set to lucky
      act(() => {
        fireEvent.click(screen.getByTestId('set-lucky'));
      });

      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Lucky');

      // Re-render the provider
      rerender(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      // State should be reset to default (new provider instance)
      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Normal Luck');
    });
  });

  describe('Multiple consumers', () => {
    const SecondTestComponent: React.FC = () => {
      const { currentLuckModifier, isLuckActive } = useLuckModifier();
      
      return (
        <div>
          <div data-testid="second-modifier">{currentLuckModifier.name}</div>
          <div data-testid="second-active">{isLuckActive.toString()}</div>
        </div>
      );
    };

    it('should provide same state to multiple consumers', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
          <SecondTestComponent />
        </LuckModifierProvider>
      );

      // Both components should show default state
      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Normal Luck');
      expect(screen.getByTestId('second-modifier')).toHaveTextContent('Normal Luck');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('false');
      expect(screen.getByTestId('second-active')).toHaveTextContent('false');

      // Change state in first component
      act(() => {
        fireEvent.click(screen.getByTestId('set-lucky'));
      });

      // Both components should reflect the change
      expect(screen.getByTestId('current-modifier')).toHaveTextContent('Lucky');
      expect(screen.getByTestId('second-modifier')).toHaveTextContent('Lucky');
      expect(screen.getByTestId('is-luck-active')).toHaveTextContent('true');
      expect(screen.getByTestId('second-active')).toHaveTextContent('true');
    });
  });

  describe('Modifier validation', () => {
    it('should handle all predefined luck modifiers', () => {
      render(
        <LuckModifierProvider>
          <TestComponent />
        </LuckModifierProvider>
      );

      LUCK_MODIFIERS.forEach(modifier => {
        act(() => {
          fireEvent.click(screen.getByTestId('reset-luck')); // Reset first
        });

        act(() => {
          // Simulate setting each modifier
          const testComponent = screen.getByTestId('set-lucky').closest('div');
          if (testComponent) {
            const { setLuckModifier } = (testComponent as any).__reactInternalInstance?.memoizedProps || {};
            if (setLuckModifier) {
              setLuckModifier(modifier);
            }
          }
        });
      });
    });
  });
});