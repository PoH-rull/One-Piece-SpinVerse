// Stat Tier Mapping System for One Piece Spinverse Character Generator

import { RarityTier, WheelItem } from '../types/core';
import { StatResult } from '../types/character';
import { createTierProbabilityDistribution, calculateTierPowerValue } from '../utils/probabilityEngine';

/**
 * Stat-themed labels for each tier (1-7) across different stats
 */
export const STAT_TIER_LABELS = {
  strength: [
    'Weakling',      // Tier 1
    'Weak',          // Tier 2
    'Average',       // Tier 3
    'Strong',        // Tier 4
    'Superhuman',    // Tier 5
    'Universal',     // Tier 6
    'One-Shot God'   // Tier 7
  ],
  speed: [
    'Snail',         // Tier 1
    'Slow',          // Tier 2
    'Average',       // Tier 3
    'Fast',          // Tier 4
    'Supersonic',    // Tier 5
    'Universal',     // Tier 6
    'Omnipresent'    // Tier 7
  ],
  endurance: [
    'Fragile',       // Tier 1
    'Brittle',       // Tier 2
    'Average',       // Tier 3
    'Tough',         // Tier 4
    'Indestructible', // Tier 5
    'Universal',     // Tier 6
    'Immortal'       // Tier 7
  ],
  intelligence: [
    'Idiot',         // Tier 1
    'Dumb',          // Tier 2
    'Average',       // Tier 3
    'Smart',         // Tier 4
    'Genius',        // Tier 5
    'Omniscient',    // Tier 6
    'All-Knowing'    // Tier 7
  ],
  battleIQ: [
    'Clueless',      // Tier 1
    'Poor',          // Tier 2
    'Average',       // Tier 3
    'Tactical',      // Tier 4
    'Strategic',     // Tier 5
    'Universal',     // Tier 6
    'Omniscient'     // Tier 7
  ],
  luck: [
    'Cursed',        // Tier 1
    'Unlucky',       // Tier 2
    'Average',       // Tier 3
    'Lucky',         // Tier 4
    'Blessed',       // Tier 5
    'Universal',     // Tier 6
    'Fate-Controller' // Tier 7
  ]
} as const;

export type StatType = keyof typeof STAT_TIER_LABELS;

/**
 * Creates wheel items for a specific stat type using the 7-tier system
 */
export function createStatWheelItems(statType: StatType): WheelItem[] {
  const tierDistribution = createTierProbabilityDistribution();
  const labels = STAT_TIER_LABELS[statType];
  
  return labels.map((label, index) => {
    const tier = index + 1;
    const tierInfo = tierDistribution[tier];
    
    return {
      id: `${statType}_tier_${tier}`,
      name: label,
      rarity: tierInfo.rarity,
      probability: tierInfo.probability,
      tier,
      powerLevel: calculateTierPowerValue(tier),
      icon: getStatIcon(statType),
      color: getRarityColor(tierInfo.rarity)
    };
  });
}

/**
 * Creates a StatResult from a wheel outcome
 */
export function createStatResult(wheelItem: WheelItem, statType: StatType): StatResult {
  if (!wheelItem.tier) {
    throw new Error('Wheel item must have a tier for stat results');
  }

  return {
    tier: wheelItem.tier,
    label: wheelItem.name,
    rarity: wheelItem.rarity,
    powerValue: wheelItem.powerLevel || calculateTierPowerValue(wheelItem.tier)
  };
}

/**
 * Gets the appropriate icon for each stat type
 */
function getStatIcon(statType: StatType): string {
  const icons: Record<StatType, string> = {
    strength: '💪',
    speed: '⚡',
    endurance: '🛡️',
    intelligence: '🧠',
    battleIQ: '⚔️',
    luck: '🍀'
  };
  
  return icons[statType];
}

/**
 * Gets color coding for rarity tiers
 */
function getRarityColor(rarity: RarityTier): string {
  const colors: Record<RarityTier, string> = {
    [RarityTier.COMMON]: '#8B8B8B',      // Gray
    [RarityTier.UNCOMMON]: '#4CAF50',    // Green
    [RarityTier.RARE]: '#2196F3',        // Blue
    [RarityTier.VERY_RARE]: '#9C27B0',   // Purple
    [RarityTier.EPIC]: '#FF9800',        // Orange
    [RarityTier.LEGENDARY]: '#F44336',   // Red
    [RarityTier.MYTHIC]: '#FFD700'       // Gold
  };
  
  return colors[rarity];
}

/**
 * Validates that all stat tiers are properly configured
 */
export function validateStatTierConfiguration(): boolean {
  const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
  
  for (const statType of statTypes) {
    const items = createStatWheelItems(statType);
    
    // Check that we have exactly 7 tiers
    if (items.length !== 7) {
      console.error(`${statType} does not have exactly 7 tiers`);
      return false;
    }
    
    // Check that tiers are sequential 1-7
    for (let i = 0; i < items.length; i++) {
      if (items[i].tier !== i + 1) {
        console.error(`${statType} tier ${i + 1} is incorrectly configured`);
        return false;
      }
    }
    
    // Check probability distribution
    const total = items.reduce((sum, item) => sum + item.probability, 0);
    if (Math.abs(total - 100) > 0.001) {
      console.error(`${statType} probabilities do not sum to 100% (got ${total}%)`);
      return false;
    }
  }
  
  return true;
}