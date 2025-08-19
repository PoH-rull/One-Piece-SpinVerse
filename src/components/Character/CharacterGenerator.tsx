// One Piece Character Generator component managing all 13+ wheel categories in sequence
import React, { useState, useCallback, useContext } from 'react';
import { OnePieceCharacter, RaceResult, OnePieceStats, DevilFruitResult, WeaponResult, HakiAbilities, StatResult } from '../../types/character';
import { WheelItem, WheelConfig } from '../../types/core';
import { WheelComponent } from '../Wheel/WheelComponent';
import { LuckModifierContext } from '../../contexts/LuckModifierContext';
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
import { handleConditionalWheels } from '../../utils/conditionalWheels';
import { addCharacterToCollection, downloadCharacterSheet } from '../../utils/characterStorage';
import styles from './CharacterGenerator.module.scss';

interface CharacterGenerationState {
  currentStep: number;
  completedSteps: Set<number>;
  results: { [key: string]: WheelItem | WheelItem[] };
  character?: OnePieceCharacter;
  customName?: string;
  isGenerating: boolean;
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
  { id: 'crew_role', name: 'Crew Role', wheel: crewRoleWheelConfig },
  { id: 'allegiance', name: 'Allegiance', wheel: allegianceWheelConfig },
  { id: 'goal', name: 'Goal/Dream', wheel: goalWheelConfig },
  { id: 'personality', name: 'Personality', wheel: personalityWheelConfig }
];

const CharacterGenerator: React.FC = () => {
  const { currentModifier } = useContext(LuckModifierContext);
  const [state, setState] = useState<CharacterGenerationState>({
    currentStep: 0,
    completedSteps: new Set(),
    results: {},
    isGenerating: false
  });

  const handleWheelComplete = useCallback(async (result: WheelItem) => {
    const currentStepConfig = GENERATION_STEPS[state.currentStep];
    
    setState(prev => ({
      ...prev,
      results: {
        ...prev.results,
        [currentStepConfig.id]: result
      },
      completedSteps: new Set([...prev.completedSteps, prev.currentStep])
    }));

    // Handle conditional wheels (Devil Fruit, Weapon, Race subraces)
    const conditionalResults = await handleConditionalWheels(
      currentStepConfig.wheel,
      result,
      currentModifier.multiplier
    );

    if (conditionalResults.length > 0) {
      setState(prev => ({
        ...prev,
        results: {
          ...prev.results,
          ...conditionalResults.reduce((acc, condResult) => {
            acc[condResult.category] = condResult.result;
            return acc;
          }, {} as { [key: string]: WheelItem })
        }
      }));
    }

    // Move to next step or complete generation
    if (state.currentStep < GENERATION_STEPS.length - 1) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1
      }));
    } else {
      // All wheels completed, generate character sheet
      await generateCharacterSheet();
    }
  }, [state.currentStep, currentModifier.multiplier]);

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
      isGenerating: false
    });
  };

  const currentStepConfig = GENERATION_STEPS[state.currentStep];
  const isComplete = state.character !== undefined;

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
        <p>Step {state.currentStep + 1} of {GENERATION_STEPS.length}: {currentStepConfig.name}</p>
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
          key={`${currentStepConfig.id}-${state.currentStep}`}
          items={currentStepConfig.wheel.items}
          onSpinComplete={handleWheelComplete}
          luckModifier={currentModifier.multiplier}
          isSpinning={false}
          wheelId={currentStepConfig.id}
          category={currentStepConfig.wheel.category}
        />
      </div>

      <div className={styles.completedResults}>
        <h3>Results So Far:</h3>
        <div className={styles.resultsGrid}>
          {Array.from(state.completedSteps).map(stepIndex => {
            const step = GENERATION_STEPS[stepIndex];
            const result = state.results[step.id] as WheelItem;
            return (
              <div key={step.id} className={styles.resultItem}>
                <span className={styles.resultLabel}>{step.name}:</span>
                <span className={styles.resultValue} style={{ color: result.color }}>
                  {result.icon} {result.name}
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
  const bountyCalc = calculateBounty(character);
  const powerCalc = calculateOverallPower(character);

  return (
    <div className={styles.characterSheetDisplay}>
      <div className={styles.characterHeader}>
        <h3>{character.name}</h3>
        <div className={styles.characterBasicInfo}>
          <p><strong>Race:</strong> {character.race.mainRace.name} {character.race.subrace?.name}</p>
          <p><strong>Birthplace:</strong> {character.birthplace.name}</p>
          <p><strong>Will of D.:</strong> {character.willOfD === true ? 'Yes' : character.willOfD === null ? 'Unknown' : 'No'}</p>
          <p><strong>Bounty:</strong> {bountyCalc.finalBounty > 0 ? `${bountyCalc.finalBounty.toLocaleString()} Berry` : 'No Bounty'}</p>
          <p><strong>Overall Power:</strong> {powerCalc.totalPower}</p>
        </div>
      </div>

      <div className={styles.characterSections}>
        <div className={styles.statsSection}>
          <h4>Stats</h4>
          <div className={styles.statsGrid}>
            <div>Strength: {character.stats.strength.label} (Tier {character.stats.strength.tier})</div>
            <div>Speed: {character.stats.speed.label} (Tier {character.stats.speed.tier})</div>
            <div>Endurance: {character.stats.endurance.label} (Tier {character.stats.endurance.tier})</div>
            <div>Intelligence: {character.stats.intelligence.label} (Tier {character.stats.intelligence.tier})</div>
            <div>Battle IQ: {character.stats.battleIQ.label} (Tier {character.stats.battleIQ.tier})</div>
            <div>Luck: {character.stats.luck.label} (Tier {character.stats.luck.tier})</div>
          </div>
        </div>

        <div className={styles.abilitiesSection}>
          <h4>Abilities</h4>
          <p><strong>Devil Fruit:</strong> {character.devilFruit.hasFruit ? `${character.devilFruit.type} - ${character.devilFruit.name}` : 'None'}</p>
          <p><strong>Weapon:</strong> {character.weapon.hasWeapon ? `${character.weapon.usage} ${character.weapon.type?.name} (${character.weapon.grade})` : 'Barehanded'}</p>
          <p><strong>Fighting Style:</strong> {character.fightingStyle.name}</p>
          
          <div className={styles.hakiSection}>
            <h5>Haki</h5>
            <p>Observation: {character.haki.observation.mastery} (Level {character.haki.observation.level})</p>
            <p>Armament: {character.haki.armament.mastery} (Level {character.haki.armament.level})</p>
            <p>Conqueror's: {character.haki.conquerors ? `${character.haki.conquerors.mastery} (Level ${character.haki.conquerors.level})` : 'None'}</p>
          </div>
        </div>

        <div className={styles.backgroundSection}>
          <h4>Background</h4>
          <p><strong>Crew Role:</strong> {character.crewRole.name}</p>
          <p><strong>Allegiance:</strong> {character.allegiance.name}</p>
          <p><strong>Goal/Dream:</strong> {character.goal.name}</p>
          <p><strong>Personality:</strong> {character.personality.name}</p>
        </div>
      </div>
    </div>
  );
};

// Remove the old download function as it's now in characterStorage.ts

export default CharacterGenerator;