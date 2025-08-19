// Haki level generation system (0-5 mastery for each type)
import { HakiAbilities, HakiLevel } from '../types/character';
import { WheelItem } from '../types/core';

export function generateHakiLevel(hakiResult: WheelItem): HakiLevel {
  const level = hakiResult.tier || 0;
  
  const masteryLabels = [
    'None',
    'Basic',
    'Intermediate', 
    'Advanced',
    'Expert',
    'Master'
  ];
  
  return {
    level,
    mastery: masteryLabels[level] || 'None'
  };
}

export function generateHakiAbilities(
  observationResult: WheelItem,
  armamentResult: WheelItem,
  conquerorsResult: WheelItem
): HakiAbilities {
  const observation = generateHakiLevel(observationResult);
  const armament = generateHakiLevel(armamentResult);
  
  // Conqueror's Haki can be null if the result is "None"
  const conquerors = conquerorsResult.tier === 0 ? null : generateHakiLevel(conquerorsResult);
  
  return {
    observation,
    armament,
    conquerors
  };
}

export function getHakiPowerBonus(hakiAbilities: HakiAbilities): number {
  let totalBonus = 0;
  
  // Observation Haki bonus
  totalBonus += hakiAbilities.observation.level * 2;
  
  // Armament Haki bonus (more powerful than Observation)
  totalBonus += hakiAbilities.armament.level * 3;
  
  // Conqueror's Haki provides exponential bonus
  if (hakiAbilities.conquerors) {
    totalBonus += Math.pow(2, hakiAbilities.conquerors.level) * 5;
  }
  
  return totalBonus;
}