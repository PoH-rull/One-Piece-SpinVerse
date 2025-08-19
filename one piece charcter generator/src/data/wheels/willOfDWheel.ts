// Will of D. wheel configuration with appropriate rarity
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

export const willOfDWheelConfig: WheelConfig = {
  id: 'will_of_d',
  name: 'Will of D.',
  category: WheelCategory.WILL_OF_D,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'no',
      name: 'No',
      rarity: RarityTier.COMMON,
      probability: 97,
      icon: '❌',
      color: '#808080',
      powerLevel: 0
    },
    {
      id: 'unknown',
      name: 'Unknown',
      rarity: RarityTier.RARE,
      probability: 2.5,
      icon: '❓',
      color: '#9370DB',
      powerLevel: 2
    },
    {
      id: 'yes',
      name: 'Yes',
      rarity: RarityTier.MYTHIC,
      probability: 0.5,
      icon: '⚡',
      color: '#FFD700',
      powerLevel: 10
    }
  ]
};