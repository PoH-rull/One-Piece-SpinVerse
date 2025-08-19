// One Piece Character Generator component managing all 13+ wheel categories in sequence
import React, { useState, useCallback, useEffect } from 'react';
import { OnePieceCharacter, RaceResult, OnePieceStats, DevilFruitResult, WeaponResult, HakiAbilities, StatResult } from '../../types/character';
import { WheelItem, WheelConfig } from '../../types/core';
import WheelComponent from '../Wheel/WheelComponent';
import { useLuckModifier } from '../../contexts/LuckModifierContext';
import { 
  raceWheelConfig, 
  birthplaceWheelConfig, 
  willOfDWheelConfig,
  statsWheelConfigs,
  fightingStyleWheelConfig,
  hakiWheelConfigs,
  crewRoleWheelConfig,
  allegianceWheelConfig,
  goalWheelConfig,
  personalityWheelConfig,
  devilFruitWheelConfig,
  weaponWheelConfig
} from '../../data/wheels';
import { generatePirateName, validateCustomName } from '../../utils/nameGeneration';
import { calculateBounty } from '../../utils/bountyCalculation';
import { generateHakiAbilities } from '../../utils/hakiGeneration';
import { calculateOverallPower } from '../../utils/powerCalculation';
import { getNextConditionalWheel } from '../../utils/conditionalWheels';
import { addCharacterToCollection, downloadCharacterSheet } from '../../utils/characterStorage';
import styles from './CharacterGenerator.module.scss';

interface CharacterGenerationState {
  currentStep: number;
  completedSteps: Set<number>;
  results: { [key: string]: WheelItem | WheelItem[] };
  character?: OnePieceCharacter;
  customName?: string;
  isGenerating: boolean;
  conditionalWheels: WheelConfig[];
  currentConditionalIndex: number;
}

const GENERATION_STEPS = [
  { id: 'race', name: 'Race', wheel: raceWheelConfig },
  { id: 'birthplace', name: 'Birthplace', wheel: birthplaceWheelConfig },
  { id: 'will_of_d', name: 'Will of D.', wheel: willOfDWheelConfig },
  { id: 'strength', name: 'Strength', wheel: statsWheelConfigs[0] },
  { id: 'speed', name: 'Speed', wheel: statsWheelConfigs[1] },
  { id: 'endurance', name: 'Endurance', wheel: statsWheelConfigs[2] },
  { id: 'intelligence', name: 'Intelligence', wheel: statsWheelConfigs[3] },
  { id: 'battle_iq', name: 'Battle IQ', wheel: statsWheelConfigs[4] },
  { id: 'luck', name: 'Luck', wheel: statsWheelConfigs[5] },
  { id: 'devil_fruit', name: 'Devil Fruit', wheel: devilFruitWheelConfig },
  { id: 'weapon', name: 'Weapon', wheel: weaponWheelConfig },
  { id: 'fighting_style', name: 'Fighting Style', wheel: fightingStyleWheelConfig },
  { id: 'observation_haki', name: 'Observation Haki', wheel: hakiWheelConfigs[0] },
  { id: 'armament_haki', name: 'Armament Haki', wheel: hakiWheelConfigs[1] },
  { id: 'conquerors_haki', name: 'Conqueror\'s Haki', wheel: hakiWheelConfigs[2] },
  { id: 'allegiance', name: 'Allegiance', wheel: allegianceWheelConfig },
  { id: 'crew_role', name: 'Crew Role', wheel: crewRoleWheelConfig },
  { id: 'goal', name: 'Goal/Dream', wheel: goalWheelConfig },
  { id: 'personality', name: 'Personality', wheel: personalityWheelConfig }
];

const CharacterGenerator: React.FC = () => {
  const { currentLuckModifier } = useLuckModifier();
  const [state, setState] = useState<CharacterGenerationState>({
    currentStep: 0,
    completedSteps: new Set(),
    results: {},
    isGenerating: false,
    conditionalWheels: [],
    currentConditionalIndex: -1
  });
  const [isAutoSpinning, setIsAutoSpinning] = useState(false);
  
  // Safety: Stop auto-spin if it gets stuck
  useEffect(() => {
    if (isAutoSpinning) {
      const safetyTimer = setTimeout(() => {
        console.warn('Auto-spin safety timeout triggered');
        setIsAutoSpinning(false);
      }, 30000); // 30 second safety timeout
      
      return () => clearTimeout(safetyTimer);
    }
  }, [isAutoSpinning, state.currentStep]);

  const handleWheelComplete = useCallback(async (result: WheelItem) => {
    try {
      const currentStepConfig = GENERATION_STEPS[state.currentStep];
      
      if (!result || !currentStepConfig) {
        console.error('Invalid result or step config:', { result, currentStepConfig });
        return;
      }
      
      setState(prev => ({
        ...prev,
        results: {
          ...prev.results,
          [currentStepConfig.id]: result
        },
        completedSteps: new Set([...Array.from(prev.completedSteps), prev.currentStep])
      }));

      // Handle conditional wheels (Devil Fruit, Weapon, Race subraces)
      const conditionalResult = getNextConditionalWheel(result, currentStepConfig.wheel.conditionalWheels);
      
      if (conditionalResult.shouldTrigger && conditionalResult.nextWheel) {
        // Add conditional wheel to the queue
        setState(prev => ({
          ...prev,
          conditionalWheels: [...prev.conditionalWheels, conditionalResult.nextWheel!],
          currentConditionalIndex: prev.conditionalWheels.length
        }));
        
        // If auto-spinning, trigger conditional wheel after a short delay
        if (isAutoSpinning) {
          setTimeout(() => {
            // The conditional wheel will auto-spin when it mounts
          }, 3000);
        }
        return; // Don't move to next main step yet
      }

      // Check if we have conditional wheels to process
      if (state.conditionalWheels.length > 0 && state.currentConditionalIndex >= 0) {
        // We're in a conditional wheel, check if there are more
        const currentConditional = state.conditionalWheels[state.currentConditionalIndex];
        const nextConditionalResult = getNextConditionalWheel(result, currentConditional.conditionalWheels);
        
        if (nextConditionalResult.shouldTrigger && nextConditionalResult.nextWheel) {
          // Add another conditional wheel
          setState(prev => ({
            ...prev,
            conditionalWheels: [...prev.conditionalWheels, nextConditionalResult.nextWheel!],
            currentConditionalIndex: prev.conditionalWheels.length
          }));
          
          if (isAutoSpinning) {
            setTimeout(() => {
              // The next conditional wheel will auto-spin when it mounts
            }, 3000);
          }
          return;
        } else {
          // No more conditional wheels, clear them and move to next main step
          setState(prev => ({
            ...prev,
            conditionalWheels: [],
            currentConditionalIndex: -1
          }));
        }
      }

      // Move to next step or complete generation
      if (state.currentStep < GENERATION_STEPS.length - 1) {
        setState(prev => ({
          ...prev,
          currentStep: prev.currentStep + 1
        }));
        
        // If auto-spinning, trigger next wheel after a short delay
        if (isAutoSpinning) {
          setTimeout(() => {
            // The next wheel will auto-spin when it mounts
          }, 3000); // 3 second delay between wheels
        }
      } else {
        // All wheels completed, generate character sheet
        setIsAutoSpinning(false);
        await generateCharacterSheet();
      }
    } catch (error) {
      console.error('Error in handleWheelComplete:', error);
      setIsAutoSpinning(false); // Stop auto-spin on error
    }
  }, [state.currentStep, currentLuckModifier.multiplier, isAutoSpinning]);

  const generateCharacterSheet = useCallback(async () => {
    setState(prev => ({ ...prev, isGenerating: true }));

    try {
      // Compile all results into character
      const results = state.results;
      
      // Generate character name
      const generatedName = generatePirateName();
      
      // Build race result
      const raceResult: RaceResult = {
        mainRace: results.race as WheelItem,
        subrace: results.subrace as WheelItem | undefined
      };

      // Build stats
      const stats: OnePieceStats = {
        strength: createStatResult(results.strength as WheelItem),
        speed: createStatResult(results.speed as WheelItem),
        endurance: createStatResult(results.endurance as WheelItem),
        intelligence: createStatResult(results.intelligence as WheelItem),
        battleIQ: createStatResult(results.battle_iq as WheelItem),
        luck: createStatResult(results.luck as WheelItem)
      };

      // Build Devil Fruit result
      const devilFruit: DevilFruitResult = {
        hasFruit: (results.devil_fruit as WheelItem).id === 'has_fruit',
        type: results.devil_fruit_type ? (results.devil_fruit_type as WheelItem).name as any : undefined,
        name: results.devil_fruit_specific ? (results.devil_fruit_specific as WheelItem).name : undefined
      };

      // Build weapon result
      const weapon: WeaponResult = {
        hasWeapon: (results.weapon as WheelItem).id !== 'barehanded',
        usage: results.weapon ? (results.weapon as WheelItem).name as any : undefined,
        type: results.weapon_type as WheelItem | undefined,
        grade: results.weapon_grade ? (results.weapon_grade as WheelItem).name as any : undefined
      };

      // Build Haki abilities
      const haki: HakiAbilities = generateHakiAbilities(
        results.observation_haki as WheelItem,
        results.armament_haki as WheelItem,
        results.conquerors_haki as WheelItem
      );

      // Create character
      const character: OnePieceCharacter = {
        id: `char_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: state.customName || generatedName.fullName,
        race: raceResult,
        birthplace: results.birthplace as WheelItem,
        willOfD: getWillOfDValue(results.will_of_d as WheelItem),
        stats,
        devilFruit,
        weapon,
        fightingStyle: results.fighting_style as WheelItem,
        haki,
        bounty: 0, // Will be calculated
        crewRole: results.crew_role as WheelItem,
        allegiance: results.allegiance as WheelItem,
        goal: results.goal as WheelItem,
        personality: results.personality as WheelItem,
        overallPower: 0, // Will be calculated
        createdAt: new Date()
      };

      // Calculate bounty and power
      const bountyCalc = calculateBounty(character);
      const powerCalc = calculateOverallPower(character);
      
      character.bounty = bountyCalc.finalBounty;
      character.overallPower = powerCalc.totalPower;

      setState(prev => ({
        ...prev,
        character,
        isGenerating: false
      }));

      // Automatically save to collection
      const saveResult = addCharacterToCollection(character);
      if (!saveResult.success) {
        console.warn('Failed to save character to collection:', saveResult.error);
      }

    } catch (error) {
      console.error('Error generating character:', error);
      setState(prev => ({ ...prev, isGenerating: false }));
    }
  }, [state.results, state.customName]);

  const createStatResult = (wheelItem: WheelItem): StatResult => ({
    tier: wheelItem.tier || 1,
    label: wheelItem.name,
    rarity: wheelItem.rarity,
    powerValue: wheelItem.powerLevel || 1
  });

  const getWillOfDValue = (wheelItem: WheelItem): boolean | null => {
    switch (wheelItem.id) {
      case 'yes': return true;
      case 'no': return false;
      case 'unknown': return null;
      default: return false;
    }
  };

  const handleCustomNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const name = event.target.value;
    const validation = validateCustomName(name);
    
    if (validation.isValid || name === '') {
      setState(prev => ({ ...prev, customName: name }));
    }
  };

  const resetGeneration = () => {
    setState({
      currentStep: 0,
      completedSteps: new Set(),
      results: {},
      isGenerating: false,
      conditionalWheels: [],
      currentConditionalIndex: -1
    });
    setIsAutoSpinning(false);
  };

  // Determine which wheel to show: conditional wheel or main step wheel
  const getCurrentWheelConfig = (): WheelConfig => {
    if (state.conditionalWheels.length > 0 && state.currentConditionalIndex >= 0) {
      return state.conditionalWheels[state.currentConditionalIndex];
    }
    return GENERATION_STEPS[state.currentStep].wheel;
  };

  const currentWheelConfig = getCurrentWheelConfig();
  const currentStepConfig = GENERATION_STEPS[state.currentStep];
  const isComplete = state.character !== undefined;
  const isShowingConditionalWheel = state.conditionalWheels.length > 0 && state.currentConditionalIndex >= 0;

  if (isComplete && state.character) {
    return (
      <div className={styles.characterGenerator}>
        <div className={styles.characterSheet}>
          <h2>Character Generated!</h2>
          <CharacterSheet character={state.character} />
          <div className={styles.generationActions}>
            <button onClick={resetGeneration} className={styles.btnSecondary}>
              Generate New Character
            </button>
            <button 
              onClick={() => downloadCharacterSheet(state.character!)} 
              className={styles.btnPrimary}
            >
              Download Character Sheet
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (state.isGenerating) {
    return (
      <div className={styles.characterGenerator}>
        <div className={styles.generatingOverlay}>
          <h2>Generating Character Sheet...</h2>
          <div className={styles.loadingSpinner}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.characterGenerator}>
      <div className={styles.generationHeader}>
        <h1>One Piece Character Generator</h1>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${(state.currentStep / GENERATION_STEPS.length) * 100}%` }}
          />
        </div>
        <p>
          Step {state.currentStep + 1} of {GENERATION_STEPS.length}: {currentStepConfig.name}
          {isShowingConditionalWheel && (
            <span className={styles.conditionalIndicator}>
              → {currentWheelConfig.name}
            </span>
          )}
        </p>
        
        <div className={styles.autoSpinControls}>
          <button
            onClick={() => setIsAutoSpinning(!isAutoSpinning)}
            className={`${styles.autoSpinButton} ${isAutoSpinning ? styles.active : ''}`}
          >
            {isAutoSpinning ? '⏸️ Stop Auto-Spin' : '🎯 Auto-Spin Full Character'}
          </button>
          {isAutoSpinning && (
            <p className={styles.autoSpinInfo}>
              ✨ Auto-spinning enabled! Sit back and watch your character come to life!
            </p>
          )}
        </div>
      </div>

      {state.currentStep === 0 && (
        <div className={styles.nameInput}>
          <label htmlFor="custom-name">Custom Name (optional):</label>
          <input
            id="custom-name"
            type="text"
            value={state.customName || ''}
            onChange={handleCustomNameChange}
            placeholder="Leave empty for auto-generated name"
            maxLength={50}
          />
        </div>
      )}

      <div className={styles.wheelContainer}>
        <WheelComponent
          key={`${currentWheelConfig.id}-${state.currentStep}-${state.currentConditionalIndex}`}
          items={currentWheelConfig.items}
          onSpinComplete={handleWheelComplete}
          luckModifier={currentLuckModifier.multiplier}
          isSpinning={false}
          wheelId={currentWheelConfig.id}
          category={currentWheelConfig.category}
          autoSpin={isAutoSpinning}
        />
      </div>

      <div className={styles.completedResults}>
        <h3>Results So Far:</h3>
        <div className={styles.resultsGrid}>
          {Array.from(state.completedSteps).map(stepIndex => {
            const step = GENERATION_STEPS[stepIndex];
            const result = state.results[step.id] as WheelItem;
            if (!result) return null;
            
            return (
              <div key={step.id} className={styles.resultItem}>
                <span className={styles.resultLabel}>{step.name}:</span>
                <span className={styles.resultValue} style={{ color: result.color || '#FFD700' }}>
                  {result.icon || '🎯'} {result.name || 'Unknown'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Character Sheet Display Component
const CharacterSheet: React.FC<{ character: OnePieceCharacter }> = ({ character }) => {
  if (!character) {
    return <div>Loading character...</div>;
  }

  const bountyCalc = calculateBounty(character);
  const powerCalc = calculateOverallPower(character);

  return (
    <div className={styles.characterSheetDisplay}>
      <div className={styles.characterHeader}>
        <h3>{character.name || 'Unknown Pirate'}</h3>
        <div className={styles.characterBasicInfo}>
          <p><strong>Race:</strong> {character.race?.mainRace?.name || 'Unknown'} {character.race?.subrace?.name || ''}</p>
          <p><strong>Birthplace:</strong> {character.birthplace?.name || 'Unknown'}</p>
          <p><strong>Will of D.:</strong> {character.willOfD === true ? 'Yes' : character.willOfD === null ? 'Unknown' : 'No'}</p>
          <p><strong>Bounty:</strong> {bountyCalc.finalBounty > 0 ? `${bountyCalc.finalBounty.toLocaleString()} Berry` : 'No Bounty'}</p>
          <p><strong>Overall Power:</strong> {powerCalc.totalPower}</p>
        </div>
      </div>

      <div className={styles.characterSections}>
        <div className={styles.statsSection}>
          <h4>Stats</h4>
          <div className={styles.statsGrid}>
            <div>Strength: {character.stats?.strength?.label || 'Unknown'} (Tier {character.stats?.strength?.tier || 0})</div>
            <div>Speed: {character.stats?.speed?.label || 'Unknown'} (Tier {character.stats?.speed?.tier || 0})</div>
            <div>Endurance: {character.stats?.endurance?.label || 'Unknown'} (Tier {character.stats?.endurance?.tier || 0})</div>
            <div>Intelligence: {character.stats?.intelligence?.label || 'Unknown'} (Tier {character.stats?.intelligence?.tier || 0})</div>
            <div>Battle IQ: {character.stats?.battleIQ?.label || 'Unknown'} (Tier {character.stats?.battleIQ?.tier || 0})</div>
            <div>Luck: {character.stats?.luck?.label || 'Unknown'} (Tier {character.stats?.luck?.tier || 0})</div>
          </div>
        </div>

        <div className={styles.abilitiesSection}>
          <h4>Abilities</h4>
          <p><strong>Devil Fruit:</strong> {character.devilFruit?.hasFruit ? `${character.devilFruit.type} - ${character.devilFruit.name}` : 'None'}</p>
          <p><strong>Weapon:</strong> {character.weapon?.hasWeapon ? `${character.weapon.usage} ${character.weapon.type?.name} (${character.weapon.grade})` : 'Barehanded'}</p>
          <p><strong>Fighting Style:</strong> {character.fightingStyle?.name || 'Unknown'}</p>
          
          <div className={styles.hakiSection}>
            <h5>Haki</h5>
            <p>Observation: {character.haki?.observation?.mastery || 'None'} (Level {character.haki?.observation?.level || 0})</p>
            <p>Armament: {character.haki?.armament?.mastery || 'None'} (Level {character.haki?.armament?.level || 0})</p>
            <p>Conqueror's: {character.haki?.conquerors ? `${character.haki.conquerors.mastery} (Level ${character.haki.conquerors.level})` : 'None'}</p>
          </div>
        </div>

        <div className={styles.backgroundSection}>
          <h4>Background</h4>
          <p><strong>Crew Role:</strong> {character.crewRole?.name || 'Unknown'}</p>
          <p><strong>Allegiance:</strong> {character.allegiance?.name || 'Unknown'}</p>
          <p><strong>Goal/Dream:</strong> {character.goal?.name || 'Unknown'}</p>
          <p><strong>Personality:</strong> {character.personality?.name || 'Unknown'}</p>
        </div>
      </div>
    </div>
  );
};

// Remove the old download function as it's now in characterStorage.ts

export default CharacterGenerator;