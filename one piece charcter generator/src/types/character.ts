// Character-related interfaces for One Piece Spinverse

import { RarityTier, WheelItem } from './core';

export interface OnePieceCharacter {
  id: string;
  name: string;
  race: RaceResult;
  birthplace: WheelItem;
  willOfD: boolean | null; // true, false, or null for unknown
  stats: OnePieceStats;
  devilFruit?: DevilFruitResult;
  weapon?: WeaponResult;
  fightingStyle: WheelItem;
  haki: HakiAbilities;
  bounty: number; // In Berry
  crewRole: WheelItem;
  allegiance: WheelItem;
  goal: WheelItem;
  personality: WheelItem;
  overallPower: number;
  createdAt: Date;
}

export interface RaceResult {
  mainRace: WheelItem;
  subrace?: WheelItem; // For Fishman, Mink, etc.
}

export interface OnePieceStats {
  strength: StatResult;
  speed: StatResult;
  endurance: StatResult;
  intelligence: StatResult;
  battleIQ: StatResult;
  luck: StatResult;
}

export interface StatResult {
  tier: number; // 1-7
  label: string; // Stat-specific label
  rarity: RarityTier;
  powerValue: number; // For battle calculations
}

export interface DevilFruitResult {
  hasFruit: boolean;
  type?: 'Paramecia' | 'Zoan' | 'Ancient Zoan' | 'Mythical Zoan' | 'Logia';
  name?: string;
  ability?: string;
  awakened?: boolean;
}

export interface WeaponResult {
  hasWeapon: boolean;
  usage?: 'Single' | 'Dual Wield' | 'Master';
  type?: WheelItem;
  grade?: 'Normal' | 'Skillful' | 'Great' | 'Supreme' | 'Black Blade';
}

export interface HakiAbilities {
  observation: HakiLevel;
  armament: HakiLevel;
  conquerors: HakiLevel | null;
}

export interface HakiLevel {
  level: number; // 0-5
  mastery: string; // Basic, Advanced, etc.
}