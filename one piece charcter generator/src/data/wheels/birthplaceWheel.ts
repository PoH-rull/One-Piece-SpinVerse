// Birthplace wheel configuration with One Piece locations
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const birthplaceWheelConfig: WheelConfig = {
  id: 'birthplace',
  name: 'Birthplace',
  category: WheelCategory.BIRTHPLACE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'east_blue',
      name: 'East Blue',
      rarity: RarityTier.COMMON,
      probability: 25,
      icon: '🌊',
      color: '#4169E1',
      powerLevel: 1
    },
    {
      id: 'west_blue',
      name: 'West Blue',
      rarity: RarityTier.COMMON,
      probability: 25,
      icon: '🌊',
      color: '#1E90FF',
      powerLevel: 1
    },
    {
      id: 'north_blue',
      name: 'North Blue',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '🌊',
      color: '#0000CD',
      powerLevel: 1
    },
    {
      id: 'south_blue',
      name: 'South Blue',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '🌊',
      color: '#191970',
      powerLevel: 1
    },
    {
      id: 'grand_line_paradise',
      name: 'Grand Line (Paradise)',
      rarity: RarityTier.UNCOMMON,
      probability: 5,
      icon: '🏴‍☠️',
      color: '#8B0000',
      powerLevel: 2
    },
    {
      id: 'new_world',
      name: 'New World',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '⚡',
      color: '#DC143C',
      powerLevel: 3
    },
    {
      id: 'wano',
      name: 'Wano Country',
      rarity: RarityTier.VERY_RARE,
      probability: 1,
      icon: '🏯',
      color: '#FF6347',
      powerLevel: 4
    },
    {
      id: 'sky_island',
      name: 'Sky Island',
      rarity: RarityTier.EPIC,
      probability: 0.5,
      icon: '☁️',
      color: '#87CEEB',
      powerLevel: 2
    },
    {
      id: 'fishman_island',
      name: 'Fishman Island',
      rarity: RarityTier.EPIC,
      probability: 0.3,
      icon: '🐠',
      color: '#20B2AA',
      powerLevel: 3
    },
    {
      id: 'mariejois',
      name: 'Mariejois',
      rarity: RarityTier.LEGENDARY,
      probability: 0.15,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 5
    },
    {
      id: 'laugh_tale',
      name: 'Laugh Tale',
      rarity: RarityTier.MYTHIC,
      probability: 0.05,
      icon: '💎',
      color: '#FF1493',
      powerLevel: 10
    }
  ]
};