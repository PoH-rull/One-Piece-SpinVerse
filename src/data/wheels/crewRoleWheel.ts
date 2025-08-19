// Crew Role wheel configuration with One Piece positions
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const crewRoleWheelConfig: WheelConfig = {
  id: 'crew_role',
  name: 'Crew Role',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'crew_member',
      name: 'Crew Member',
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '👤',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'combatant',
      name: 'Combatant',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'navigator',
      name: 'Navigator',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '🧭',
      color: '#4169E1',
      powerLevel: 2
    },
    {
      id: 'cook',
      name: 'Cook',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '👨‍🍳',
      color: '#FF6347',
      powerLevel: 2
    },
    {
      id: 'sniper',
      name: 'Sniper',
      rarity: RarityTier.UNCOMMON,
      probability: 6,
      icon: '🎯',
      color: '#228B22',
      powerLevel: 3
    },
    {
      id: 'doctor',
      name: 'Doctor',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '⚕️',
      color: '#FF69B4',
      powerLevel: 2
    },
    {
      id: 'archaeologist',
      name: 'Archaeologist',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '📚',
      color: '#9370DB',
      powerLevel: 2
    },
    {
      id: 'shipwright',
      name: 'Shipwright',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '🔨',
      color: '#A0522D',
      powerLevel: 2
    },
    {
      id: 'musician',
      name: 'Musician',
      rarity: RarityTier.RARE,
      probability: 2,
      icon: '🎵',
      color: '#FFD700',
      powerLevel: 2
    },
    {
      id: 'helmsman',
      name: 'Helmsman',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '⚓',
      color: '#4682B4',
      powerLevel: 3
    },
    {
      id: 'first_mate',
      name: 'First Mate',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '🥈',
      color: '#C0C0C0',
      powerLevel: 5
    },
    {
      id: 'vice_captain',
      name: 'Vice Captain',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '🥉',
      color: '#CD7F32',
      powerLevel: 6
    },
    {
      id: 'captain',
      name: 'Captain',
      rarity: RarityTier.LEGENDARY,
      probability: 2,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 8
    },
    {
      id: 'yonko',
      name: 'Yonko',
      rarity: RarityTier.MYTHIC,
      probability: 1,
      icon: '👑',
      color: '#8B0000',
      powerLevel: 15
    }
  ]
};