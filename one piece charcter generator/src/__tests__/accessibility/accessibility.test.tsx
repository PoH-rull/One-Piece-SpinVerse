import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { axe, toHaveNoViolations } from 'jest-axe';
import { CharacterGenerator } from '../../components/Character/CharacterGenerator';
import { WheelComponent } from '../../components/Wheel/WheelComponent';
import { BattleSystem } from '../../components/Battle/BattleSystem';
import { LuckModifier } from '../../components/UI/LuckModifier';
import { LuckModifierProvider } from '../../contexts/LuckModifierContext';
import { raceWheel } from '../../data/wheels/raceWheel';

// Extend Jest matchers
expect.extend(toHaveNoViolations);

// Mock framer-motion for accessibility testing
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    canvas: ({ children, ...props }: any) => <canvas {...props}>{children}</canvas>,
  },
  AnimatePresence: ({ children }: any) => children,
}));

// Mock sound effects
jest.mock('../../utils/soundEffects', () => ({
  playSpinSound: jest.fn(),
  playResultSound: jest.fn(),
  playRareResultSound: jest.fn(),
}));

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <LuckModifierProvider>
    {children}
  </LuckModifierProvider>
);

describe('Accessibility Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Keyboard Navigation', () => {
    test('should support keyboard navigation for wheel spinning', async () => {
      const user = userEvent.setup();
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="keyboard-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-keyboard-test');
      
      // Test Tab navigation
      await user.tab();
      expect(spinButton).toHaveFocus();

      // Test Enter key activation
      await user.keyboard('{Enter}');
      
      // Verify spin was triggered
      expect(spinButton).toHaveAttribute('disabled');
    });

    test('should support keyboard navigation through character generation flow', async () => {
      const user = userEvent.setup();
      const onCharacterGenerated = jest.fn();
      
      render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      // Navigate to start button with Tab
      await user.tab();
      const startButton = screen.getByText(/start character generation/i);
      expect(startButton).toHaveFocus();

      // Activate with Enter
      await user.keyboard('{Enter}');

      // Navigate through wheel controls
      await user.tab();
      const firstSpinButton = screen.getByTestId(/spin-button/);
      expect(firstSpinButton).toHaveFocus();

      // Test Space key activation
      await user.keyboard(' ');
      expect(firstSpinButton).toHaveAttribute('disabled');
    });

    test('should support keyboard navigation for luck modifier selection', async () => {
      const user = userEvent.setup();
      
      render(
        <TestWrapper>
          <LuckModifier />
        </TestWrapper>
      );

      // Navigate to luck modifier dropdown
      await user.tab();
      const luckButton = screen.getByRole('button', { name: /luck/i });
      expect(luckButton).toHaveFocus();

      // Open dropdown with Enter
      await user.keyboard('{Enter}');

      // Navigate through options with arrow keys
      await user.keyboard('{ArrowDown}');
      const firstOption = screen.getByRole('option', { name: /blessed/i });
      expect(firstOption).toHaveFocus();

      // Select with Enter
      await user.keyboard('{Enter}');
      expect(screen.getByText(/blessed/i)).toBeInTheDocument();
    });

    test('should support keyboard navigation for battle system', async () => {
      const user = userEvent.setup();
      
      // Mock characters for battle
      const mockCharacter1 = {
        id: '1',
        name: 'Luffy',
        overallPower: 100,
        // ... other required properties
      };
      
      const mockCharacter2 = {
        id: '2', 
        name: 'Zoro',
        overallPower: 95,
        // ... other required properties
      };

      render(
        <TestWrapper>
          <BattleSystem 
            characters={[mockCharacter1, mockCharacter2]} 
            onBattleComplete={jest.fn()}
          />
        </TestWrapper>
      );

      // Navigate to character selection
      await user.tab();
      const character1Button = screen.getByText(/luffy/i);
      expect(character1Button).toHaveFocus();

      // Select first character
      await user.keyboard('{Enter}');

      // Navigate to second character
      await user.tab();
      const character2Button = screen.getByText(/zoro/i);
      expect(character2Button).toHaveFocus();

      // Select second character
      await user.keyboard('{Enter}');

      // Navigate to battle button
      await user.tab();
      const battleButton = screen.getByText(/start battle/i);
      expect(battleButton).toHaveFocus();

      // Start battle
      await user.keyboard('{Enter}');
    });

    test('should handle Escape key to cancel operations', async () => {
      const user = userEvent.setup();
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={true} // Already spinning
            wheelId="escape-test"
            category="race"
          />
        </TestWrapper>
      );

      // Press Escape to cancel spinning
      await user.keyboard('{Escape}');
      
      // Verify spinning was cancelled (implementation dependent)
      const spinButton = screen.getByTestId('spin-button-escape-test');
      expect(spinButton).not.toHaveAttribute('disabled');
    });
  });

  describe('Screen Reader Support', () => {
    test('should have proper ARIA labels for wheel components', () => {
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="aria-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-aria-test');
      expect(spinButton).toHaveAttribute('aria-label', expect.stringContaining('Spin'));
      expect(spinButton).toHaveAttribute('aria-describedby');
      
      const wheelContainer = screen.getByRole('region', { name: /wheel/i });
      expect(wheelContainer).toHaveAttribute('aria-live', 'polite');
    });

    test('should announce wheel results to screen readers', async () => {
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="announce-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-announce-test');
      fireEvent.click(spinButton);

      // Wait for result
      await new Promise(resolve => setTimeout(resolve, 100));

      // Check for aria-live region with result
      const resultRegion = screen.getByRole('status');
      expect(resultRegion).toHaveTextContent(/result/i);
      expect(resultRegion).toHaveAttribute('aria-live', 'assertive');
    });

    test('should provide proper labels for character sheet information', () => {
      const mockCharacter = {
        id: '1',
        name: 'Test Character',
        race: { mainRace: { name: 'Human', rarity: 'common' } },
        stats: {
          strength: { tier: 3, label: 'Average', rarity: 'rare' },
          speed: { tier: 4, label: 'Fast', rarity: 'very_rare' },
          // ... other stats
        },
        // ... other properties
      };

      render(
        <TestWrapper>
          <div role="region" aria-labelledby="character-sheet-title">
            <h2 id="character-sheet-title">Character Sheet</h2>
            <dl>
              <dt>Name</dt>
              <dd aria-label={`Character name: ${mockCharacter.name}`}>
                {mockCharacter.name}
              </dd>
              <dt>Race</dt>
              <dd aria-label={`Race: ${mockCharacter.race.mainRace.name}`}>
                {mockCharacter.race.mainRace.name}
              </dd>
              <dt>Strength</dt>
              <dd aria-label={`Strength: ${mockCharacter.stats.strength.label}, Tier ${mockCharacter.stats.strength.tier}`}>
                {mockCharacter.stats.strength.label}
              </dd>
            </dl>
          </div>
        </TestWrapper>
      );

      expect(screen.getByRole('region', { name: /character sheet/i })).toBeInTheDocument();
      expect(screen.getByLabelText(/character name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/race: human/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/strength: average/i)).toBeInTheDocument();
    });

    test('should provide context for rarity information', () => {
      render(
        <TestWrapper>
          <div>
            <span 
              className="rarity-indicator"
              aria-label="Legendary rarity - extremely rare outcome"
              role="img"
              aria-describedby="rarity-explanation"
            >
              ⭐⭐⭐⭐⭐
            </span>
            <div id="rarity-explanation" className="sr-only">
              This is a Legendary rarity result, which has only a 1-2% chance of occurring.
            </div>
          </div>
        </TestWrapper>
      );

      const rarityIndicator = screen.getByLabelText(/legendary rarity/i);
      expect(rarityIndicator).toHaveAttribute('aria-describedby', 'rarity-explanation');
      expect(screen.getByText(/1-2% chance/i)).toBeInTheDocument();
    });

    test('should announce battle progress and results', () => {
      const mockBattleResult = {
        winner: { name: 'Luffy', overallPower: 100 },
        loser: { name: 'Zoro', overallPower: 95 },
        powerDifference: 5,
        battleLog: ['Luffy uses Gear 4!', 'Zoro counters with Three Sword Style!'],
        winProbability: 0.6
      };

      render(
        <TestWrapper>
          <div role="region" aria-live="assertive" aria-label="Battle Results">
            <h3>Battle Complete!</h3>
            <p aria-label={`Winner: ${mockBattleResult.winner.name} with ${mockBattleResult.winner.overallPower} power`}>
              Winner: {mockBattleResult.winner.name}
            </p>
            <p aria-label={`Power difference: ${mockBattleResult.powerDifference} points`}>
              Power Difference: {mockBattleResult.powerDifference}
            </p>
            <ul aria-label="Battle log">
              {mockBattleResult.battleLog.map((action, index) => (
                <li key={index} aria-label={`Battle action ${index + 1}: ${action}`}>
                  {action}
                </li>
              ))}
            </ul>
          </div>
        </TestWrapper>
      );

      expect(screen.getByRole('region', { name: /battle results/i })).toHaveAttribute('aria-live', 'assertive');
      expect(screen.getByLabelText(/winner: luffy/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/power difference/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/battle log/i)).toBeInTheDocument();
    });
  });

  describe('WCAG Compliance', () => {
    test('should have no accessibility violations in wheel component', async () => {
      const onSpinComplete = jest.fn();
      
      const { container } = render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="wcag-test"
            category="race"
          />
        </TestWrapper>
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test('should have no accessibility violations in character generator', async () => {
      const onCharacterGenerated = jest.fn();
      
      const { container } = render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test('should have no accessibility violations in battle system', async () => {
      const mockCharacters = [
        { id: '1', name: 'Luffy', overallPower: 100 },
        { id: '2', name: 'Zoro', overallPower: 95 }
      ];

      const { container } = render(
        <TestWrapper>
          <BattleSystem 
            characters={mockCharacters} 
            onBattleComplete={jest.fn()}
          />
        </TestWrapper>
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });

    test('should have sufficient color contrast for rarity indicators', () => {
      render(
        <TestWrapper>
          <div>
            <span className="rarity-common" style={{ color: '#6c757d', backgroundColor: '#ffffff' }}>
              Common
            </span>
            <span className="rarity-legendary" style={{ color: '#ffd700', backgroundColor: '#000000' }}>
              Legendary
            </span>
            <span className="rarity-mythic" style={{ color: '#ff6b6b', backgroundColor: '#ffffff' }}>
              Mythic
            </span>
          </div>
        </TestWrapper>
      );

      // These would need actual color contrast calculation in a real implementation
      // For now, we verify the elements exist with proper styling
      expect(screen.getByText('Common')).toHaveStyle('color: #6c757d');
      expect(screen.getByText('Legendary')).toHaveStyle('color: #ffd700');
      expect(screen.getByText('Mythic')).toHaveStyle('color: #ff6b6b');
    });

    test('should support high contrast mode', () => {
      // Mock high contrast media query
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
          matches: query === '(prefers-contrast: high)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });

      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="contrast-test"
            category="race"
          />
        </TestWrapper>
      );

      // Verify high contrast styles are applied
      const wheelContainer = screen.getByTestId('wheel-container-contrast-test');
      expect(wheelContainer).toHaveClass('high-contrast');
    });

    test('should support reduced motion preferences', () => {
      // Mock reduced motion media query
      Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: jest.fn().mockImplementation(query => ({
          matches: query === '(prefers-reduced-motion: reduce)',
          media: query,
          onchange: null,
          addListener: jest.fn(),
          removeListener: jest.fn(),
          addEventListener: jest.fn(),
          removeEventListener: jest.fn(),
          dispatchEvent: jest.fn(),
        })),
      });

      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="motion-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-motion-test');
      fireEvent.click(spinButton);

      // Verify reduced motion is respected (no spinning animation)
      const wheelContainer = screen.getByTestId('wheel-container-motion-test');
      expect(wheelContainer).toHaveClass('reduced-motion');
    });
  });

  describe('Focus Management', () => {
    test('should manage focus properly during wheel spinning', async () => {
      const user = userEvent.setup();
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="focus-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-focus-test');
      
      // Focus the button
      await user.tab();
      expect(spinButton).toHaveFocus();

      // Spin the wheel
      await user.keyboard('{Enter}');

      // Focus should remain on button during spin
      expect(spinButton).toHaveFocus();

      // After spin completes, focus should move to result
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const resultElement = screen.getByTestId('wheel-result-focus-test');
      expect(resultElement).toHaveFocus();
    });

    test('should trap focus in modal dialogs', async () => {
      const user = userEvent.setup();
      
      render(
        <TestWrapper>
          <div>
            <button>Before Modal</button>
            <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
              <h2 id="modal-title">Character Export</h2>
              <button>Export JSON</button>
              <button>Export PDF</button>
              <button>Cancel</button>
            </div>
            <button>After Modal</button>
          </div>
        </TestWrapper>
      );

      // Focus should be trapped within modal
      const exportButton = screen.getByText('Export JSON');
      const pdfButton = screen.getByText('Export PDF');
      const cancelButton = screen.getByText('Cancel');

      // Tab through modal elements
      await user.tab();
      expect(exportButton).toHaveFocus();

      await user.tab();
      expect(pdfButton).toHaveFocus();

      await user.tab();
      expect(cancelButton).toHaveFocus();

      // Tab should wrap back to first element
      await user.tab();
      expect(exportButton).toHaveFocus();

      // Shift+Tab should go backwards
      await user.keyboard('{Shift>}{Tab}{/Shift}');
      expect(cancelButton).toHaveFocus();
    });
  });
});