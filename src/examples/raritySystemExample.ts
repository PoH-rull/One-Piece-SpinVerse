// Example usage of the 7-tier rarity system and probability engine

import { createStatWheelItems, createStatResult, StatType } from '../data/statTiers';
import { selectRandomOutcome, applyLuckModifier } from '../utils/probabilityEngine';
import { OnePieceStats } from '../types/character';

/**
 * Example: Generate a complete set of stats for a One Piece character
 */
export function generateRandomCharacterStats(luckMultiplier: number = 1.0): OnePieceStats {
  const statTypes: StatType[] = ['strength', 'speed', 'endurance', 'intelligence', 'battleIQ', 'luck'];
  const stats: Partial<OnePieceStats> = {};

  statTypes.forEach(statType => {
    // Create wheel items for this stat
    const wheelItems = createStatWheelItems(statType);
    
    // Apply luck modifier if specified
    const modifiedItems = applyLuckModifier(wheelItems, luckMultiplier);
    
    // Select random outcome
    const outcome = selectRandomOutcome(modifiedItems);
    
    // Create stat result
    const statResult = createStatResult(outcome, statType);
    
    // Add to stats object
    stats[statType] = statResult;
  });

  return stats as OnePieceStats;
}

/**
 * Example: Demonstrate the probability distribution
 */
export function demonstrateProbabilityDistribution(statType: StatType = 'strength', iterations: number = 1000) {
  const wheelItems = createStatWheelItems(statType);
  const results: Record<string, number> = {};
  
  // Initialize counters
  wheelItems.forEach(item => {
    results[item.name] = 0;
  });
  
  // Run iterations
  for (let i = 0; i < iterations; i++) {
    const outcome = selectRandomOutcome(wheelItems);
    results[outcome.name]++;
  }
  
  // Calculate percentages
  console.log(`\n${statType.toUpperCase()} Distribution (${iterations} iterations):`);
  console.log('='.repeat(50));
  
  wheelItems.forEach(item => {
    const count = results[item.name];
    const percentage = ((count / iterations) * 100).toFixed(1);
    const expected = item.probability.toFixed(1);
    
    console.log(`Tier ${item.tier} - ${item.name.padEnd(15)} | ${percentage.padStart(5)}% (expected: ${expected}%)`);
  });
}

/**
 * Example: Show luck modifier effects
 */
export function demonstrateLuckModifier(statType: StatType = 'strength') {
  const baseItems = createStatWheelItems(statType);
  const luckyItems = applyLuckModifier(baseItems, 2.0);
  
  console.log(`\n${statType.toUpperCase()} - Luck Modifier Comparison:`);
  console.log('='.repeat(60));
  console.log('Tier | Label           | Base % | Lucky % | Difference');
  console.log('-'.repeat(60));
  
  baseItems.forEach((baseItem, index) => {
    const luckyItem = luckyItems[index];
    const difference = luckyItem.probability - baseItem.probability;
    const sign = difference >= 0 ? '+' : '';
    
    console.log(
      `${baseItem.tier}    | ${baseItem.name.padEnd(15)} | ${baseItem.probability.toFixed(1).padStart(5)}% | ` +
      `${luckyItem.probability.toFixed(1).padStart(6)}% | ${sign}${difference.toFixed(1)}%`
    );
  });
}

/**
 * Example: Generate and display a sample character
 */
export function generateSampleCharacter() {
  console.log('\n🏴‍☠️ GENERATING ONE PIECE CHARACTER 🏴‍☠️');
  console.log('='.repeat(50));
  
  // Generate with normal luck
  const normalStats = generateRandomCharacterStats(1.0);
  
  console.log('\n📊 CHARACTER STATS:');
  console.log('-'.repeat(30));
  
  Object.entries(normalStats).forEach(([statName, statResult]) => {
    const emoji = getStatEmoji(statName as StatType);
    const rarityColor = getRarityDisplay(statResult.rarity);
    
    console.log(
      `${emoji} ${statName.padEnd(12)}: Tier ${statResult.tier} - ${statResult.label} ${rarityColor}`
    );
  });
  
  // Calculate total power
  const totalPower = Object.values(normalStats).reduce((sum, stat) => sum + stat.powerValue, 0);
  console.log(`\n⚡ Total Power Level: ${totalPower}`);
  
  return normalStats;
}

function getStatEmoji(statType: StatType): string {
  const emojis: Record<StatType, string> = {
    strength: '💪',
    speed: '⚡',
    endurance: '🛡️',
    intelligence: '🧠',
    battleIQ: '⚔️',
    luck: '🍀'
  };
  return emojis[statType];
}

function getRarityDisplay(rarity: string): string {
  const displays: Record<string, string> = {
    common: '⚪',
    uncommon: '🟢',
    rare: '🔵',
    very_rare: '🟣',
    epic: '🟠',
    legendary: '🔴',
    mythic: '🟡'
  };
  return displays[rarity] || '⚪';
}

// Example usage (uncomment to run):
// console.log('='.repeat(60));
// console.log('ONE PIECE SPINVERSE - RARITY SYSTEM EXAMPLES');
// console.log('='.repeat(60));

// demonstrateProbabilityDistribution('strength', 10000);
// demonstrateLuckModifier('speed');
// generateSampleCharacter();