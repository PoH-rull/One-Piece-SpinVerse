// Predefined luck modifier options for One Piece Spinverse Character Generator

import { LuckModifier } from '../types/core';

/**
 * Predefined luck modifier options
 * Based on requirements: Normal, Blessed, Lucky, Divine
 */
export const LUCK_MODIFIERS: LuckModifier[] = [
  {
    id: 'normal',
    name: 'Normal Luck',
    multiplier: 1.0,
    description: 'Standard probability distribution with no modifications'
  },
  {
    id: 'blessed',
    name: 'Blessed',
    multiplier: 1.5,
    description: 'Slightly increased chances for higher rarity outcomes (+50% luck boost)'
  },
  {
    id: 'lucky',
    name: 'Lucky',
    multiplier: 2.0,
    description: 'Significantly improved chances for rare abilities (2x luck boost)'
  },
  {
    id: 'divine',
    name: 'Divine Favor',
    multiplier: 3.0,
    description: 'Dramatically enhanced probability for legendary outcomes (3x luck boost)'
  }
];

/**
 * Gets a luck modifier by ID
 */
export function getLuckModifierById(id: string): LuckModifier | undefined {
  return LUCK_MODIFIERS.find(modifier => modifier.id === id);
}

/**
 * Gets the default luck modifier (Normal)
 */
export function getDefaultLuckModifier(): LuckModifier {
  return LUCK_MODIFIERS[0]; // Normal luck
}

/**
 * Calculates the probability adjustment display for a given luck modifier
 */
export function calculateProbabilityAdjustment(baseProbability: number, luckMultiplier: number): {
  originalProbability: number;
  adjustedProbability: number;
  percentageIncrease: number;
} {
  if (luckMultiplier === 1.0) {
    return {
      originalProbability: baseProbability,
      adjustedProbability: baseProbability,
      percentageIncrease: 0
    };
  }

  // Simulate the luck modifier effect on a high-rarity item
  const mockItems = [
    { probability: 90, rarity: 'common' as any },
    { probability: baseProbability, rarity: 'mythic' as any }
  ];

  // Apply the same logic as in probabilityEngine.ts
  const rarityBoost = 1.0; // Maximum boost for mythic rarity
  const adjustedProbability = baseProbability * (1 + (luckMultiplier - 1) * rarityBoost);
  
  // Normalize (simplified calculation for display)
  const total = 90 + adjustedProbability;
  const normalizedAdjusted = (adjustedProbability / total) * 100;
  const normalizedOriginal = (baseProbability / (90 + baseProbability)) * 100;
  
  const percentageIncrease = ((normalizedAdjusted - normalizedOriginal) / normalizedOriginal) * 100;

  return {
    originalProbability: normalizedOriginal,
    adjustedProbability: normalizedAdjusted,
    percentageIncrease
  };
}