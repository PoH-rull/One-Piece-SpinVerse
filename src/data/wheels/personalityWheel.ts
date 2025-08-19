// Personality wheel configuration with One Piece character traits
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const personalityWheelConfig: WheelConfig = {
  id: 'personality',
  name: 'Personality Trait',
  category: WheelCategory.PERSONALITY,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'cheerful',
      name: 'Cheerful',
      rarity: RarityTier.COMMON,
      probability: 15,
      icon: '😄',
      color: '#FFD700',
      powerLevel: 1
    },
    {
      id: 'serious',
      name: 'Serious',
      rarity: RarityTier.COMMON,
      probability: 12,
      icon: '😐',
      color: '#2F4F4F',
      powerLevel: 1
    },
    {
      id: 'brave',
      name: 'Brave',
      rarity: RarityTier.COMMON,
      probability: 10,
      icon: '🦁',
      color: '#DAA520',
      powerLevel: 2
    },
    {
      id: 'loyal',
      name: 'Loyal',
      rarity: RarityTier.COMMON,
      probability: 10,
      icon: '🤝',
      color: '#4169E1',
      powerLevel: 1
    },
    {
      id: 'hot_headed',
      name: 'Hot-Headed',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '🔥',
      color: '#FF4500',
      powerLevel: 1
    },
    {
      id: 'calm',
      name: 'Calm',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '😌',
      color: '#87CEEB',
      powerLevel: 1
    },
    {
      id: 'greedy',
      name: 'Greedy',
      rarity: RarityTier.UNCOMMON,
      probability: 7,
      icon: '💰',
      color: '#228B22',
      powerLevel: 1
    },
    {
      id: 'cowardly',
      name: 'Cowardly',
      rarity: RarityTier.UNCOMMON,
      probability: 6,
      icon: '😰',
      color: '#DDA0DD',
      powerLevel: 0
    },
    {
      id: 'mysterious',
      name: 'Mysterious',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🎭',
      color: '#9370DB',
      powerLevel: 1
    },
    {
      id: 'eccentric',
      name: 'Eccentric',
      rarity: RarityTier.RARE,
      probability: 4,
      icon: '🤪',
      color: '#FF69B4',
      powerLevel: 1
    },
    {
      id: 'honorable',
      name: 'Honorable',
      rarity: RarityTier.RARE,
      probability: 4,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'ruthless',
      name: 'Ruthless',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '💀',
      color: '#8B0000',
      powerLevel: 2
    },
    {
      id: 'charismatic',
      name: 'Charismatic',
      rarity: RarityTier.VERY_RARE,
      probability: 3.5,
      icon: '✨',
      color: '#FFD700',
      powerLevel: 3
    },
    {
      id: 'genius',
      name: 'Genius',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '🧠',
      color: '#FF1493',
      powerLevel: 3
    },
    {
      id: 'legendary_will',
      name: 'Legendary Will',
      rarity: RarityTier.LEGENDARY,
      probability: 1.5,
      icon: '🔥',
      color: '#DC143C',
      powerLevel: 5
    },
    {
      id: 'conqueror_spirit',
      name: 'Conqueror\'s Spirit',
      rarity: RarityTier.MYTHIC,
      probability: 1,
      icon: '👑',
      color: '#8B0000',
      powerLevel: 8
    }
  ]
};