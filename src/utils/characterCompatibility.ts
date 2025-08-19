// Character compatibility validation and adjustment system
import { WheelItem, RarityTier } from '../types/core';

export interface CompatibilityIssue {
  type: 'weapon_fighting_style' | 'race_ability' | 'devil_fruit_swimming';
  description: string;
  suggestion: string;
  conflictingItems: string[];
}

export interface CompatibilityResult {
  isCompatible: boolean;
  issues: CompatibilityIssue[];
  suggestedAdjustments: { [key: string]: WheelItem[] };
}

/**
 * Validates character build compatibility and suggests fixes
 */
export function validateCharacterCompatibility(results: { [key: string]: WheelItem }): CompatibilityResult {
  const issues: CompatibilityIssue[] = [];
  const suggestedAdjustments: { [key: string]: WheelItem[] } = {};

  // Check weapon vs fighting style compatibility
  const weaponCompatibility = checkWeaponFightingStyleCompatibility(results);
  if (weaponCompatibility.issues.length > 0) {
    issues.push(...weaponCompatibility.issues);
    Object.assign(suggestedAdjustments, weaponCompatibility.suggestedAdjustments);
  }

  // Check race vs ability compatibility
  const raceCompatibility = checkRaceAbilityCompatibility(results);
  if (raceCompatibility.issues.length > 0) {
    issues.push(...raceCompatibility.issues);
    Object.assign(suggestedAdjustments, raceCompatibility.suggestedAdjustments);
  }

  return {
    isCompatible: issues.length === 0,
    issues,
    suggestedAdjustments
  };
}

/**
 * Checks weapon usage vs fighting style compatibility
 */
function checkWeaponFightingStyleCompatibility(results: { [key: string]: WheelItem }): CompatibilityResult {
  const issues: CompatibilityIssue[] = [];
  const suggestedAdjustments: { [key: string]: WheelItem[] } = {};

  const weaponUsage = results.weapon?.name;
  const fightingStyle = results.fighting_style?.name;

  if (!weaponUsage || !fightingStyle) {
    return { isCompatible: true, issues, suggestedAdjustments };
  }

  // Define compatibility rules
  const incompatibleCombinations = [
    {
      weapon: 'Barehanded',
      styles: ['Swordsmanship', 'Gunner', 'Oden Two Sword Style'],
      suggestion: 'Consider Brawling, Black Leg Style, or Fishman Karate for unarmed combat'
    },
    {
      weapon: 'Single',
      styles: ['Oden Two Sword Style'],
      suggestion: 'Oden Two Sword Style requires dual wielding'
    },
    {
      weapon: 'Dual Wield',
      styles: ['Gunner'],
      suggestion: 'Gunner style typically uses single weapons or ranged combat'
    }
  ];

  for (const combo of incompatibleCombinations) {
    if (weaponUsage === combo.weapon && combo.styles.includes(fightingStyle)) {
      issues.push({
        type: 'weapon_fighting_style',
        description: `${weaponUsage} weapon usage is incompatible with ${fightingStyle} fighting style`,
        suggestion: combo.suggestion,
        conflictingItems: [weaponUsage, fightingStyle]
      });

      // Suggest compatible fighting styles based on weapon
      const compatibleStyles = getCompatibleFightingStyles(weaponUsage);
      if (compatibleStyles.length > 0) {
        suggestedAdjustments.fighting_style = compatibleStyles;
      }
    }
  }

  return { isCompatible: issues.length === 0, issues, suggestedAdjustments };
}

/**
 * Gets compatible fighting styles for a given weapon usage
 */
function getCompatibleFightingStyles(weaponUsage: string): WheelItem[] {
  const styleMap: { [key: string]: WheelItem[] } = {
    'Barehanded': [
      { id: 'brawling', name: 'Brawling', rarity: RarityTier.COMMON, probability: 30.5, icon: '👊', color: '#8B4513', powerLevel: 1 },
      { id: 'black_leg_style', name: 'Black Leg Style', rarity: RarityTier.RARE, probability: 6, icon: '🦵', color: '#000000', powerLevel: 4 },
      { id: 'fishman_karate', name: 'Fishman Karate', rarity: RarityTier.RARE, probability: 8, icon: '🌊', color: '#4682B4', powerLevel: 4 },
      { id: 'rokushiki', name: 'Rokushiki', rarity: RarityTier.VERY_RARE, probability: 5, icon: '👤', color: '#2F4F4F', powerLevel: 5 }
    ],
    'Single': [
      { id: 'swordsmanship', name: 'Swordsmanship', rarity: RarityTier.COMMON, probability: 25, icon: '⚔️', color: '#C0C0C0', powerLevel: 2 },
      { id: 'gunner', name: 'Gunner', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🔫', color: '#696969', powerLevel: 2 }
    ],
    'Dual Wield': [
      { id: 'swordsmanship', name: 'Swordsmanship', rarity: RarityTier.COMMON, probability: 25, icon: '⚔️', color: '#C0C0C0', powerLevel: 2 },
      { id: 'oden_two_sword_style', name: 'Oden Two Sword Style', rarity: RarityTier.MYTHIC, probability: 0.5, icon: '🗡️', color: '#FFD700', powerLevel: 10 }
    ],
    'Master': [
      { id: 'swordsmanship', name: 'Swordsmanship', rarity: RarityTier.COMMON, probability: 25, icon: '⚔️', color: '#C0C0C0', powerLevel: 2 },
      { id: 'oden_two_sword_style', name: 'Oden Two Sword Style', rarity: RarityTier.MYTHIC, probability: 0.5, icon: '🗡️', color: '#FFD700', powerLevel: 10 }
    ]
  };

  return styleMap[weaponUsage] || [];
}

/**
 * Checks race vs ability compatibility (e.g., Fishman + Electro)
 */
function checkRaceAbilityCompatibility(results: { [key: string]: WheelItem }): CompatibilityResult {
  const issues: CompatibilityIssue[] = [];
  const suggestedAdjustments: { [key: string]: WheelItem[] } = {};

  const race = results.race?.name;
  const fightingStyle = results.fighting_style?.name;

  if (!race || !fightingStyle) {
    return { isCompatible: true, issues, suggestedAdjustments };
  }

  // Race-specific ability restrictions
  const raceRestrictions = [
    {
      race: 'Human',
      restrictedAbilities: ['Fishman Karate', 'Electro'],
      suggestion: 'These abilities are typically exclusive to specific races'
    },
    {
      race: 'Fishman',
      preferredAbilities: ['Fishman Karate'],
      suggestion: 'Fishmen naturally excel at Fishman Karate'
    },
    {
      race: 'Mink',
      preferredAbilities: ['Electro'],
      suggestion: 'Minks naturally possess Electro abilities'
    }
  ];

  for (const restriction of raceRestrictions) {
    if (race === restriction.race && restriction.restrictedAbilities?.includes(fightingStyle)) {
      issues.push({
        type: 'race_ability',
        description: `${race} characters typically cannot use ${fightingStyle}`,
        suggestion: restriction.suggestion,
        conflictingItems: [race, fightingStyle]
      });
    }
  }

  return { isCompatible: issues.length === 0, issues, suggestedAdjustments };
}

/**
 * Automatically adjusts incompatible character builds
 */
export function autoAdjustCharacterBuild(results: { [key: string]: WheelItem }): { [key: string]: WheelItem } {
  const compatibility = validateCharacterCompatibility(results);
  
  if (compatibility.isCompatible) {
    return results;
  }

  const adjustedResults = { ...results };

  // Apply suggested adjustments
  for (const [key, suggestions] of Object.entries(compatibility.suggestedAdjustments)) {
    if (suggestions.length > 0) {
      // Pick the most compatible option (first in the list)
      adjustedResults[key] = suggestions[0];
    }
  }

  return adjustedResults;
}

/**
 * Gets a compatibility score for a character build (0-100)
 */
export function getCompatibilityScore(results: { [key: string]: WheelItem }): number {
  const compatibility = validateCharacterCompatibility(results);
  
  if (compatibility.isCompatible) {
    return 100;
  }

  // Deduct points for each issue
  const deduction = compatibility.issues.length * 20;
  return Math.max(0, 100 - deduction);
}