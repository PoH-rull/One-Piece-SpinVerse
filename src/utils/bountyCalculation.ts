// Bounty calculation system based on overall power level (1,000 Berry to 5+ Billion)
import { OnePieceCharacter, StatResult, HakiLevel } from '../types/character';
import { RarityTier } from '../types/core';

export interface BountyCalculation {
  baseBounty: number;
  statMultiplier: number;
  devilFruitBonus: number;
  hakiBonus: number;
  raceBonus: number;
  allegianceModifier: number;
  finalBounty: number;
}

export function calculateBounty(character: OnePieceCharacter): BountyCalculation {
  // Base bounty starts at 1,000 Berry
  let baseBounty = 1000;
  
  // Calculate stat multiplier based on average stat tier
  const statTiers = [
    character.stats.strength.tier,
    character.stats.speed.tier,
    character.stats.endurance.tier,
    character.stats.intelligence.tier,
    character.stats.battleIQ.tier,
    character.stats.luck.tier
  ];
  const averageStatTier = statTiers.reduce((sum, tier) => sum + tier, 0) / statTiers.length;
  
  // Exponential scaling based on stat tiers (1-7)
  const statMultiplier = Math.pow(10, averageStatTier - 1);
  
  // Devil Fruit bonus based on type and rarity
  let devilFruitBonus = 1;
  if (character.devilFruit?.hasFruit) {
    switch (character.devilFruit.type) {
      case 'Paramecia':
        devilFruitBonus = 5;
        break;
      case 'Zoan':
        devilFruitBonus = 8;
        break;
      case 'Ancient Zoan':
        devilFruitBonus = 15;
        break;
      case 'Mythical Zoan':
        devilFruitBonus = 50;
        break;
      case 'Logia':
        devilFruitBonus = 30;
        break;
    }
  }
  
  // Haki bonus - Conqueror's Haki provides massive boost
  let hakiBonus = 1;
  const observationLevel = character.haki.observation.level;
  const armamentLevel = character.haki.armament.level;
  const conquerorsLevel = character.haki.conquerors?.level || 0;
  
  // Base Haki multiplier
  hakiBonus += (observationLevel * 2) + (armamentLevel * 3);
  
  // Conqueror's Haki provides exponential bonus
  if (conquerorsLevel > 0) {
    hakiBonus += Math.pow(10, conquerorsLevel);
  }
  
  // Race bonus based on natural strength
  let raceBonus = 1;
  switch (character.race.mainRace.id) {
    case 'human':
      raceBonus = 1;
      break;
    case 'fishman':
      raceBonus = 3;
      break;
    case 'mink':
      raceBonus = 2;
      break;
    case 'giant':
      raceBonus = 10;
      break;
    case 'lunarian':
      raceBonus = 20;
      break;
    case 'buccaneer':
      raceBonus = 50;
      break;
    default:
      raceBonus = 1.5;
  }
  
  // Allegiance modifier - Pirates get full bounty, Marines get negative
  let allegianceModifier = 1;
  switch (character.allegiance.id) {
    case 'pirate':
      allegianceModifier = 1;
      break;
    case 'marine':
      allegianceModifier = -0.5; // Marines don't have bounties, but for power comparison
      break;
    case 'revolutionary':
      allegianceModifier = 1.5;
      break;
    case 'yonko_crew':
      allegianceModifier = 3;
      break;
    case 'celestial_dragon':
      allegianceModifier = 0; // Celestial Dragons don't have bounties
      break;
    default:
      allegianceModifier = 0.5;
  }
  
  // Calculate final bounty
  const finalBounty = Math.max(
    1000, // Minimum bounty
    Math.min(
      10000000000, // Maximum 10 billion Berry
      Math.floor(baseBounty * statMultiplier * devilFruitBonus * hakiBonus * raceBonus * allegianceModifier)
    )
  );
  
  return {
    baseBounty,
    statMultiplier,
    devilFruitBonus,
    hakiBonus,
    raceBonus,
    allegianceModifier,
    finalBounty: allegianceModifier <= 0 ? 0 : finalBounty
  };
}

export function formatBounty(bounty: number): string {
  if (bounty === 0) return 'No Bounty';
  if (bounty >= 1000000000) {
    return `${(bounty / 1000000000).toFixed(1)}B Berry`;
  } else if (bounty >= 1000000) {
    return `${(bounty / 1000000).toFixed(1)}M Berry`;
  } else if (bounty >= 1000) {
    return `${(bounty / 1000).toFixed(1)}K Berry`;
  } else {
    return `${bounty} Berry`;
  }
}