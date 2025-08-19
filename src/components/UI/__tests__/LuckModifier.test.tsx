// Tests for LuckModifier UI component

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import LuckModifier from '../LuckModifier';
import { LuckModifier as LuckModifierType } from '../../../types/core';
import { getDefaultLuckModifier, LUCK_MODIFIERS } from '../../../data/luckModifiers';

// Mock the SCSS module
jest.mock('../LuckModifier.module.scss', () => ({
  'luck-modifier': 'luck-modifier',
  'luck-modifier__header': 'luck-modifier__header',
  'luck-modifier__toggle': 'luck-modifier__toggle',
  'luck-modifier__current': 'luck-modifier__current',
  'current-selection': 'current-selection',
  'current-label': 'current-label',
  'current-value': 'current-value',
  'current-value--normal': 'current-value--normal',
  'current-value--blessed': 'current-value--blessed',
  'current-value--lucky': 'current-value--lucky',
  'current-value--divine': 'current-value--divine',
  'current-description': 'current-description',
  'luck-modifier__options': 'luck-modifier__options',
  'options-grid': 'options-grid',
  'option-card': 'option-card',
  'option-card--selected': 'option-card--selected',
  'option-card--normal': 'option-card--normal',
  'option-card--blessed': 'option-card--blessed',
  'option-card--lucky': 'option-card--lucky',
  'option-card--divine': 'option-card--divine',
  'option-header': 'option-header',
  'option-name': 'option-name',
  'option-multiplier': 'option-multiplier',
  'option-description': 'option-description',
  'option-boost': 'option-boost',
  'boost-text': 'boost-text',
  'luck-modifier__probability-preview': 'luck-modifier__probability-preview',
  'probability-comparison': 'probability-comparison',
  'probability-item': 'probability-item',
  'enhanced': 'enhanced',
  'label': 'label',
  'value': 'value',
  'probability-arrow': 'probability-arrow',
  'probability-increase': 'probability-increase',
  'increase-indicator': 'increase-indicator',
  'luck-indicator': 'luck-indicator',
  'luck-indicator--blessed': 'luck-indicator--blessed',
  'luck-indicator--lucky': 'luck-indicator--lucky',
  'luck-indicator--divine': 'luck-indicator--divine',
  'luck-icon': 'luck-icon',
  'luck-text': 'luck-text',
  'luck-multiplier': 'luck-multiplier'
}));

describe('LuckModifier Component', () => {
  const mockOnModifierChange = jest.fn();
  const defaultModifier = getDefaultLuckModifier();

  beforeEach(() => {
    mockOnModifierChange.mockClear();
  });

  describe('Basic Rendering', () => {
    it('should render with default props', () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      expect(screen.getByText('Luck Modifier')).toBeInTheDocument();
      expect(screen.getByText('Normal Luck')).toBeInTheDocument();
      expect(screen.getByText('Change Luck')).toBeInTheDocument();
    });

    it('should display current modifier information', () => {
      const blessedModifier = LUCK_MODIFIERS.find(m => m.id === 'blessed')!;
      
      render(
        <LuckModifier
          selectedModifier={blessedModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      expect(screen.getByText('Blessed')).toBeInTheDocument();
      expect(screen.getByText(blessedModifier.description)).toBeInTheDocument();
    });

    it('should show luck indicator for non-normal modifiers', () => {
      const luckyModifier = LUCK_MODIFIERS.find(m => m.id === 'lucky')!;
      
      render(
        <LuckModifier
          selectedModifier={luckyModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      expect(screen.getByText('Lucky Active')).toBeInTheDocument();
      expect(screen.getByText('2x')).toBeInTheDocument();
    });

    it('should not show luck indicator for normal modifier', () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      expect(screen.queryByText('Normal Luck Active')).not.toBeInTheDocument();
    });
  });

  describe('Options Expansion', () => {
    it('should expand options when toggle button is clicked', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      const toggleButton = screen.getByText('Change Luck');
      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(screen.getByText('Hide Options')).toBeInTheDocument();
      });

      // Should show all luck modifier options
      LUCK_MODIFIERS.forEach(modifier => {
        expect(screen.getByText(modifier.name)).toBeInTheDocument();
      });
    });

    it('should collapse options when toggle button is clicked again', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      const toggleButton = screen.getByText('Change Luck');
      
      // Expand
      fireEvent.click(toggleButton);
      await waitFor(() => {
        expect(screen.getByText('Hide Options')).toBeInTheDocument();
      });

      // Collapse
      const hideButton = screen.getByText('Hide Options');
      fireEvent.click(hideButton);
      
      await waitFor(() => {
        expect(screen.getByText('Change Luck')).toBeInTheDocument();
      });
    });
  });

  describe('Modifier Selection', () => {
    it('should call onModifierChange when a different modifier is selected', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));

      await waitFor(() => {
        expect(screen.getByText('Hide Options')).toBeInTheDocument();
      });

      // Click on Lucky modifier
      const luckyOption = screen.getByText('Lucky');
      fireEvent.click(luckyOption);

      expect(mockOnModifierChange).toHaveBeenCalledWith(
        expect.objectContaining({ id: 'lucky', name: 'Lucky' })
      );
    });

    it('should collapse options after selecting a modifier', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));
      
      await waitFor(() => {
        expect(screen.getByText('Hide Options')).toBeInTheDocument();
      });

      // Select a modifier
      const blessedOption = screen.getByText('Blessed');
      fireEvent.click(blessedOption);

      await waitFor(() => {
        expect(screen.getByText('Change Luck')).toBeInTheDocument();
      });
    });

    it('should highlight the currently selected modifier', async () => {
      const luckyModifier = LUCK_MODIFIERS.find(m => m.id === 'lucky')!;
      
      render(
        <LuckModifier
          selectedModifier={luckyModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));

      await waitFor(() => {
        const luckyButton = screen.getByRole('button', { name: /Lucky.*2x.*Significantly improved/ });
        expect(luckyButton).toHaveClass('option-card--selected');
      });
    });
  });

  describe('Probability Preview', () => {
    it('should show probability preview by default', async () => {
      const luckyModifier = LUCK_MODIFIERS.find(m => m.id === 'lucky')!;
      
      render(
        <LuckModifier
          selectedModifier={luckyModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options to see preview
      fireEvent.click(screen.getByText('Change Luck'));

      await waitFor(() => {
        expect(screen.getByText('Probability Preview (Mythic Rarity)')).toBeInTheDocument();
        expect(screen.getByText('Original:')).toBeInTheDocument();
        expect(screen.getByText('With Lucky:')).toBeInTheDocument();
      });
    });

    it('should not show probability preview when disabled', () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
          showProbabilityPreview={false}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));

      expect(screen.queryByText('Probability Preview')).not.toBeInTheDocument();
    });

    it('should show percentage increase for enhanced luck', async () => {
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      
      render(
        <LuckModifier
          selectedModifier={divineModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));

      await waitFor(() => {
        expect(screen.getByText(/\+.*% increase/)).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA attributes', () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      const toggleButton = screen.getByText('Change Luck');
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    });

    it('should update aria-expanded when options are shown', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      const toggleButton = screen.getByText('Change Luck');
      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });
    });
  });

  describe('Visual Styling', () => {
    it('should apply correct CSS classes for different modifiers', () => {
      const divineModifier = LUCK_MODIFIERS.find(m => m.id === 'divine')!;
      
      render(
        <LuckModifier
          selectedModifier={divineModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      const currentValue = screen.getByText('Divine Favor');
      expect(currentValue).toHaveClass('current-value--divine');
    });

    it('should show boost information for enhanced modifiers', async () => {
      render(
        <LuckModifier
          selectedModifier={defaultModifier}
          onModifierChange={mockOnModifierChange}
        />
      );

      // Expand options
      fireEvent.click(screen.getByText('Change Luck'));

      await waitFor(() => {
        // Should show boost text for non-normal modifiers
        expect(screen.getByText(/Boosts rare outcomes by 50%/)).toBeInTheDocument(); // Blessed
        expect(screen.getByText(/Boosts rare outcomes by 100%/)).toBeInTheDocument(); // Lucky
        expect(screen.getByText(/Boosts rare outcomes by 200%/)).toBeInTheDocument(); // Divine
      });
    });
  });
});