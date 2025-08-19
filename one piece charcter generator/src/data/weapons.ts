import { RarityTier } from '../types/core';

export interface Weapon {
  id: string;
  name: string;
  type: 'Sword' | 'Gun' | 'Staff' | 'Spear' | 'Hammer' | 'Bow' | 'Gauntlets' | 'Whip' | 'Scythe' | 'Other';
  grade: 'Normal' | 'Skillful' | 'Great' | 'Supreme' | 'Black Blade' | 'Special';
  rarity: RarityTier;
  description: string;
  powerLevel: number;
  specialAbility?: string;
  notableUsers?: string[];
}

// Supreme Grade Swords (12 total)
export const supremeGradeSwords: Weapon[] = [
  {
    id: 'yoru',
    name: 'Yoru',
    type: 'Sword',
    grade: 'Supreme',
    rarity: RarityTier.MYTHIC,
    description: 'The strongest sword in the world, wielded by the World\'s Strongest Swordsman.',
    powerLevel: 35,
    specialAbility: 'Can cut through anything with perfect technique',
    notableUsers: ['Dracule Mihawk']
  },
  {
    id: 'ace',
    name: 'Ace',
    type: 'Sword',
    grade: 'Supreme',
    rarity: RarityTier.MYTHIC,
    description: 'One of the 12 Supreme Grade swords, known for its incredible sharpness.',
    powerLevel: 33,
    notableUsers: ['Gol D. Roger']
  },
  {
    id: 'murakumogiri',
    name: 'Murakumogiri',
    type: 'Spear',
    grade: 'Supreme',
    rarity: RarityTier.MYTHIC,
    description: 'A supreme grade naginata wielded by the World\'s Strongest Man.',
    powerLevel: 34,
    specialAbility: 'Can channel earthquake powers',
    notableUsers: ['Edward Newgate (Whitebeard)']
  },
  {
    id: 'shodai-kitetsu',
    name: 'Shodai Kitetsu',
    type: 'Sword',
    grade: 'Supreme',
    rarity: RarityTier.MYTHIC,
    description: 'The first and strongest of the cursed Kitetsu swords.',
    powerLevel: 32,
    specialAbility: 'Cursed blade that brings misfortune to enemies',
    notableUsers: ['Unknown']
  }
];

// Great Grade Swords (21 total)
export const greatGradeSwords: Weapon[] = [
  {
    id: 'enma',
    name: 'Enma',
    type: 'Sword',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'A sword that can cut through to the bottom of hell, drains Haki.',
    powerLevel: 28,
    specialAbility: 'Forcibly draws out the wielder\'s Haki',
    notableUsers: ['Kozuki Oden', 'Roronoa Zoro']
  },
  {
    id: 'ame-no-habakiri',
    name: 'Ame no Habakiri',
    type: 'Sword',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'A legendary sword capable of cutting through heaven itself.',
    powerLevel: 27,
    notableUsers: ['Kozuki Oden', 'Kozuki Momonosuke']
  },
  {
    id: 'nidai-kitetsu',
    name: 'Nidai Kitetsu',
    type: 'Sword',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'The second generation of the cursed Kitetsu swords.',
    powerLevel: 26,
    specialAbility: 'Cursed blade with bloodthirsty nature',
    notableUsers: ['Kozuki Sukiyaki']
  },
  {
    id: 'wado-ichimonji',
    name: 'Wado Ichimonji',
    type: 'Sword',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'A straight-edged sword with a white scabbard and hilt.',
    powerLevel: 25,
    notableUsers: ['Kuina', 'Roronoa Zoro']
  },
  {
    id: 'shusui',
    name: 'Shusui',
    type: 'Sword',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'A black blade that has been permanently hardened through battles.',
    powerLevel: 26,
    specialAbility: 'Black blade - permanently hardened',
    notableUsers: ['Ryuma', 'Roronoa Zoro']
  }
];

// Skillful Grade Swords (50 total)
export const skillfulGradeSwords: Weapon[] = [
  {
    id: 'sandai-kitetsu',
    name: 'Sandai Kitetsu',
    type: 'Sword',
    grade: 'Skillful',
    rarity: RarityTier.EPIC,
    description: 'The third generation of the cursed Kitetsu swords.',
    powerLevel: 20,
    specialAbility: 'Cursed blade that tests the wielder\'s luck',
    notableUsers: ['Roronoa Zoro']
  },
  {
    id: 'yubashiri',
    name: 'Yubashiri',
    type: 'Sword',
    grade: 'Skillful',
    rarity: RarityTier.EPIC,
    description: 'A light and well-balanced sword, destroyed by rust.',
    powerLevel: 18,
    notableUsers: ['Roronoa Zoro (formerly)']
  },
  {
    id: 'kashu',
    name: 'Kashu',
    type: 'Sword',
    grade: 'Skillful',
    rarity: RarityTier.EPIC,
    description: 'One of Vista\'s twin swords.',
    powerLevel: 19,
    notableUsers: ['Vista']
  },
  {
    id: 'arashi',
    name: 'Arashi',
    type: 'Sword',
    grade: 'Skillful',
    rarity: RarityTier.EPIC,
    description: 'One of Vista\'s twin swords.',
    powerLevel: 19,
    notableUsers: ['Vista']
  }
];

// Normal Grade Weapons
export const normalGradeWeapons: Weapon[] = [
  {
    id: 'katana-standard',
    name: 'Standard Katana',
    type: 'Sword',
    grade: 'Normal',
    rarity: RarityTier.COMMON,
    description: 'A basic katana used by many swordsmen.',
    powerLevel: 8
  },
  {
    id: 'cutlass',
    name: 'Cutlass',
    type: 'Sword',
    grade: 'Normal',
    rarity: RarityTier.COMMON,
    description: 'A curved sword favored by pirates.',
    powerLevel: 7
  },
  {
    id: 'flintlock-pistol',
    name: 'Flintlock Pistol',
    type: 'Gun',
    grade: 'Normal',
    rarity: RarityTier.COMMON,
    description: 'A basic single-shot pistol.',
    powerLevel: 6
  },
  {
    id: 'musket',
    name: 'Musket',
    type: 'Gun',
    grade: 'Normal',
    rarity: RarityTier.UNCOMMON,
    description: 'A long-barreled firearm with good range.',
    powerLevel: 9
  },
  {
    id: 'bo-staff',
    name: 'Bo Staff',
    type: 'Staff',
    grade: 'Normal',
    rarity: RarityTier.COMMON,
    description: 'A long wooden staff used for combat.',
    powerLevel: 7
  }
];

// Special Weapons (Unique/Legendary)
export const specialWeapons: Weapon[] = [
  {
    id: 'clima-tact',
    name: 'Clima-Tact',
    type: 'Staff',
    grade: 'Special',
    rarity: RarityTier.EPIC,
    description: 'A weather-controlling staff that can create various weather phenomena.',
    powerLevel: 22,
    specialAbility: 'Weather manipulation and lightning generation',
    notableUsers: ['Nami']
  },
  {
    id: 'kabuto',
    name: 'Kabuto',
    type: 'Other',
    grade: 'Special',
    rarity: RarityTier.VERY_RARE,
    description: 'A slingshot that can fire various projectiles with incredible accuracy.',
    powerLevel: 15,
    specialAbility: 'Enhanced accuracy and special ammunition',
    notableUsers: ['Usopp']
  },
  {
    id: 'funkfreed',
    name: 'Funkfreed',
    type: 'Sword',
    grade: 'Special',
    rarity: RarityTier.EPIC,
    description: 'A sword that ate the Zou Zou no Mi, can transform into an elephant.',
    powerLevel: 18,
    specialAbility: 'Can transform into an elephant',
    notableUsers: ['Spandam']
  },
  {
    id: 'mogura',
    name: 'Mogura',
    type: 'Spear',
    grade: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'A trident wielded by a Yonko, can channel soul power.',
    powerLevel: 30,
    specialAbility: 'Can be imbued with soul power',
    notableUsers: ['Charlotte Linlin (Big Mom)']
  },
  {
    id: 'hassaikai',
    name: 'Hassaikai',
    type: 'Other',
    grade: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'A massive spiked club wielded by the strongest creature.',
    powerLevel: 32,
    specialAbility: 'Can channel Conqueror\'s Haki coating',
    notableUsers: ['Kaido']
  },
  {
    id: 'gryphon',
    name: 'Gryphon',
    type: 'Sword',
    grade: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'A saber wielded by a Yonko, known for its incredible cutting power.',
    powerLevel: 31,
    specialAbility: 'Can cut through anything with Haki coating',
    notableUsers: ['Shanks']
  }
];

// Guns and Firearms
export const firearms: Weapon[] = [
  {
    id: 'yellow-monkey',
    name: 'Yellow Monkey',
    type: 'Gun',
    grade: 'Skillful',
    rarity: RarityTier.EPIC,
    description: 'A powerful rifle used by a skilled marksman.',
    powerLevel: 20,
    notableUsers: ['Yasopp']
  },
  {
    id: 'senriku',
    name: 'Senriku',
    type: 'Gun',
    grade: 'Great',
    rarity: RarityTier.LEGENDARY,
    description: 'A legendary rifle with incredible range and power.',
    powerLevel: 25,
    notableUsers: ['Van Augur']
  },
  {
    id: 'dual-flintlocks',
    name: 'Dual Flintlocks',
    type: 'Gun',
    grade: 'Normal',
    rarity: RarityTier.UNCOMMON,
    description: 'A pair of flintlock pistols for dual-wielding.',
    powerLevel: 10
  }
];

// Combined weapons database
export const allWeapons: Weapon[] = [
  ...supremeGradeSwords,
  ...greatGradeSwords,
  ...skillfulGradeSwords,
  ...normalGradeWeapons,
  ...specialWeapons,
  ...firearms
];

// Helper functions
export const getWeaponsByType = (type: Weapon['type']): Weapon[] => {
  return allWeapons.filter(weapon => weapon.type === type);
};

export const getWeaponsByGrade = (grade: Weapon['grade']): Weapon[] => {
  return allWeapons.filter(weapon => weapon.grade === grade);
};

export const getWeaponsByRarity = (rarity: RarityTier): Weapon[] => {
  return allWeapons.filter(weapon => weapon.rarity === rarity);
};

export const getWeaponById = (id: string): Weapon | undefined => {
  return allWeapons.find(weapon => weapon.id === id);
};

export const getRandomWeapon = (type?: Weapon['type'], grade?: Weapon['grade']): Weapon => {
  let weapons = allWeapons;
  
  if (type) {
    weapons = weapons.filter(w => w.type === type);
  }
  
  if (grade) {
    weapons = weapons.filter(w => w.grade === grade);
  }
  
  return weapons[Math.floor(Math.random() * weapons.length)];
};

// Weapon grade hierarchy for power calculations
export const weaponGradePowerMultiplier: Record<Weapon['grade'], number> = {
  'Normal': 1.0,
  'Skillful': 1.3,
  'Great': 1.6,
  'Supreme': 2.0,
  'Black Blade': 2.2,
  'Special': 1.8
};