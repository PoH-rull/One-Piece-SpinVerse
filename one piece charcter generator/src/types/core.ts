// Core enums and types for One Piece Spinverse Character Generator

export enum RarityTier {
  COMMON = 'common',
  UNCOMMON = 'uncommon',
  RARE = 'rare',
  VERY_RARE = 'very_rare',
  EPIC = 'epic',
  LEGENDARY = 'legendary',
  MYTHIC = 'mythic'
}

export enum WheelCategory {
  RACE = 'race',
  BIRTHPLACE = 'birthplace',
  WILL_OF_D = 'will_of_d',
  STATS = 'stats',
  DEVIL_FRUIT = 'devil_fruit',
  DEVIL_FRUIT_TYPE = 'devil_fruit_type',
  DEVIL_FRUIT_SPECIFIC = 'devil_fruit_specific',
  WEAPON = 'weapon',
  WEAPON_TYPE = 'weapon_type',
  WEAPON_GRADE = 'weapon_grade',
  SUBRACE = 'subrace',
  FIGHTING_STYLE = 'fighting_style',
  HAKI = 'haki',
  BOUNTY = 'bounty',
  CREW_ROLE = 'crew_role',
  ALLEGIANCE = 'allegiance',
  GOAL = 'goal',
  PERSONALITY = 'personality',
  BATTLE = 'battle'
}

export enum DevilFruitType {
  PARAMECIA = 'Paramecia',
  ZOAN = 'Zoan',
  ANCIENT_ZOAN = 'Ancient Zoan',
  MYTHICAL_ZOAN = 'Mythical Zoan',
  LOGIA = 'Logia'
}

export enum WeaponUsage {
  BAREHANDED = 'Barehanded',
  SINGLE = 'Single',
  DUAL_WIELD = 'Dual Wield',
  MASTER = 'Master'
}

export enum WeaponGrade {
  NORMAL = 'Normal',
  SKILLFUL = 'Skillful',
  GREAT = 'Great',
  SUPREME = 'Supreme',
  BLACK_BLADE = 'Black Blade'
}

export interface WheelItem {
  id: string;
  name: string;
  rarity: RarityTier;
  probability: number;
  icon: string;
  color: string;
  subrace?: string; // For races with subraces
  tier?: number; // For stat progression (1-7)
  powerLevel?: number; // For battle calculations
}

export interface WheelConfig {
  id: string;
  name: string;
  category: WheelCategory;
  items: WheelItem[];
  dependencies?: string[]; // For conditional wheels
  isRequired: boolean;
  hasSubwheel?: boolean;
  conditionalWheels?: ConditionalWheelConfig[]; // For multi-level conditional systems
}

export interface ConditionalWheelConfig {
  triggerValue: string; // The value that triggers this conditional wheel
  wheelConfig: WheelConfig;
}

export interface RarityConfig {
  tier: RarityTier;
  probability: number;
  color: string;
  powerMultiplier: number;
  visualEffect: string;
}

export interface LuckModifier {
  id: string;
  name: string;
  multiplier: number;
  description: string;
  cost?: number; // For future currency system
}