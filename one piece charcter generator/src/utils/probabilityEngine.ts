// Probability Engine for One Piece Spinverse Character Generator

import { RarityTier, WheelItem } from '../types/core';

/**
 * Default probability distribution for the 7-tier rarity system
 * Based on requirements: 35% → 25% → 15% → 10% → 8% → 5% → 2%
 */
export const DEFAULT_RARITY_PROBABILITIES: Record<RarityTier, number> = {
  [RarityTier.COMMON]: 35,
  [RarityTier.UNCOMMON]: 25,
  [RarityTier.RARE]: 15,
  [RarityTier.VERY_RARE]: 10,
  [RarityTier.EPIC]: 8,
  [RarityTier.LEGENDARY]: 5,
  [RarityTier.MYTHIC]: 2
};

/**
 * Validates that probability distribution sums to 100%
 */
export function validateProbabilityDistribution<T extends { probability: number }>(items: T[]): boolean {
  const total = items.reduce((sum, item) => sum + item.probability, 0);
  return Math.abs(total - 100) < 0.001; // Allow for floating point precision
}

/**
 * Generates a random outcome based on probability weights
 */
export function selectRandomOutcome<T extends { probability: number }>(items: T[]): T {
  if (!validateProbabilityDistribution(items)) {
    throw new Error('Probability distribution does not sum to 100%');
  }

  const random = Math.random() * 100;
  let cumulative = 0;

  for (const item of items) {
    cumulative += item.probability;
    if (random <= cumulative) {
      return item;
    }
  }

  // Fallback to last item (should never reach here with valid probabilities)
  return items[items.length - 1];
}

/**
 * Applies luck modifier to probability distribution
 * Higher luck increases chances of better rarities
 */
export function applyLuckModifier(items: WheelItem[], luckMultiplier: number): WheelItem[] {
  if (luckMultiplier === 1.0) {
    return items; // No modification needed
  }

  const modifiedItems = items.map(item => ({ ...item }));
  
  // Calculate rarity order (higher index = rarer)
  const rarityOrder = [
    RarityTier.COMMON,
    RarityTier.UNCOMMON,
    RarityTier.RARE,
    RarityTier.VERY_RARE,
    RarityTier.EPIC,
    RarityTier.LEGENDARY,
    RarityTier.MYTHIC
  ];

  // Apply luck modifier - boost higher rarities, reduce lower rarities
  modifiedItems.forEach(item => {
    const rarityIndex = rarityOrder.indexOf(item.rarity);
    const rarityBoost = rarityIndex / (rarityOrder.length - 1); // 0 to 1 scale
    
    if (rarityBoost > 0.5) {
      // Boost higher rarities more significantly
      const boostFactor = 1 + (luckMultiplier - 1) * rarityBoost * 1.5;
      item.probability *= boostFactor;
    } else {
      // Slightly reduce lower rarities to compensate
      const reductionFactor = 1 - (luckMultiplier - 1) * (1 - rarityBoost) * 0.2;
      item.probability *= Math.max(0.1, reductionFactor); // Ensure minimum 0.1% probability
    }
  });

  // Normalize probabilities to sum to 100%
  const total = modifiedItems.reduce((sum, item) => sum + item.probability, 0);
  modifiedItems.forEach(item => {
    item.probability = (item.probability / total) * 100;
  });

  return modifiedItems;
}

/**
 * Gets visual indicators for luck modifier effects
 */
export function getLuckModifierVisualEffects(luckMultiplier: number): {
  showEnhancedEffects: boolean;
  glowIntensity: number;
  particleCount: number;
} {
  if (luckMultiplier === 1.0) {
    return {
      showEnhancedEffects: false,
      glowIntensity: 0,
      particleCount: 0
    };
  }

  return {
    showEnhancedEffects: true,
    glowIntensity: Math.min(luckMultiplier * 0.3, 1.0),
    particleCount: Math.floor(luckMultiplier * 5)
  };
}

/**
 * Creates a probability distribution for a 7-tier system
 */
export function createTierProbabilityDistribution(): Record<number, { rarity: RarityTier; probability: number }> {
  return {
    1: { rarity: RarityTier.COMMON, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.COMMON] },
    2: { rarity: RarityTier.UNCOMMON, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.UNCOMMON] },
    3: { rarity: RarityTier.RARE, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.RARE] },
    4: { rarity: RarityTier.VERY_RARE, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.VERY_RARE] },
    5: { rarity: RarityTier.EPIC, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.EPIC] },
    6: { rarity: RarityTier.LEGENDARY, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.LEGENDARY] },
    7: { rarity: RarityTier.MYTHIC, probability: DEFAULT_RARITY_PROBABILITIES[RarityTier.MYTHIC] }
  };
}

/**
 * Calculates power value based on tier and rarity
 */
export function calculateTierPowerValue(tier: number): number {
  // Exponential scaling: 1, 2, 3, 5, 8, 15, 30
  const powerValues = [1, 2, 3, 5, 8, 15, 30];
  return powerValues[tier - 1] || 1;
}