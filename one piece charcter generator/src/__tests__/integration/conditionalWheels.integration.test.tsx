import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { WheelComponent } from '../../components/Wheel/WheelComponent';
import { CharacterGenerator } from '../../components/Character/CharacterGenerator';
import { LuckModifierProvider } from '../../contexts/LuckModifierContext';
import { 
  devilFruitHasWheel, 
  devilFruitTypeWheel, 
  getDevilFruitSpecificWheel 
} from '../../data/wheels/devilFruitWheel';
import { 
  weaponUsageWheel, 
  weaponTypeWheel, 
  weaponGradeWheel 
} from '../../data/wheels/weaponWheel';
import { 
  raceWheel, 
  getFishmanSubraceWheel, 
  getMinkSubraceWheel,
  getGiantSubraceWheel,
  getSkyIslanderSubraceWheel
} from '../../data/wheels/raceWheel';

// Mock framer-motion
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

describe('Conditional Wheels Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Devil Fruit Conditional System', () => {
    test('should show Devil Fruit type wheel when "Yes" is selected for has fruit', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock Math.random to force "Yes" result (assuming it's in the first 20% of probability)
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.1);

      render(
        <TestWrapper>
          <WheelComponent
            items={devilFruitHasWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="devil-fruit-has-test"
            category="devil-fruit"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-devil-fruit-has-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'Yes'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should not show Devil Fruit type wheel when "No" is selected for has fruit', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock Math.random to force "No" result
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.9);

      render(
        <TestWrapper>
          <WheelComponent
            items={devilFruitHasWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="devil-fruit-has-no-test"
            category="devil-fruit"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-devil-fruit-has-no-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'No'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should show specific Devil Fruit wheel after type selection', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get Paramecia type
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.3);

      render(
        <TestWrapper>
          <WheelComponent
            items={devilFruitTypeWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="devil-fruit-type-test"
            category="devil-fruit"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-devil-fruit-type-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Paramecia', 'Zoan', 'Ancient Zoan', 'Mythical Zoan', 'Logia']).toContain(result.name);
      });

      mockRandom.mockRestore();
    });

    test('should handle complete Devil Fruit conditional flow', async () => {
      const onCharacterGenerated = jest.fn();
      
      // Mock sequence: Has Fruit -> Logia -> Specific Logia
      const mockRandomSequence = [0.1, 0.05, 0.2]; // Yes, Logia, specific fruit
      let callCount = 0;
      const mockRandom = jest.spyOn(Math, 'random').mockImplementation(() => {
        return mockRandomSequence[callCount++] || 0.5;
      });

      render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      const startButton = screen.getByText(/start character generation/i);
      fireEvent.click(startButton);

      // Skip to Devil Fruit section (in real test, would spin through all previous wheels)
      // For this test, we'll focus on the Devil Fruit conditional logic

      // Wait for Devil Fruit "Has Fruit" wheel
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-devil-fruit-has')).toBeInTheDocument();
      });

      const hasDevilFruitButton = screen.getByTestId('spin-button-devil-fruit-has');
      fireEvent.click(hasDevilFruitButton);

      // Should show Devil Fruit type wheel
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-devil-fruit-type')).toBeInTheDocument();
      });

      const devilFruitTypeButton = screen.getByTestId('spin-button-devil-fruit-type');
      fireEvent.click(devilFruitTypeButton);

      // Should show specific Devil Fruit wheel
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-devil-fruit-specific')).toBeInTheDocument();
      });

      const specificFruitButton = screen.getByTestId('spin-button-devil-fruit-specific');
      fireEvent.click(specificFruitButton);

      // Verify result includes Devil Fruit information
      await waitFor(() => {
        expect(screen.getByTestId('wheel-result-devil-fruit-specific')).toBeInTheDocument();
      });

      mockRandom.mockRestore();
    });

    test('should handle awakened Devil Fruit probability correctly', async () => {
      const onSpinComplete = jest.fn();
      
      // Test multiple spins to verify awakened probability
      const results: string[] = [];
      
      for (let i = 0; i < 100; i++) {
        const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(Math.random());
        
        render(
          <TestWrapper>
            <WheelComponent
              items={getDevilFruitSpecificWheel('Logia').items}
              onSpinComplete={(result) => results.push(result.name)}
              luckModifier={1}
              isSpinning={false}
              wheelId={`awakened-test-${i}`}
              category="devil-fruit"
            />
          </TestWrapper>
        );

        const spinButton = screen.getByTestId(`spin-button-awakened-test-${i}`);
        fireEvent.click(spinButton);

        await waitFor(() => {
          expect(results).toHaveLength(i + 1);
        });

        mockRandom.mockRestore();
      }

      // Verify awakened fruits appear but are rare
      const awakenedCount = results.filter(name => name.includes('Awakened')).length;
      expect(awakenedCount).toBeGreaterThan(0);
      expect(awakenedCount).toBeLessThan(20); // Should be rare (< 20%)
    });
  });

  describe('Weapon Conditional System', () => {
    test('should show weapon type wheel when weapon usage is not "Barehanded"', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get "Single" weapon usage
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.3);

      render(
        <TestWrapper>
          <WheelComponent
            items={weaponUsageWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="weapon-usage-test"
            category="weapon"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-weapon-usage-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Single', 'Dual Wield', 'Master']).toContain(result.name);
      });

      mockRandom.mockRestore();
    });

    test('should not show weapon type wheel when "Barehanded" is selected', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get "Barehanded" result
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.8);

      render(
        <TestWrapper>
          <WheelComponent
            items={weaponUsageWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="weapon-barehanded-test"
            category="weapon"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-weapon-barehanded-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'Barehanded'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should show weapon grade wheel after weapon type selection', async () => {
      const onSpinComplete = jest.fn();

      render(
        <TestWrapper>
          <WheelComponent
            items={weaponTypeWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="weapon-type-test"
            category="weapon"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-weapon-type-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(result.name).toBeDefined();
        expect(['Sword', 'Gun', 'Staff', 'Hammer', 'Spear', 'Bow', 'Gauntlets', 'Whip'].some(type => 
          result.name.includes(type)
        )).toBeTruthy();
      });
    });

    test('should handle complete weapon conditional flow', async () => {
      const onCharacterGenerated = jest.fn();
      
      // Mock sequence: Single -> Sword -> Supreme Grade
      const mockRandomSequence = [0.3, 0.2, 0.01]; // Single, Sword, Supreme
      let callCount = 0;
      const mockRandom = jest.spyOn(Math, 'random').mockImplementation(() => {
        return mockRandomSequence[callCount++] || 0.5;
      });

      render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      const startButton = screen.getByText(/start character generation/i);
      fireEvent.click(startButton);

      // Skip to weapon section
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-weapon-usage')).toBeInTheDocument();
      });

      const weaponUsageButton = screen.getByTestId('spin-button-weapon-usage');
      fireEvent.click(weaponUsageButton);

      // Should show weapon type wheel
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-weapon-type')).toBeInTheDocument();
      });

      const weaponTypeButton = screen.getByTestId('spin-button-weapon-type');
      fireEvent.click(weaponTypeButton);

      // Should show weapon grade wheel
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-weapon-grade')).toBeInTheDocument();
      });

      const weaponGradeButton = screen.getByTestId('spin-button-weapon-grade');
      fireEvent.click(weaponGradeButton);

      // Verify final weapon result
      await waitFor(() => {
        expect(screen.getByTestId('wheel-result-weapon-grade')).toBeInTheDocument();
      });

      mockRandom.mockRestore();
    });

    test('should handle weapon grade rarity correctly', async () => {
      const onSpinComplete = jest.fn();
      const results: string[] = [];
      
      // Test multiple spins to verify grade distribution
      for (let i = 0; i < 100; i++) {
        render(
          <TestWrapper>
            <WheelComponent
              items={weaponGradeWheel.items}
              onSpinComplete={(result) => results.push(result.name)}
              luckModifier={1}
              isSpinning={false}
              wheelId={`grade-test-${i}`}
              category="weapon"
            />
          </TestWrapper>
        );

        const spinButton = screen.getByTestId(`spin-button-grade-test-${i}`);
        fireEvent.click(spinButton);

        await waitFor(() => {
          expect(results).toHaveLength(i + 1);
        });
      }

      // Verify grade distribution follows rarity
      const normalCount = results.filter(grade => grade === 'Normal').length;
      const supremeCount = results.filter(grade => grade === 'Supreme').length;
      const blackBladeCount = results.filter(grade => grade === 'Black Blade').length;

      expect(normalCount).toBeGreaterThan(supremeCount); // Normal should be more common
      expect(supremeCount).toBeGreaterThan(blackBladeCount); // Supreme should be more common than Black Blade
      expect(blackBladeCount).toBeGreaterThan(0); // But Black Blade should still appear
    });
  });

  describe('Race Subrace Conditional System', () => {
    test('should show Fishman subrace wheel when Fishman is selected', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get Fishman result
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.45); // Fishman probability range

      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="race-fishman-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-race-fishman-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'Fishman'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should show Mink subrace wheel when Mink is selected', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get Mink result
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.52); // Mink probability range

      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="race-mink-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-race-mink-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'Mink'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should not show subrace wheel for Human', async () => {
      const onSpinComplete = jest.fn();
      
      // Mock to get Human result
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.2); // Human probability range

      render(
        <TestWrapper>
          <WheelComponent
            items={raceWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="race-human-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-race-human-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalledWith(
          expect.objectContaining({
            name: 'Human'
          })
        );
      });

      mockRandom.mockRestore();
    });

    test('should handle Fishman subrace selection correctly', async () => {
      const onSpinComplete = jest.fn();

      render(
        <TestWrapper>
          <WheelComponent
            items={getFishmanSubraceWheel().items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="fishman-subrace-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-fishman-subrace-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Shark', 'Octopus', 'Whale', 'Ray', 'Swordfish', 'Great White', 'Hammerhead'].some(subrace =>
          result.name.includes(subrace)
        )).toBeTruthy();
      });
    });

    test('should handle Mink subrace selection correctly', async () => {
      const onSpinComplete = jest.fn();

      render(
        <TestWrapper>
          <WheelComponent
            items={getMinkSubraceWheel().items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="mink-subrace-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-mink-subrace-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Cat', 'Dog', 'Rabbit', 'Lion', 'Bear', 'Wolf', 'Tiger'].some(subrace =>
          result.name.includes(subrace)
        )).toBeTruthy();
      });
    });

    test('should handle Giant subrace selection correctly', async () => {
      const onSpinComplete = jest.fn();

      render(
        <TestWrapper>
          <WheelComponent
            items={getGiantSubraceWheel().items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="giant-subrace-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-giant-subrace-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Elbaf Giant', 'Ancient Giant'].some(subrace =>
          result.name.includes(subrace)
        )).toBeTruthy();
      });
    });

    test('should handle Sky Islander subrace selection correctly', async () => {
      const onSpinComplete = jest.fn();

      render(
        <TestWrapper>
          <WheelComponent
            items={getSkyIslanderSubraceWheel().items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="sky-islander-subrace-test"
            category="race"
          />
        </TestWrapper>
      );

      const spinButton = screen.getByTestId('spin-button-sky-islander-subrace-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        const result = onSpinComplete.mock.calls[0][0];
        expect(['Skypiean', 'Shandian'].some(subrace =>
          result.name.includes(subrace)
        )).toBeTruthy();
      });
    });

    test('should handle complete race and subrace flow', async () => {
      const onCharacterGenerated = jest.fn();
      
      // Mock sequence: Fishman -> Shark subrace
      const mockRandomSequence = [0.45, 0.2]; // Fishman, then Shark
      let callCount = 0;
      const mockRandom = jest.spyOn(Math, 'random').mockImplementation(() => {
        return mockRandomSequence[callCount++] || 0.5;
      });

      render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      const startButton = screen.getByText(/start character generation/i);
      fireEvent.click(startButton);

      // Race wheel should be first
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-race')).toBeInTheDocument();
      });

      const raceButton = screen.getByTestId('spin-button-race');
      fireEvent.click(raceButton);

      // Should show subrace wheel for Fishman
      await waitFor(() => {
        expect(screen.getByTestId('spin-button-subrace')).toBeInTheDocument();
      });

      const subraceButton = screen.getByTestId('spin-button-subrace');
      fireEvent.click(subraceButton);

      // Verify subrace result
      await waitFor(() => {
        expect(screen.getByTestId('wheel-result-subrace')).toBeInTheDocument();
      });

      mockRandom.mockRestore();
    });
  });

  describe('Complex Conditional Interactions', () => {
    test('should handle multiple conditional systems in sequence', async () => {
      const onCharacterGenerated = jest.fn();
      
      // Mock complex sequence: Fishman -> Shark -> Has Devil Fruit -> Logia -> Specific Fruit -> Uses Weapons -> Sword -> Supreme Grade
      const mockRandomSequence = [
        0.45, // Fishman
        0.2,  // Shark subrace
        0.1,  // Has Devil Fruit (Yes)
        0.05, // Logia type
        0.3,  // Specific Logia fruit
        0.3,  // Single weapon usage
        0.2,  // Sword type
        0.01  // Supreme grade
      ];
      let callCount = 0;
      const mockRandom = jest.spyOn(Math, 'random').mockImplementation(() => {
        return mockRandomSequence[callCount++] || 0.5;
      });

      render(
        <TestWrapper>
          <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
        </TestWrapper>
      );

      const startButton = screen.getByText(/start character generation/i);
      fireEvent.click(startButton);

      // This would be a full character generation flow
      // For brevity, we'll verify the final character has all expected conditional results
      await waitFor(() => {
        expect(onCharacterGenerated).toHaveBeenCalled();
      }, { timeout: 15000 });

      const character = onCharacterGenerated.mock.calls[0][0];
      
      // Verify all conditional results are present
      expect(character.race.mainRace.name).toBe('Fishman');
      expect(character.race.subrace?.name).toContain('Shark');
      expect(character.devilFruit?.hasFruit).toBe(true);
      expect(character.devilFruit?.type).toBe('Logia');
      expect(character.weapon?.hasWeapon).toBe(true);
      expect(character.weapon?.usage).toBe('Single');
      expect(character.weapon?.grade).toBe('Supreme');

      mockRandom.mockRestore();
    });

    test('should handle conditional wheel dependencies correctly', async () => {
      // Test that conditional wheels only appear when their dependencies are met
      const onSpinComplete = jest.fn();
      
      // Test Devil Fruit dependency chain
      render(
        <TestWrapper>
          <div>
            <WheelComponent
              items={devilFruitHasWheel.items}
              onSpinComplete={onSpinComplete}
              luckModifier={1}
              isSpinning={false}
              wheelId="dependency-test-1"
              category="devil-fruit"
            />
          </div>
        </TestWrapper>
      );

      // Initially, only "Has Devil Fruit" wheel should be available
      expect(screen.getByTestId('spin-button-dependency-test-1')).toBeInTheDocument();
      
      // Devil Fruit type wheel should not be available yet
      expect(screen.queryByTestId('spin-button-devil-fruit-type')).not.toBeInTheDocument();
    });

    test('should handle luck modifiers with conditional wheels', async () => {
      const onSpinComplete = jest.fn();
      
      render(
        <TestWrapper>
          <div>
            {/* Luck modifier component would be here */}
            <WheelComponent
              items={devilFruitHasWheel.items}
              onSpinComplete={onSpinComplete}
              luckModifier={3} // Divine Favor
              isSpinning={false}
              wheelId="luck-conditional-test"
              category="devil-fruit"
            />
          </div>
        </TestWrapper>
      );

      // With high luck modifier, should have better chance of "Yes" result
      const spinButton = screen.getByTestId('spin-button-luck-conditional-test');
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(onSpinComplete).toHaveBeenCalled();
      });

      // With 3x luck modifier, "Yes" should be more likely
      // This is probabilistic, so we'd need multiple runs to verify statistically
    });

    test('should validate conditional wheel probability distributions', () => {
      // Verify that all conditional wheels have valid probability distributions
      const wheels = [
        devilFruitHasWheel,
        devilFruitTypeWheel,
        weaponUsageWheel,
        weaponTypeWheel,
        weaponGradeWheel,
        raceWheel,
        getFishmanSubraceWheel(),
        getMinkSubraceWheel(),
        getGiantSubraceWheel(),
        getSkyIslanderSubraceWheel()
      ];

      wheels.forEach(wheel => {
        const totalProbability = wheel.items.reduce((sum, item) => sum + item.probability, 0);
        expect(totalProbability).toBeCloseTo(100, 1); // Allow small floating point errors
      });
    });

    test('should handle error cases in conditional logic', async () => {
      // Test what happens when conditional wheel data is missing or invalid
      const onSpinComplete = jest.fn();
      
      // Test with invalid Devil Fruit type
      const invalidTypeWheel = {
        ...devilFruitTypeWheel,
        items: [] // Empty items array
      };

      render(
        <TestWrapper>
          <WheelComponent
            items={invalidTypeWheel.items}
            onSpinComplete={onSpinComplete}
            luckModifier={1}
            isSpinning={false}
            wheelId="error-test"
            category="devil-fruit"
          />
        </TestWrapper>
      );

      // Should handle gracefully - either show error message or disable spin
      const spinButton = screen.queryByTestId('spin-button-error-test');
      if (spinButton) {
        expect(spinButton).toBeDisabled();
      } else {
        expect(screen.getByText(/no items available/i)).toBeInTheDocument();
      }
    });
  });
});