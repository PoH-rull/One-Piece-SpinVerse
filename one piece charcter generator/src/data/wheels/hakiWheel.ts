// Haki wheel configurations for all three types
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const observationHakiWheelConfig: WheelConfig = {
  id: 'observation_haki',
  name: 'Observation Haki',
  category: WheelCategory.HAKI,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'obs_0',
      name: 'None',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '❌',
      color: '#808080',
      powerLevel: 0,
      tier: 0
    },
    {
      id: 'obs_1',
      name: 'Basic',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '👁️',
      color: '#87CEEB',
      powerLevel: 2,
      tier: 1
    },
    {
      id: 'obs_2',
      name: 'Intermediate',
      rarity: RarityTier.RARE,
      probability: 15,
      icon: '👁️',
      color: '#4169E1',
      powerLevel: 4,
      tier: 2
    },
    {
      id: 'obs_3',
      name: 'Advanced',
      rarity: RarityTier.VERY_RARE,
      probability: 10,
      icon: '👁️',
      color: '#0000CD',
      powerLevel: 6,
      tier: 3
    },
    {
      id: 'obs_4',
      name: 'Future Sight',
      rarity: RarityTier.EPIC,
      probability: 7,
      icon: '🔮',
      color: '#9370DB',
      powerLevel: 8,
      tier: 4
    },
    {
      id: 'obs_5',
      name: 'Voice of All Things',
      rarity: RarityTier.MYTHIC,
      probability: 3,
      icon: '🌟',
      color: '#FFD700',
      powerLevel: 12,
      tier: 5
    }
  ]
};

export const armamentHakiWheelConfig: WheelConfig = {
  id: 'armament_haki',
  name: 'Armament Haki',
  category: WheelCategory.HAKI,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'arm_0',
      name: 'None',
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '❌',
      color: '#808080',
      powerLevel: 0,
      tier: 0
    },
    {
      id: 'arm_1',
      name: 'Basic Hardening',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '✊',
      color: '#2F4F4F',
      powerLevel: 3,
      tier: 1
    },
    {
      id: 'arm_2',
      name: 'Full Body',
      rarity: RarityTier.RARE,
      probability: 18,
      icon: '🛡️',
      color: '#000000',
      powerLevel: 5,
      tier: 2
    },
    {
      id: 'arm_3',
      name: 'Emission',
      rarity: RarityTier.VERY_RARE,
      probability: 12,
      icon: '💥',
      color: '#8B0000',
      powerLevel: 7,
      tier: 3
    },
    {
      id: 'arm_4',
      name: 'Internal Destruction',
      rarity: RarityTier.EPIC,
      probability: 7,
      icon: '💢',
      color: '#DC143C',
      powerLevel: 9,
      tier: 4
    },
    {
      id: 'arm_5',
      name: 'Advanced Emission',
      rarity: RarityTier.LEGENDARY,
      probability: 3,
      icon: '⚡',
      color: '#FF0000',
      powerLevel: 12,
      tier: 5
    }
  ]
};

export const conquerorsHakiWheelConfig: WheelConfig = {
  id: 'conquerors_haki',
  name: 'Conqueror\'s Haki',
  category: WheelCategory.HAKI,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'con_0',
      name: 'None',
      rarity: RarityTier.COMMON,
      probability: 90,
      icon: '❌',
      color: '#808080',
      powerLevel: 0,
      tier: 0
    },
    {
      id: 'con_1',
      name: 'Basic',
      rarity: RarityTier.EPIC,
      probability: 5,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 8,
      tier: 1
    },
    {
      id: 'con_2',
      name: 'Intermediate',
      rarity: RarityTier.LEGENDARY,
      probability: 3,
      icon: '👑',
      color: '#FF8C00',
      powerLevel: 12,
      tier: 2
    },
    {
      id: 'con_3',
      name: 'Advanced',
      rarity: RarityTier.LEGENDARY,
      probability: 1.5,
      icon: '👑',
      color: '#FF4500',
      powerLevel: 15,
      tier: 3
    },
    {
      id: 'con_4',
      name: 'Coating',
      rarity: RarityTier.MYTHIC,
      probability: 0.4,
      icon: '⚡',
      color: '#8B0000',
      powerLevel: 20,
      tier: 4
    },
    {
      id: 'con_5',
      name: 'Supreme King',
      rarity: RarityTier.MYTHIC,
      probability: 0.1,
      icon: '👑',
      color: '#000000',
      powerLevel: 30,
      tier: 5
    }
  ]
};

export const hakiWheelConfigs: WheelConfig[] = [
  observationHakiWheelConfig,
  armamentHakiWheelConfig,
  conquerorsHakiWheelConfig
];