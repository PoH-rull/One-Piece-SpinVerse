// Goal/Dream wheel configuration with One Piece aspirations
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const goalWheelConfig: WheelConfig = {
  id: 'goal',
  name: 'Goal/Dream',
  category: WheelCategory.GOAL,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'adventure',
      name: 'Adventure',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '🗺️',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'treasure',
      name: 'Find Treasure',
      rarity: RarityTier.COMMON,
      probability: 18,
      icon: '💰',
      color: '#DAA520',
      powerLevel: 1
    },
    {
      id: 'fame',
      name: 'Fame & Recognition',
      rarity: RarityTier.COMMON,
      probability: 15,
      icon: '⭐',
      color: '#FFD700',
      powerLevel: 1
    },
    {
      id: 'protect_friends',
      name: 'Protect Friends',
      rarity: RarityTier.UNCOMMON,
      probability: 12,
      icon: '🛡️',
      color: '#4169E1',
      powerLevel: 2
    },
    {
      id: 'strongest_swordsman',
      name: 'World\'s Strongest Swordsman',
      rarity: RarityTier.RARE,
      probability: 8,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 3
    },
    {
      id: 'all_blue',
      name: 'Find All Blue',
      rarity: RarityTier.RARE,
      probability: 6,
      icon: '🌊',
      color: '#4682B4',
      powerLevel: 2
    },
    {
      id: 'map_world',
      name: 'Map the World',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🗺️',
      color: '#228B22',
      powerLevel: 2
    },
    {
      id: 'cure_all_disease',
      name: 'Cure All Disease',
      rarity: RarityTier.VERY_RARE,
      probability: 4,
      icon: '⚕️',
      color: '#FF69B4',
      powerLevel: 2
    },
    {
      id: 'true_history',
      name: 'Uncover True History',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '📚',
      color: '#9370DB',
      powerLevel: 2
    },
    {
      id: 'reunite_laboon',
      name: 'Reunite with Laboon',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '🐋',
      color: '#000000',
      powerLevel: 2
    },
    {
      id: 'overthrow_government',
      name: 'Overthrow World Government',
      rarity: RarityTier.LEGENDARY,
      probability: 2,
      icon: '🔥',
      color: '#DC143C',
      powerLevel: 5
    },
    {
      id: 'pirate_king',
      name: 'Become Pirate King',
      rarity: RarityTier.LEGENDARY,
      probability: 3,
      icon: '👑',
      color: '#8B0000',
      powerLevel: 8
    },
    {
      id: 'one_piece',
      name: 'Find One Piece',
      rarity: RarityTier.MYTHIC,
      probability: 2,
      icon: '💎',
      color: '#FFD700',
      powerLevel: 10
    }
  ]
};