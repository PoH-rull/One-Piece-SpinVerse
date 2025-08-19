// Weapon wheel configuration with conditional system: Usage → Type → Grade
import { WheelConfig, WheelCategory, RarityTier, WheelItem, WeaponUsage, WeaponGrade } from '../../types';

// Main Weapon wheel - determines weapon usage
export const weaponWheelConfig: WheelConfig = {
  id: 'weapon',
  name: 'Weapon Usage',
  category: WheelCategory.WEAPON,
  isRequired: true,
  hasSubwheel: true,
  items: [
    {
      id: 'barehanded',
      name: WeaponUsage.BAREHANDED,
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '✊',
      color: '#8B4513',
      powerLevel: 2
    },
    {
      id: 'single',
      name: WeaponUsage.SINGLE,
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 3
    },
    {
      id: 'dual_wield',
      name: WeaponUsage.DUAL_WIELD,
      rarity: RarityTier.UNCOMMON,
      probability: 20,
      icon: '⚔️⚔️',
      color: '#FFD700',
      powerLevel: 4
    },
    {
      id: 'master',
      name: WeaponUsage.MASTER,
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🗡️',
      color: '#FF4500',
      powerLevel: 6
    }
  ]
};

// Weapon Type wheel - determines the type of weapon
export const weaponTypeWheelConfig: WheelConfig = {
  id: 'weapon_type',
  name: 'Weapon Type',
  category: WheelCategory.WEAPON_TYPE,
  isRequired: false,
  hasSubwheel: true,
  items: [
    {
      id: 'sword',
      name: 'Sword',
      rarity: RarityTier.COMMON,
      probability: 30,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 3
    },
    {
      id: 'katana',
      name: 'Katana',
      rarity: RarityTier.UNCOMMON,
      probability: 20,
      icon: '🗡️',
      color: '#2F4F4F',
      powerLevel: 4
    },
    {
      id: 'gun',
      name: 'Gun',
      rarity: RarityTier.UNCOMMON,
      probability: 15,
      icon: '🔫',
      color: '#696969',
      powerLevel: 3
    },
    {
      id: 'rifle',
      name: 'Rifle',
      rarity: RarityTier.RARE,
      probability: 10,
      icon: '🔫',
      color: '#8B4513',
      powerLevel: 4
    },
    {
      id: 'spear',
      name: 'Spear',
      rarity: RarityTier.RARE,
      probability: 8,
      icon: '🔱',
      color: '#DAA520',
      powerLevel: 4
    },
    {
      id: 'staff',
      name: 'Staff',
      rarity: RarityTier.RARE,
      probability: 7,
      icon: '🪄',
      color: '#8B4513',
      powerLevel: 3
    },
    {
      id: 'hammer',
      name: 'Hammer',
      rarity: RarityTier.VERY_RARE,
      probability: 5,
      icon: '🔨',
      color: '#A0522D',
      powerLevel: 5
    },
    {
      id: 'scythe',
      name: 'Scythe',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '🗡️',
      color: '#8B0000',
      powerLevel: 5
    },
    {
      id: 'cannon',
      name: 'Cannon',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '💥',
      color: '#FF4500',
      powerLevel: 6
    }
  ]
};

// Weapon Grade wheel - determines the grade/quality of the weapon
export const weaponGradeWheelConfig: WheelConfig = {
  id: 'weapon_grade',
  name: 'Weapon Grade',
  category: WheelCategory.WEAPON_GRADE,
  isRequired: false,
  items: [
    {
      id: 'normal',
      name: WeaponGrade.NORMAL,
      rarity: RarityTier.COMMON,
      probability: 50,
      icon: '⚔️',
      color: '#808080',
      powerLevel: 1
    },
    {
      id: 'skillful',
      name: WeaponGrade.SKILLFUL,
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'great',
      name: WeaponGrade.GREAT,
      rarity: RarityTier.RARE,
      probability: 15,
      icon: '⚔️',
      color: '#DAA520',
      powerLevel: 4
    },
    {
      id: 'supreme',
      name: WeaponGrade.SUPREME,
      rarity: RarityTier.LEGENDARY,
      probability: 8,
      icon: '⚔️',
      color: '#FF4500',
      powerLevel: 7
    },
    {
      id: 'black_blade',
      name: WeaponGrade.BLACK_BLADE,
      rarity: RarityTier.MYTHIC,
      probability: 2,
      icon: '🗡️',
      color: '#000000',
      powerLevel: 10
    }
  ]
};

// Add conditional wheels after all weapon wheels are defined
weaponWheelConfig.conditionalWheels = [
  {
    triggerValue: 'single',
    wheelConfig: weaponTypeWheelConfig
  },
  {
    triggerValue: 'dual_wield',
    wheelConfig: weaponTypeWheelConfig
  },
  {
    triggerValue: 'master',
    wheelConfig: weaponTypeWheelConfig
  }
];

weaponTypeWheelConfig.conditionalWheels = [
  {
    triggerValue: 'sword',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'katana',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'gun',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'rifle',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'spear',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'staff',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'hammer',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'scythe',
    wheelConfig: weaponGradeWheelConfig
  },
  {
    triggerValue: 'cannon',
    wheelConfig: weaponGradeWheelConfig
  }
];