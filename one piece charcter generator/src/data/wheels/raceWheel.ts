// Race wheel configuration with One Piece races and subrace flags
import { WheelConfig, WheelCategory, RarityTier, WheelItem } from '../../types';

export const raceWheelConfig: WheelConfig = {
  id: 'race',
  name: 'Race',
  category: WheelCategory.RACE,
  isRequired: true,
  hasSubwheel: true,
  items: [
    {
      id: 'human',
      name: 'Human',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '👤',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'fishman',
      name: 'Fishman',
      rarity: RarityTier.UNCOMMON,
      probability: 15,
      icon: '🐟',
      color: '#4682B4',
      powerLevel: 3,
      subrace: 'fishman'
    },
    {
      id: 'mink',
      name: 'Mink',
      rarity: RarityTier.UNCOMMON,
      probability: 12,
      icon: '🐺',
      color: '#DEB887',
      powerLevel: 2,
      subrace: 'mink'
    },
    {
      id: 'giant',
      name: 'Giant',
      rarity: RarityTier.RARE,
      probability: 8,
      icon: '🗿',
      color: '#A0522D',
      powerLevel: 5,
      subrace: 'giant'
    },
    {
      id: 'sky_islander',
      name: 'Sky Islander',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '☁️',
      color: '#87CEEB',
      powerLevel: 1,
      subrace: 'sky_islander'
    },
    {
      id: 'dwarf',
      name: 'Dwarf',
      rarity: RarityTier.RARE,
      probability: 6,
      icon: '🧚',
      color: '#32CD32',
      powerLevel: 2
    },
    {
      id: 'snakeneck',
      name: 'Snakeneck',
      rarity: RarityTier.VERY_RARE,
      probability: 4,
      icon: '🐍',
      color: '#9ACD32',
      powerLevel: 2
    },
    {
      id: 'longarm',
      name: 'Longarm',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '💪',
      color: '#CD853F',
      powerLevel: 2
    },
    {
      id: 'longleg',
      name: 'Longleg',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '🦵',
      color: '#D2691E',
      powerLevel: 2
    },
    {
      id: 'lunarian',
      name: 'Lunarian',
      rarity: RarityTier.LEGENDARY,
      probability: 3,
      icon: '🔥',
      color: '#FF4500',
      powerLevel: 8
    },
    {
      id: 'three_eye',
      name: 'Three-Eye',
      rarity: RarityTier.EPIC,
      probability: 1.5,
      icon: '👁️',
      color: '#9370DB',
      powerLevel: 4
    },
    {
      id: 'buccaneer',
      name: 'Buccaneer',
      rarity: RarityTier.MYTHIC,
      probability: 0.5,
      icon: '⚓',
      color: '#FFD700',
      powerLevel: 10
    }
  ]
};

// Subrace configurations
export const fishmanSubraces: WheelItem[] = [
  { id: 'shark', name: 'Shark', rarity: RarityTier.COMMON, probability: 25, icon: '🦈', color: '#708090', powerLevel: 4 },
  { id: 'octopus', name: 'Octopus', rarity: RarityTier.COMMON, probability: 20, icon: '🐙', color: '#800080', powerLevel: 3 },
  { id: 'whale', name: 'Whale', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🐋', color: '#4169E1', powerLevel: 5 },
  { id: 'ray', name: 'Ray', rarity: RarityTier.UNCOMMON, probability: 12, icon: '🐠', color: '#20B2AA', powerLevel: 3 },
  { id: 'swordfish', name: 'Swordfish', rarity: RarityTier.RARE, probability: 10, icon: '🗡️', color: '#4682B4', powerLevel: 4 },
  { id: 'great_white', name: 'Great White', rarity: RarityTier.VERY_RARE, probability: 8, icon: '🦈', color: '#2F4F4F', powerLevel: 6 },
  { id: 'hammerhead', name: 'Hammerhead', rarity: RarityTier.RARE, probability: 10, icon: '🔨', color: '#696969', powerLevel: 4 }
];

export const minkSubraces: WheelItem[] = [
  { id: 'cat', name: 'Cat', rarity: RarityTier.COMMON, probability: 25, icon: '🐱', color: '#DDA0DD', powerLevel: 2 },
  { id: 'dog', name: 'Dog', rarity: RarityTier.COMMON, probability: 25, icon: '🐕', color: '#D2691E', powerLevel: 2 },
  { id: 'rabbit', name: 'Rabbit', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🐰', color: '#F0E68C', powerLevel: 2 },
  { id: 'lion', name: 'Lion', rarity: RarityTier.RARE, probability: 12, icon: '🦁', color: '#DAA520', powerLevel: 4 },
  { id: 'bear', name: 'Bear', rarity: RarityTier.RARE, probability: 10, icon: '🐻', color: '#8B4513', powerLevel: 4 },
  { id: 'wolf', name: 'Wolf', rarity: RarityTier.VERY_RARE, probability: 8, icon: '🐺', color: '#696969', powerLevel: 3 },
  { id: 'tiger', name: 'Tiger', rarity: RarityTier.EPIC, probability: 5, icon: '🐅', color: '#FF8C00', powerLevel: 5 }
];

export const giantSubraces: WheelItem[] = [
  { id: 'elbaf', name: 'Elbaf Giant', rarity: RarityTier.COMMON, probability: 70, icon: '⚔️', color: '#A0522D', powerLevel: 5 },
  { id: 'ancient', name: 'Ancient Giant', rarity: RarityTier.LEGENDARY, probability: 30, icon: '🏛️', color: '#8B4513', powerLevel: 8 }
];

export const skyIslanderSubraces: WheelItem[] = [
  { id: 'skypiean', name: 'Skypiean', rarity: RarityTier.COMMON, probability: 60, icon: '☁️', color: '#87CEEB', powerLevel: 1 },
  { id: 'shandian', name: 'Shandian', rarity: RarityTier.UNCOMMON, probability: 40, icon: '🏹', color: '#4682B4', powerLevel: 2 }
];

// Subrace wheel configurations for conditional system
export const fishmanSubraceWheelConfig: WheelConfig = {
  id: 'fishman_subrace',
  name: 'Fishman Subrace',
  category: WheelCategory.SUBRACE,
  isRequired: false,
  items: fishmanSubraces
};

export const minkSubraceWheelConfig: WheelConfig = {
  id: 'mink_subrace',
  name: 'Mink Subrace',
  category: WheelCategory.SUBRACE,
  isRequired: false,
  items: minkSubraces
};

export const giantSubraceWheelConfig: WheelConfig = {
  id: 'giant_subrace',
  name: 'Giant Subrace',
  category: WheelCategory.SUBRACE,
  isRequired: false,
  items: giantSubraces
};

export const skyIslanderSubraceWheelConfig: WheelConfig = {
  id: 'sky_islander_subrace',
  name: 'Sky Islander Subrace',
  category: WheelCategory.SUBRACE,
  isRequired: false,
  items: skyIslanderSubraces
};

// Add conditional wheels to race configuration after subrace wheels are defined
raceWheelConfig.conditionalWheels = [
  {
    triggerValue: 'fishman',
    wheelConfig: fishmanSubraceWheelConfig
  },
  {
    triggerValue: 'mink',
    wheelConfig: minkSubraceWheelConfig
  },
  {
    triggerValue: 'giant',
    wheelConfig: giantSubraceWheelConfig
  },
  {
    triggerValue: 'sky_islander',
    wheelConfig: skyIslanderSubraceWheelConfig
  }
];