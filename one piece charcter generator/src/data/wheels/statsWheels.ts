// Stats wheel configurations with 7-tier progression and stat-themed labels
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

// Base probability distribution for all stats (7-tier system)
const statProbabilities = [
  { tier: 1, rarity: RarityTier.COMMON, probability: 35 },
  { tier: 2, rarity: RarityTier.UNCOMMON, probability: 25 },
  { tier: 3, rarity: RarityTier.RARE, probability: 15 },
  { tier: 4, rarity: RarityTier.VERY_RARE, probability: 10 },
  { tier: 5, rarity: RarityTier.EPIC, probability: 8 },
  { tier: 6, rarity: RarityTier.LEGENDARY, probability: 5 },
  { tier: 7, rarity: RarityTier.MYTHIC, probability: 2 }
];

export const strengthWheelConfig: WheelConfig = {
  id: 'strength',
  name: 'Strength',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'str_1', name: 'Weakling', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '💪', color: '#CD5C5C', powerLevel: 1 },
    { id: 'str_2', name: 'Weak', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '💪', color: '#F4A460', powerLevel: 2 },
    { id: 'str_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '💪', color: '#DAA520', powerLevel: 3 },
    { id: 'str_4', name: 'Strong', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '💪', color: '#FF8C00', powerLevel: 5 },
    { id: 'str_5', name: 'Superhuman', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '💪', color: '#FF4500', powerLevel: 8 },
    { id: 'str_6', name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '💪', color: '#DC143C', powerLevel: 15 },
    { id: 'str_7', name: 'One-Shot God', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '💪', color: '#8B0000', powerLevel: 30 }
  ]
};

export const speedWheelConfig: WheelConfig = {
  id: 'speed',
  name: 'Speed',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'spd_1', name: 'Snail', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '🐌', color: '#8FBC8F', powerLevel: 1 },
    { id: 'spd_2', name: 'Slow', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '🚶', color: '#98FB98', powerLevel: 2 },
    { id: 'spd_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '🏃', color: '#90EE90', powerLevel: 3 },
    { id: 'spd_4', name: 'Fast', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '💨', color: '#32CD32', powerLevel: 5 },
    { id: 'spd_5', name: 'Supersonic', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '⚡', color: '#00FF00', powerLevel: 8 },
    { id: 'spd_6', name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '🌟', color: '#ADFF2F', powerLevel: 15 },
    { id: 'spd_7', name: 'Omnipresent', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '✨', color: '#7FFF00', powerLevel: 30 }
  ]
};

export const enduranceWheelConfig: WheelConfig = {
  id: 'endurance',
  name: 'Endurance',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'end_1', name: 'Fragile', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '🥚', color: '#F5DEB3', powerLevel: 1 },
    { id: 'end_2', name: 'Brittle', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '🧻', color: '#DEB887', powerLevel: 2 },
    { id: 'end_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '🛡️', color: '#D2B48C', powerLevel: 3 },
    { id: 'end_4', name: 'Tough', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '🪨', color: '#BC8F8F', powerLevel: 5 },
    { id: 'end_5', name: 'Indestructible', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '💎', color: '#A0522D', powerLevel: 8 },
    { id: 'end_6', name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '🌍', color: '#8B4513', powerLevel: 15 },
    { id: 'end_7', name: 'Immortal', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '♾️', color: '#654321', powerLevel: 30 }
  ]
};

export const intelligenceWheelConfig: WheelConfig = {
  id: 'intelligence',
  name: 'Intelligence',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'int_1', name: 'Idiot', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '🤪', color: '#FFB6C1', powerLevel: 1 },
    { id: 'int_2', name: 'Dumb', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '😵', color: '#FFA0B4', powerLevel: 2 },
    { id: 'int_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '🤔', color: '#FF8FA3', powerLevel: 3 },
    { id: 'int_4', name: 'Smart', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '🤓', color: '#FF69B4', powerLevel: 5 },
    { id: 'int_5', name: 'Genius', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '🧠', color: '#FF1493', powerLevel: 8 },
    { id: 'int_6', name: 'Omniscient', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '👁️', color: '#DC143C', powerLevel: 15 },
    { id: 'int_7', name: 'All-Knowing', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '🔮', color: '#B22222', powerLevel: 30 }
  ]
};

export const battleIQWheelConfig: WheelConfig = {
  id: 'battleIQ',
  name: 'Battle IQ',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'biq_1', name: 'Clueless', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '😵‍💫', color: '#DDA0DD', powerLevel: 1 },
    { id: 'biq_2', name: 'Poor', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '😐', color: '#DA70D6', powerLevel: 2 },
    { id: 'biq_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '🎯', color: '#BA55D3', powerLevel: 3 },
    { id: 'biq_4', name: 'Tactical', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '♟️', color: '#9932CC', powerLevel: 5 },
    { id: 'biq_5', name: 'Strategic', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '🧩', color: '#8B008B', powerLevel: 8 },
    { id: 'biq_6', name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '🌌', color: '#800080', powerLevel: 15 },
    { id: 'biq_7', name: 'Omniscient', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '🔯', color: '#4B0082', powerLevel: 30 }
  ]
};

export const luckWheelConfig: WheelConfig = {
  id: 'luck',
  name: 'Luck',
  category: WheelCategory.STATS,
  isRequired: true,
  hasSubwheel: false,
  items: [
    { id: 'lck_1', name: 'Cursed', tier: 1, rarity: RarityTier.COMMON, probability: 35, icon: '💀', color: '#2F4F4F', powerLevel: 1 },
    { id: 'lck_2', name: 'Unlucky', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, icon: '😰', color: '#696969', powerLevel: 2 },
    { id: 'lck_3', name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, icon: '🎲', color: '#808080', powerLevel: 3 },
    { id: 'lck_4', name: 'Lucky', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, icon: '🍀', color: '#A9A9A9', powerLevel: 5 },
    { id: 'lck_5', name: 'Blessed', tier: 5, rarity: RarityTier.EPIC, probability: 8, icon: '✨', color: '#C0C0C0', powerLevel: 8 },
    { id: 'lck_6', name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, icon: '🌟', color: '#D3D3D3', powerLevel: 15 },
    { id: 'lck_7', name: 'Fate-Controller', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, icon: '🎭', color: '#DCDCDC', powerLevel: 30 }
  ]
};

export const statsWheelConfigs: WheelConfig[] = [
  strengthWheelConfig,
  speedWheelConfig,
  enduranceWheelConfig,
  intelligenceWheelConfig,
  battleIQWheelConfig,
  luckWheelConfig
];