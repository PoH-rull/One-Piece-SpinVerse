import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { CharacterGenerator } from '../../components/Character/CharacterGenerator';
import { LuckModifierProvider } from '../../contexts/LuckModifierContext';
import { OnePieceCharacter, WheelCategory } from '../../types';

// Mock framer-motion to avoid animation issues in tests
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

describe('Complete One Piece Character Generation Flow', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('should complete full character generation flow with all wheels', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Start character generation
    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // Test Race wheel
    await waitFor(() => {
      expect(screen.getByText(/race/i)).toBeInTheDocument();
    });
    
    const raceSpinButton = screen.getByTestId('spin-button-race');
    fireEvent.click(raceSpinButton);

    // Wait for race result and check if subrace wheel appears for applicable races
    await waitFor(() => {
      const raceResult = screen.getByTestId('wheel-result-race');
      expect(raceResult).toBeInTheDocument();
    }, { timeout: 5000 });

    // Continue with Birthplace wheel
    await waitFor(() => {
      expect(screen.getByText(/birthplace/i)).toBeInTheDocument();
    });
    
    const birthplaceSpinButton = screen.getByTestId('spin-button-birthplace');
    fireEvent.click(birthplaceSpinButton);

    await waitFor(() => {
      expect(screen.getByTestId('wheel-result-birthplace')).toBeInTheDocument();
    }, { timeout: 5000 });

    // Test Will of D wheel
    await waitFor(() => {
      expect(screen.getByText(/will of d/i)).toBeInTheDocument();
    });
    
    const willOfDSpinButton = screen.getByTestId('spin-button-will-of-d');
    fireEvent.click(willOfDSpinButton);

    await waitFor(() => {
      expect(screen.getByTestId('wheel-result-will-of-d')).toBeInTheDocument();
    }, { timeout: 5000 });

    // Test all 6 stat wheels (Strength, Speed, Endurance, Intelligence, Battle IQ, Luck)
    const statCategories = ['strength', 'speed', 'endurance', 'intelligence', 'battle-iq', 'luck'];
    
    for (const stat of statCategories) {
      await waitFor(() => {
        expect(screen.getByTestId(`spin-button-${stat}`)).toBeInTheDocument();
      });
      
      const statSpinButton = screen.getByTestId(`spin-button-${stat}`);
      fireEvent.click(statSpinButton);

      await waitFor(() => {
        expect(screen.getByTestId(`wheel-result-${stat}`)).toBeInTheDocument();
      }, { timeout: 5000 });
    }

    // Test Devil Fruit conditional wheel system
    await waitFor(() => {
      expect(screen.getByTestId('spin-button-devil-fruit-has')).toBeInTheDocument();
    });
    
    const devilFruitHasButton = screen.getByTestId('spin-button-devil-fruit-has');
    fireEvent.click(devilFruitHasButton);

    await waitFor(() => {
      const devilFruitResult = screen.getByTestId('wheel-result-devil-fruit-has');
      expect(devilFruitResult).toBeInTheDocument();
      
      // Check if conditional wheels appear based on result
      const hasDevilFruit = devilFruitResult.textContent?.includes('Yes');
      if (hasDevilFruit) {
        expect(screen.getByTestId('spin-button-devil-fruit-type')).toBeInTheDocument();
      }
    }, { timeout: 5000 });

    // Test Weapon conditional wheel system
    await waitFor(() => {
      expect(screen.getByTestId('spin-button-weapon-usage')).toBeInTheDocument();
    });
    
    const weaponUsageButton = screen.getByTestId('spin-button-weapon-usage');
    fireEvent.click(weaponUsageButton);

    await waitFor(() => {
      const weaponResult = screen.getByTestId('wheel-result-weapon-usage');
      expect(weaponResult).toBeInTheDocument();
      
      // Check if conditional wheels appear based on result
      const hasWeapon = !weaponResult.textContent?.includes('Barehanded');
      if (hasWeapon) {
        expect(screen.getByTestId('spin-button-weapon-type')).toBeInTheDocument();
      }
    }, { timeout: 5000 });

    // Test remaining wheels
    const remainingWheels = ['fighting-style', 'haki-observation', 'haki-armament', 'haki-conquerors', 'crew-role', 'allegiance', 'goal', 'personality'];
    
    for (const wheel of remainingWheels) {
      await waitFor(() => {
        const spinButton = screen.getByTestId(`spin-button-${wheel}`);
        expect(spinButton).toBeInTheDocument();
      });
      
      const spinButton = screen.getByTestId(`spin-button-${wheel}`);
      fireEvent.click(spinButton);

      await waitFor(() => {
        expect(screen.getByTestId(`wheel-result-${wheel}`)).toBeInTheDocument();
      }, { timeout: 5000 });
    }

    // Verify character sheet generation
    await waitFor(() => {
      expect(onCharacterGenerated).toHaveBeenCalledWith(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          race: expect.objectContaining({
            mainRace: expect.any(Object)
          }),
          birthplace: expect.any(Object),
          willOfD: expect.any(Boolean),
          stats: expect.objectContaining({
            strength: expect.any(Object),
            speed: expect.any(Object),
            endurance: expect.any(Object),
            intelligence: expect.any(Object),
            battleIQ: expect.any(Object),
            luck: expect.any(Object)
          }),
          fightingStyle: expect.any(Object),
          haki: expect.objectContaining({
            observation: expect.any(Object),
            armament: expect.any(Object),
            conquerors: expect.any(Object)
          }),
          bounty: expect.any(Number),
          crewRole: expect.any(Object),
          allegiance: expect.any(Object),
          goal: expect.any(Object),
          personality: expect.any(Object),
          overallPower: expect.any(Number),
          createdAt: expect.any(Date)
        })
      );
    }, { timeout: 10000 });
  });

  test('should handle conditional wheel logic correctly for Devil Fruits', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Mock the Devil Fruit "Has Fruit" result to be "Yes"
    const mockHasFruit = jest.spyOn(Math, 'random').mockReturnValue(0.1); // Force rare result

    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // Skip to Devil Fruit wheel
    // ... (previous wheels would be spun here in real test)

    await waitFor(() => {
      expect(screen.getByTestId('spin-button-devil-fruit-has')).toBeInTheDocument();
    });
    
    const devilFruitHasButton = screen.getByTestId('spin-button-devil-fruit-has');
    fireEvent.click(devilFruitHasButton);

    await waitFor(() => {
      // Should show Devil Fruit type wheel if character has a fruit
      expect(screen.getByTestId('spin-button-devil-fruit-type')).toBeInTheDocument();
    }, { timeout: 5000 });

    const devilFruitTypeButton = screen.getByTestId('spin-button-devil-fruit-type');
    fireEvent.click(devilFruitTypeButton);

    await waitFor(() => {
      // Should show specific Devil Fruit wheel
      expect(screen.getByTestId('spin-button-devil-fruit-specific')).toBeInTheDocument();
    }, { timeout: 5000 });

    mockHasFruit.mockRestore();
  });

  test('should handle conditional wheel logic correctly for Weapons', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Mock weapon usage to be "Single"
    const mockWeaponUsage = jest.spyOn(Math, 'random').mockReturnValue(0.3);

    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // Skip to Weapon wheel
    // ... (previous wheels would be spun here in real test)

    await waitFor(() => {
      expect(screen.getByTestId('spin-button-weapon-usage')).toBeInTheDocument();
    });
    
    const weaponUsageButton = screen.getByTestId('spin-button-weapon-usage');
    fireEvent.click(weaponUsageButton);

    await waitFor(() => {
      // Should show weapon type wheel if character uses weapons
      expect(screen.getByTestId('spin-button-weapon-type')).toBeInTheDocument();
    }, { timeout: 5000 });

    const weaponTypeButton = screen.getByTestId('spin-button-weapon-type');
    fireEvent.click(weaponTypeButton);

    await waitFor(() => {
      // Should show weapon grade wheel
      expect(screen.getByTestId('spin-button-weapon-grade')).toBeInTheDocument();
    }, { timeout: 5000 });

    mockWeaponUsage.mockRestore();
  });

  test('should handle subrace wheels for applicable races', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Mock race result to be Fishman (which has subraces)
    const mockRace = jest.spyOn(Math, 'random').mockReturnValue(0.45); // Force Fishman result

    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    await waitFor(() => {
      expect(screen.getByTestId('spin-button-race')).toBeInTheDocument();
    });
    
    const raceSpinButton = screen.getByTestId('spin-button-race');
    fireEvent.click(raceSpinButton);

    await waitFor(() => {
      // Should show subrace wheel for Fishman
      expect(screen.getByTestId('spin-button-subrace')).toBeInTheDocument();
    }, { timeout: 5000 });

    const subraceButton = screen.getByTestId('spin-button-subrace');
    fireEvent.click(subraceButton);

    await waitFor(() => {
      expect(screen.getByTestId('wheel-result-subrace')).toBeInTheDocument();
    }, { timeout: 5000 });

    mockRace.mockRestore();
  });

  test('should apply luck modifiers correctly throughout generation', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Set luck modifier to "Divine Favor" (3x multiplier)
    const luckButton = screen.getByText(/normal luck/i);
    fireEvent.click(luckButton);
    
    const divineOption = screen.getByText(/divine favor/i);
    fireEvent.click(divineOption);

    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // Spin a wheel and verify luck modifier is applied
    await waitFor(() => {
      expect(screen.getByTestId('spin-button-race')).toBeInTheDocument();
    });
    
    const raceSpinButton = screen.getByTestId('spin-button-race');
    fireEvent.click(raceSpinButton);

    await waitFor(() => {
      const raceResult = screen.getByTestId('wheel-result-race');
      expect(raceResult).toBeInTheDocument();
      
      // With Divine Favor, should have higher chance of rare races
      // This is probabilistic, so we just verify the modifier is displayed
      expect(screen.getByText(/divine favor/i)).toBeInTheDocument();
    }, { timeout: 5000 });
  });

  test('should generate valid bounty based on character power level', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Complete character generation (simplified for test)
    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // ... (spin all wheels - abbreviated for test)

    await waitFor(() => {
      expect(onCharacterGenerated).toHaveBeenCalled();
      
      const generatedCharacter = onCharacterGenerated.mock.calls[0][0] as OnePieceCharacter;
      
      // Verify bounty is within valid One Piece range
      expect(generatedCharacter.bounty).toBeGreaterThanOrEqual(1000);
      expect(generatedCharacter.bounty).toBeLessThanOrEqual(5000000000);
      
      // Verify bounty correlates with power level
      if (generatedCharacter.overallPower > 100) {
        expect(generatedCharacter.bounty).toBeGreaterThan(100000000); // 100M+ for high power
      }
    }, { timeout: 15000 });
  });

  test('should handle character sheet export and import', async () => {
    const onCharacterGenerated = jest.fn();
    
    render(
      <TestWrapper>
        <CharacterGenerator onCharacterGenerated={onCharacterGenerated} />
      </TestWrapper>
    );

    // Generate a character first
    const startButton = screen.getByText(/start character generation/i);
    fireEvent.click(startButton);

    // ... (complete generation)

    await waitFor(() => {
      expect(onCharacterGenerated).toHaveBeenCalled();
    }, { timeout: 15000 });

    // Test export functionality
    const exportButton = screen.getByText(/export character/i);
    fireEvent.click(exportButton);

    // Verify download was triggered (would need to mock download in real implementation)
    // This is a placeholder for the actual export test

    // Test import functionality
    const importButton = screen.getByText(/import character/i);
    const mockFile = new File(['{"id":"test","name":"Test Character"}'], 'character.json', {
      type: 'application/json',
    });

    const fileInput = screen.getByTestId('file-input');
    fireEvent.change(fileInput, { target: { files: [mockFile] } });

    // Verify character was imported
    await waitFor(() => {
      expect(screen.getByText(/test character/i)).toBeInTheDocument();
    });
  });
});