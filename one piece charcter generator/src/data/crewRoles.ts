import { RarityTier } from '../types/core';

export interface CrewRole {
  id: string;
  name: string;
  category: 'Leadership' | 'Combat' | 'Navigation' | 'Support' | 'Specialist' | 'Entertainment';
  rarity: RarityTier;
  description: string;
  responsibilities: string[];
  powerBonus: number;
  skillRequirements?: string[];
  notableHolders?: string[];
}

// Leadership Roles
export const leadershipRoles: CrewRole[] = [
  {
    id: 'captain',
    name: 'Captain',
    category: 'Leadership',
    rarity: RarityTier.LEGENDARY,
    description: 'The leader of the crew, makes all major decisions and bears ultimate responsibility.',
    responsibilities: ['Lead the crew', 'Make strategic decisions', 'Protect crew members', 'Set crew goals'],
    powerBonus: 10,
    skillRequirements: ['Leadership', 'Strong will', 'Combat ability'],
    notableHolders: ['Monkey D. Luffy', 'Gol D. Roger', 'Edward Newgate']
  },
  {
    id: 'first-mate',
    name: 'First Mate',
    category: 'Leadership',
    rarity: RarityTier.EPIC,
    description: 'The captain\'s right hand, second in command of the crew.',
    responsibilities: ['Support captain', 'Lead in captain\'s absence', 'Crew discipline', 'Strategic planning'],
    powerBonus: 8,
    skillRequirements: ['Leadership', 'Combat ability', 'Loyalty'],
    notableHolders: ['Roronoa Zoro', 'Silvers Rayleigh', 'Marco']
  },
  {
    id: 'commander',
    name: 'Commander',
    category: 'Leadership',
    rarity: RarityTier.VERY_RARE,
    description: 'Leads a division or specific group within a larger crew.',
    responsibilities: ['Division leadership', 'Tactical command', 'Training subordinates'],
    powerBonus: 6,
    skillRequirements: ['Leadership', 'Combat ability', 'Tactical knowledge'],
    notableHolders: ['Division Commanders', 'Sweet Commanders']
  }
];

// Combat Roles
export const combatRoles: CrewRole[] = [
  {
    id: 'swordsman',
    name: 'Swordsman',
    category: 'Combat',
    rarity: RarityTier.UNCOMMON,
    description: 'Specializes in sword-based combat and cutting techniques.',
    responsibilities: ['Frontline combat', 'Cutting obstacles', 'Weapon maintenance'],
    powerBonus: 5,
    skillRequirements: ['Swordsmanship', 'Weapon mastery'],
    notableHolders: ['Roronoa Zoro', 'Vista', 'Mihawk']
  },
  {
    id: 'sniper',
    name: 'Sniper',
    category: 'Combat',
    rarity: RarityTier.RARE,
    description: 'Long-range combat specialist and lookout.',
    responsibilities: ['Long-range support', 'Reconnaissance', 'Precision elimination'],
    powerBonus: 4,
    skillRequirements: ['Marksmanship', 'Patience', 'Observation'],
    notableHolders: ['Usopp', 'Van Augur', 'Yasopp']
  },
  {
    id: 'martial-artist',
    name: 'Martial Artist',
    category: 'Combat',
    rarity: RarityTier.UNCOMMON,
    description: 'Hand-to-hand combat specialist.',
    responsibilities: ['Close combat', 'Physical training', 'Combat instruction'],
    powerBonus: 5,
    skillRequirements: ['Martial arts', 'Physical conditioning'],
    notableHolders: ['Sanji', 'Jinbe', 'Sai']
  },
  {
    id: 'gunner',
    name: 'Gunner',
    category: 'Combat',
    rarity: RarityTier.COMMON,
    description: 'Firearms specialist and artillery expert.',
    responsibilities: ['Ranged combat', 'Artillery operation', 'Weapon maintenance'],
    powerBonus: 3,
    skillRequirements: ['Marksmanship', 'Weapon knowledge'],
    notableHolders: ['Various pirates and marines']
  }
];

// Navigation Roles
export const navigationRoles: CrewRole[] = [
  {
    id: 'navigator',
    name: 'Navigator',
    category: 'Navigation',
    rarity: RarityTier.VERY_RARE,
    description: 'Charts the course and predicts weather patterns.',
    responsibilities: ['Navigation', 'Weather prediction', 'Map making', 'Course plotting'],
    powerBonus: 4,
    skillRequirements: ['Navigation', 'Weather knowledge', 'Mathematics'],
    notableHolders: ['Nami', 'Bepo']
  },
  {
    id: 'helmsman',
    name: 'Helmsman',
    category: 'Navigation',
    rarity: RarityTier.RARE,
    description: 'Steers the ship and manages sailing operations.',
    responsibilities: ['Ship steering', 'Sail management', 'Sea current reading'],
    powerBonus: 3,
    skillRequirements: ['Seamanship', 'Ship handling'],
    notableHolders: ['Jinbe', 'Various crew members']
  }
];

// Support Roles
export const supportRoles: CrewRole[] = [
  {
    id: 'doctor',
    name: 'Doctor',
    category: 'Support',
    rarity: RarityTier.EPIC,
    description: 'Provides medical care and maintains crew health.',
    responsibilities: ['Medical treatment', 'Surgery', 'Medicine preparation', 'Health monitoring'],
    powerBonus: 6,
    skillRequirements: ['Medical knowledge', 'Surgery skills', 'Pharmacology'],
    notableHolders: ['Tony Tony Chopper', 'Marco', 'Trafalgar Law']
  },
  {
    id: 'cook',
    name: 'Cook',
    category: 'Support',
    rarity: RarityTier.RARE,
    description: 'Prepares meals and manages food supplies.',
    responsibilities: ['Meal preparation', 'Food storage', 'Nutrition planning', 'Kitchen management'],
    powerBonus: 3,
    skillRequirements: ['Cooking', 'Nutrition knowledge', 'Food preservation'],
    notableHolders: ['Sanji', 'Thatch', 'Streusen']
  },
  {
    id: 'shipwright',
    name: 'Shipwright',
    category: 'Support',
    rarity: RarityTier.RARE,
    description: 'Maintains and repairs the ship.',
    responsibilities: ['Ship maintenance', 'Repairs', 'Upgrades', 'Construction'],
    powerBonus: 4,
    skillRequirements: ['Carpentry', 'Engineering', 'Ship design'],
    notableHolders: ['Franky', 'Tom', 'Iceburg']
  },
  {
    id: 'quartermaster',
    name: 'Quartermaster',
    category: 'Support',
    rarity: RarityTier.UNCOMMON,
    description: 'Manages supplies and crew discipline.',
    responsibilities: ['Supply management', 'Crew discipline', 'Resource allocation'],
    powerBonus: 2,
    skillRequirements: ['Organization', 'Leadership', 'Accounting'],
    notableHolders: ['Various crew members']
  }
];

// Specialist Roles
export const specialistRoles: CrewRole[] = [
  {
    id: 'archaeologist',
    name: 'Archaeologist',
    category: 'Specialist',
    rarity: RarityTier.LEGENDARY,
    description: 'Studies ancient history and can read Poneglyphs.',
    responsibilities: ['Historical research', 'Poneglyph reading', 'Ancient knowledge'],
    powerBonus: 7,
    skillRequirements: ['Archaeological knowledge', 'Ancient languages', 'Research skills'],
    notableHolders: ['Nico Robin', 'Ohara scholars']
  },
  {
    id: 'scientist',
    name: 'Scientist',
    category: 'Specialist',
    rarity: RarityTier.EPIC,
    description: 'Conducts research and develops new technologies.',
    responsibilities: ['Scientific research', 'Technology development', 'Experimentation'],
    powerBonus: 5,
    skillRequirements: ['Scientific knowledge', 'Research methods', 'Innovation'],
    notableHolders: ['Dr. Vegapunk', 'Caesar Clown', 'Judge']
  },
  {
    id: 'spy',
    name: 'Spy',
    category: 'Specialist',
    rarity: RarityTier.VERY_RARE,
    description: 'Gathers intelligence and conducts covert operations.',
    responsibilities: ['Intelligence gathering', 'Infiltration', 'Covert operations'],
    powerBonus: 4,
    skillRequirements: ['Stealth', 'Deception', 'Information gathering'],
    notableHolders: ['CP agents', 'Revolutionary spies']
  },
  {
    id: 'chronicler',
    name: 'Chronicler',
    category: 'Specialist',
    rarity: RarityTier.RARE,
    description: 'Records the crew\'s adventures and maintains logs.',
    responsibilities: ['Adventure recording', 'Log keeping', 'Story preservation'],
    powerBonus: 2,
    skillRequirements: ['Writing', 'Memory', 'Observation'],
    notableHolders: ['Various crew historians']
  }
];

// Entertainment Roles
export const entertainmentRoles: CrewRole[] = [
  {
    id: 'musician',
    name: 'Musician',
    category: 'Entertainment',
    rarity: RarityTier.RARE,
    description: 'Provides music and entertainment for the crew.',
    responsibilities: ['Musical performance', 'Crew morale', 'Entertainment'],
    powerBonus: 3,
    skillRequirements: ['Musical ability', 'Performance', 'Instrument mastery'],
    notableHolders: ['Brook', 'Scratchmen Apoo']
  },
  {
    id: 'storyteller',
    name: 'Storyteller',
    category: 'Entertainment',
    rarity: RarityTier.UNCOMMON,
    description: 'Entertains the crew with stories and tales.',
    responsibilities: ['Storytelling', 'Crew entertainment', 'Morale boosting'],
    powerBonus: 1,
    skillRequirements: ['Storytelling', 'Charisma', 'Memory'],
    notableHolders: ['Various crew members']
  },
  {
    id: 'jester',
    name: 'Jester',
    category: 'Entertainment',
    rarity: RarityTier.UNCOMMON,
    description: 'Provides comedy and light-hearted entertainment.',
    responsibilities: ['Comedy', 'Crew entertainment', 'Mood lightening'],
    powerBonus: 1,
    skillRequirements: ['Comedy', 'Performance', 'Timing'],
    notableHolders: ['Buggy', 'Various entertainers']
  }
];

// Special/Unique Roles
export const uniqueRoles: CrewRole[] = [
  {
    id: 'pet',
    name: 'Pet/Mascot',
    category: 'Entertainment',
    rarity: RarityTier.RARE,
    description: 'Beloved crew member who provides companionship.',
    responsibilities: ['Companionship', 'Morale support', 'Unique abilities'],
    powerBonus: 2,
    skillRequirements: ['Loyalty', 'Special abilities'],
    notableHolders: ['Chopper (initially)', 'Karoo', 'Carue']
  },
  {
    id: 'apprentice',
    name: 'Apprentice',
    category: 'Support',
    rarity: RarityTier.COMMON,
    description: 'Learning crew member training under experienced pirates.',
    responsibilities: ['Learning', 'Assisting seniors', 'Basic tasks'],
    powerBonus: 1,
    skillRequirements: ['Willingness to learn', 'Basic skills'],
    notableHolders: ['Shanks (formerly)', 'Buggy (formerly)']
  },
  {
    id: 'cabin-boy',
    name: 'Cabin Boy/Girl',
    category: 'Support',
    rarity: RarityTier.COMMON,
    description: 'Junior crew member handling basic ship duties.',
    responsibilities: ['Basic maintenance', 'Errands', 'Learning seamanship'],
    powerBonus: 0,
    skillRequirements: ['Basic seamanship', 'Willingness to work'],
    notableHolders: ['Various young crew members']
  }
];

// Combined crew roles database
export const allCrewRoles: CrewRole[] = [
  ...leadershipRoles,
  ...combatRoles,
  ...navigationRoles,
  ...supportRoles,
  ...specialistRoles,
  ...entertainmentRoles,
  ...uniqueRoles
];

// Helper functions
export const getCrewRolesByCategory = (category: CrewRole['category']): CrewRole[] => {
  return allCrewRoles.filter(role => role.category === category);
};

export const getCrewRolesByRarity = (rarity: RarityTier): CrewRole[] => {
  return allCrewRoles.filter(role => role.rarity === rarity);
};

export const getCrewRoleById = (id: string): CrewRole | undefined => {
  return allCrewRoles.find(role => role.id === id);
};

export const getRandomCrewRole = (category?: CrewRole['category']): CrewRole => {
  const roles = category ? getCrewRolesByCategory(category) : allCrewRoles;
  return roles[Math.floor(Math.random() * roles.length)];
};

// Crew role power multipliers for different categories
export const crewRolePowerMultiplier: Record<CrewRole['category'], number> = {
  'Leadership': 1.8,
  'Combat': 1.5,
  'Navigation': 1.2,
  'Support': 1.1,
  'Specialist': 1.3,
  'Entertainment': 1.0
};