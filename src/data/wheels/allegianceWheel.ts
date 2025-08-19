// Allegiance wheel configuration with One Piece factions
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const allegianceWheelConfig: WheelConfig = {
  id: 'allegiance',
  name: 'Allegiance',
  category: WheelCategory.ALLEGIANCE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'pirate',
      name: 'Pirate',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '🏴‍☠️',
      color: '#8B0000',
      powerLevel: 2
    },
    {
      id: 'marine',
      name: 'Marine',
      rarity: RarityTier.COMMON,
      probability: 25,
      icon: '⚓',
      color: '#000080',
      powerLevel: 3
    },
    {
      id: 'bounty_hunter',
      name: 'Bounty Hunter',
      rarity: RarityTier.UNCOMMON,
      probability: 12,
      icon: '💰',
      color: '#DAA520',
      powerLevel: 2
    },
    {
      id: 'civilian',
      name: 'Civilian',
      rarity: RarityTier.UNCOMMON,
      probability: 10,
      icon: '👤',
      color: '#808080',
      powerLevel: 1
    },
    {
      id: 'revolutionary',
      name: 'Revolutionary Army',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🔥',
      color: '#228B22',
      powerLevel: 4
    },
    {
      id: 'world_government',
      name: 'World Government',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '🌍',
      color: '#4169E1',
      powerLevel: 4
    },
    {
      id: 'cipher_pol',
      name: 'Cipher Pol',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '🕵️',
      color: '#2F4F4F',
      powerLevel: 5
    },
    {
      id: 'warlord',
      name: 'Warlord',
      rarity: RarityTier.EPIC,
      probability: 1.5,
      icon: '⚔️',
      color: '#9370DB',
      powerLevel: 8
    },
    {
      id: 'yonko_crew',
      name: 'Yonko Crew',
      rarity: RarityTier.LEGENDARY,
      probability: 1,
      icon: '👑',
      color: '#FF4500',
      powerLevel: 10
    },
    {
      id: 'celestial_dragon',
      name: 'Celestial Dragon',
      rarity: RarityTier.MYTHIC,
      probability: 0.5,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 5
    }
  ]
};