// Fighting Style wheel configuration with One Piece martial arts
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const fightingStyleWheelConfig: WheelConfig = {
  id: 'fighting_style',
  name: 'Fighting Style',
  category: WheelCategory.FIGHTING_STYLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'brawling',
      name: 'Brawling',
      rarity: RarityTier.COMMON,
      probability: 30.5,
      icon: '👊',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'swordsmanship',
      name: 'Swordsmanship',
      rarity: RarityTier.COMMON,
      probability: 25,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'gunner',
      name: 'Gunner',
      rarity: RarityTier.UNCOMMON,
      probability: 15,
      icon: '🔫',
      color: '#696969',
      powerLevel: 2
    },
    {
      id: 'fishman_karate',
      name: 'Fishman Karate',
      rarity: RarityTier.RARE,
      probability: 8,
      icon: '🌊',
      color: '#4682B4',
      powerLevel: 4
    },
    {
      id: 'black_leg_style',
      name: 'Black Leg Style',
      rarity: RarityTier.RARE,
      probability: 6,
      icon: '🦵',
      color: '#000000',
      powerLevel: 4
    },
    {
      id: 'rokushiki',
      name: 'Rokushiki',
      rarity: RarityTier.VERY_RARE,
      probability: 5,
      icon: '👤',
      color: '#2F4F4F',
      powerLevel: 5
    },
    {
      id: 'electro',
      name: 'Electro',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '⚡',
      color: '#FFD700',
      powerLevel: 4
    },
    {
      id: 'newkama_kenpo',
      name: 'Newkama Kenpo',
      rarity: RarityTier.EPIC,
      probability: 2.5,
      icon: '💃',
      color: '#FF69B4',
      powerLevel: 3
    },
    {
      id: 'hasshoken',
      name: 'Hasshoken',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '💥',
      color: '#8B0000',
      powerLevel: 5
    },
    {
      id: 'ryusoken',
      name: 'Ryusoken',
      rarity: RarityTier.EPIC,
      probability: 1.5,
      icon: '🐉',
      color: '#FF4500',
      powerLevel: 5
    },
    {
      id: 'jio_ken',
      name: 'Jio-Ken',
      rarity: RarityTier.LEGENDARY,
      probability: 1,
      icon: '🔥',
      color: '#DC143C',
      powerLevel: 6
    },
    {
      id: 'oden_two_sword_style',
      name: 'Oden Two Sword Style',
      rarity: RarityTier.MYTHIC,
      probability: 0.5,
      icon: '🗡️',
      color: '#FFD700',
      powerLevel: 10
    }
  ]
};