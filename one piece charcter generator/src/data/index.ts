// Central data management for One Piece content databases

// Export all databases
export * from './devilFruits';
export * from './weapons';
export * from './locations';
export * from './fightingStyles';
export * from './crewRoles';
export * from './allegiances';

// Re-export existing data
export * from './wheels';
export * from './luckModifiers';
export * from './statTiers';

import { allDevilFruits, DevilFruit } from './devilFruits';
import { allWeapons, Weapon } from './weapons';
import { allLocations, Location } from './locations';
import { allFightingStyles, FightingStyle } from './fightingStyles';
import { allCrewRoles, CrewRole } from './crewRoles';
import { allAllegiances, Allegiance } from './allegiances';
import { RarityTier } from '../types/core';

// Database statistics
export const databaseStats = {
  devilFruits: allDevilFruits.length,
  weapons: allWeapons.length,
  locations: allLocations.length,
  fightingStyles: allFightingStyles.length,
  crewRoles: allCrewRoles.length,
  allegiances: allAllegiances.length,
  total: allDevilFruits.length + allWeapons.length + allLocations.length + 
         allFightingStyles.length + allCrewRoles.length + allAllegiances.length
};

// Content validation functions
export const validateDevilFruitData = (): boolean => {
  const typeDistribution = {
    'Paramecia': allDevilFruits.filter(df => df.type === 'Paramecia').length,
    'Zoan': allDevilFruits.filter(df => df.type === 'Zoan').length,
    'Ancient Zoan': allDevilFruits.filter(df => df.type === 'Ancient Zoan').length,
    'Mythical Zoan': allDevilFruits.filter(df => df.type === 'Mythical Zoan').length,
    'Logia': allDevilFruits.filter(df => df.type === 'Logia').length
  };

  // Validate that we have fruits of each type
  return Object.values(typeDistribution).every(count => count > 0);
};

export const validateWeaponData = (): boolean => {
  const gradeDistribution = {
    'Normal': allWeapons.filter(w => w.grade === 'Normal').length,
    'Skillful': allWeapons.filter(w => w.grade === 'Skillful').length,
    'Great': allWeapons.filter(w => w.grade === 'Great').length,
    'Supreme': allWeapons.filter(w => w.grade === 'Supreme').length,
    'Black Blade': allWeapons.filter(w => w.grade === 'Black Blade').length,
    'Special': allWeapons.filter(w => w.grade === 'Special').length
  };

  // Validate that we have weapons of each grade
  return gradeDistribution.Normal > 0 && 
         gradeDistribution.Skillful > 0 && 
         gradeDistribution.Great > 0 && 
         gradeDistribution.Supreme > 0;
};

export const validateLocationData = (): boolean => {
  const seaDistribution = {
    'East Blue': allLocations.filter(l => l.sea === 'East Blue').length,
    'West Blue': allLocations.filter(l => l.sea === 'West Blue').length,
    'North Blue': allLocations.filter(l => l.sea === 'North Blue').length,
    'South Blue': allLocations.filter(l => l.sea === 'South Blue').length,
    'Grand Line Paradise': allLocations.filter(l => l.sea === 'Grand Line Paradise').length,
    'New World': allLocations.filter(l => l.sea === 'New World').length
  };

  // Validate that we have locations in each major sea
  return Object.values(seaDistribution).every(count => count > 0);
};

export const validateFightingStyleData = (): boolean => {
  const categoryDistribution = {
    'Martial Arts': allFightingStyles.filter(fs => fs.category === 'Martial Arts').length,
    'Swordsmanship': allFightingStyles.filter(fs => fs.category === 'Swordsmanship').length,
    'Marksmanship': allFightingStyles.filter(fs => fs.category === 'Marksmanship').length,
    'Devil Fruit': allFightingStyles.filter(fs => fs.category === 'Devil Fruit').length,
    'Haki': allFightingStyles.filter(fs => fs.category === 'Haki').length,
    'Technology': allFightingStyles.filter(fs => fs.category === 'Technology').length,
    'Unique': allFightingStyles.filter(fs => fs.category === 'Unique').length
  };

  // Validate that we have styles in major categories
  return categoryDistribution['Martial Arts'] > 0 && 
         categoryDistribution['Swordsmanship'] > 0 && 
         categoryDistribution['Marksmanship'] > 0;
};

export const validateCrewRoleData = (): boolean => {
  const categoryDistribution = {
    'Leadership': allCrewRoles.filter(cr => cr.category === 'Leadership').length,
    'Combat': allCrewRoles.filter(cr => cr.category === 'Combat').length,
    'Navigation': allCrewRoles.filter(cr => cr.category === 'Navigation').length,
    'Support': allCrewRoles.filter(cr => cr.category === 'Support').length,
    'Specialist': allCrewRoles.filter(cr => cr.category === 'Specialist').length,
    'Entertainment': allCrewRoles.filter(cr => cr.category === 'Entertainment').length
  };

  // Validate that we have roles in each category
  return Object.values(categoryDistribution).every(count => count > 0);
};

export const validateAllegianceData = (): boolean => {
  const categoryDistribution = {
    'Pirate': allAllegiances.filter(a => a.category === 'Pirate').length,
    'Marine': allAllegiances.filter(a => a.category === 'Marine').length,
    'Revolutionary': allAllegiances.filter(a => a.category === 'Revolutionary').length,
    'Government': allAllegiances.filter(a => a.category === 'Government').length,
    'Bounty Hunter': allAllegiances.filter(a => a.category === 'Bounty Hunter').length,
    'Civilian': allAllegiances.filter(a => a.category === 'Civilian').length,
    'Criminal': allAllegiances.filter(a => a.category === 'Criminal').length
  };

  // Validate that we have major allegiance types
  return categoryDistribution.Pirate > 0 && 
         categoryDistribution.Marine > 0 && 
         categoryDistribution.Revolutionary > 0;
};

// Master validation function
export const validateAllOnePieceData = (): {
  isValid: boolean;
  results: Record<string, boolean>;
  stats: typeof databaseStats;
} => {
  const results = {
    devilFruits: validateDevilFruitData(),
    weapons: validateWeaponData(),
    locations: validateLocationData(),
    fightingStyles: validateFightingStyleData(),
    crewRoles: validateCrewRoleData(),
    allegiances: validateAllegianceData()
  };

  const isValid = Object.values(results).every(result => result);

  return {
    isValid,
    results,
    stats: databaseStats
  };
};

// Search functions across all databases
export const searchOnePieceContent = (query: string): {
  devilFruits: DevilFruit[];
  weapons: Weapon[];
  locations: Location[];
  fightingStyles: FightingStyle[];
  crewRoles: CrewRole[];
  allegiances: Allegiance[];
} => {
  const lowerQuery = query.toLowerCase();

  return {
    devilFruits: allDevilFruits.filter(df => 
      df.name.toLowerCase().includes(lowerQuery) || 
      df.description.toLowerCase().includes(lowerQuery) ||
      df.ability.toLowerCase().includes(lowerQuery) ||
      (df.notableUsers && df.notableUsers.some(user => user.toLowerCase().includes(lowerQuery)))
    ),
    weapons: allWeapons.filter(w => 
      w.name.toLowerCase().includes(lowerQuery) || 
      w.description.toLowerCase().includes(lowerQuery) ||
      (w.notableUsers && w.notableUsers.some(user => user.toLowerCase().includes(lowerQuery)))
    ),
    locations: allLocations.filter(l => 
      l.name.toLowerCase().includes(lowerQuery) || 
      l.description.toLowerCase().includes(lowerQuery) ||
      l.sea.toLowerCase().includes(lowerQuery)
    ),
    fightingStyles: allFightingStyles.filter(fs => 
      fs.name.toLowerCase().includes(lowerQuery) || 
      fs.description.toLowerCase().includes(lowerQuery) ||
      fs.origin.toLowerCase().includes(lowerQuery) ||
      (fs.notableUsers && fs.notableUsers.some(user => user.toLowerCase().includes(lowerQuery)))
    ),
    crewRoles: allCrewRoles.filter(cr => 
      cr.name.toLowerCase().includes(lowerQuery) || 
      cr.description.toLowerCase().includes(lowerQuery) ||
      (cr.notableHolders && cr.notableHolders.some(holder => holder.toLowerCase().includes(lowerQuery)))
    ),
    allegiances: allAllegiances.filter(a => 
      a.name.toLowerCase().includes(lowerQuery) || 
      a.description.toLowerCase().includes(lowerQuery) ||
      (a.notableMembers && a.notableMembers.some(member => member.toLowerCase().includes(lowerQuery)))
    )
  };
};

// Get content by rarity across all databases
export const getContentByRarity = (rarity: RarityTier): {
  devilFruits: DevilFruit[];
  weapons: Weapon[];
  locations: Location[];
  fightingStyles: FightingStyle[];
  crewRoles: CrewRole[];
  allegiances: Allegiance[];
} => {
  return {
    devilFruits: allDevilFruits.filter(df => df.rarity === rarity),
    weapons: allWeapons.filter(w => w.rarity === rarity),
    locations: allLocations.filter(l => l.rarity === rarity),
    fightingStyles: allFightingStyles.filter(fs => fs.rarity === rarity),
    crewRoles: allCrewRoles.filter(cr => cr.rarity === rarity),
    allegiances: allAllegiances.filter(a => a.rarity === rarity)
  };
};