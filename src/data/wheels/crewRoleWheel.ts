// Crew Role wheel configuration with One Piece positions
import { WheelConfig, WheelCategory, RarityTier } from '../../types';

// Pirate Crew Roles
export const pirateCrewRoleWheelConfig: WheelConfig = {
  id: 'pirate_crew_role',
  name: 'Pirate Crew Role',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'crew_member',
      name: 'Crew Member',
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '👤',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'combatant',
      name: 'Combatant',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'navigator',
      name: 'Navigator',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '🧭',
      color: '#4169E1',
      powerLevel: 2
    },
    {
      id: 'cook',
      name: 'Cook',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '👨‍🍳',
      color: '#FF6347',
      powerLevel: 2
    },
    {
      id: 'sniper',
      name: 'Sniper',
      rarity: RarityTier.UNCOMMON,
      probability: 6,
      icon: '🎯',
      color: '#228B22',
      powerLevel: 3
    },
    {
      id: 'doctor',
      name: 'Doctor',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '⚕️',
      color: '#FF69B4',
      powerLevel: 2
    },
    {
      id: 'archaeologist',
      name: 'Archaeologist',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '📚',
      color: '#9370DB',
      powerLevel: 2
    },
    {
      id: 'shipwright',
      name: 'Shipwright',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '🔨',
      color: '#A0522D',
      powerLevel: 2
    },
    {
      id: 'musician',
      name: 'Musician',
      rarity: RarityTier.RARE,
      probability: 2,
      icon: '🎵',
      color: '#FFD700',
      powerLevel: 2
    },
    {
      id: 'helmsman',
      name: 'Helmsman',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '⚓',
      color: '#4682B4',
      powerLevel: 3
    },
    {
      id: 'first_mate',
      name: 'First Mate',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '🥈',
      color: '#C0C0C0',
      powerLevel: 5
    },
    {
      id: 'vice_captain',
      name: 'Vice Captain',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '🥉',
      color: '#CD7F32',
      powerLevel: 6
    },
    {
      id: 'captain',
      name: 'Captain',
      rarity: RarityTier.LEGENDARY,
      probability: 2,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 8
    },
    {
      id: 'yonko',
      name: 'Yonko',
      rarity: RarityTier.MYTHIC,
      probability: 1,
      icon: '👑',
      color: '#8B0000',
      powerLevel: 15
    }
  ]
};

// Marine Ranks
export const marineRankWheelConfig: WheelConfig = {
  id: 'marine_rank',
  name: 'Marine Rank',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'seaman_recruit',
      name: 'Seaman Recruit',
      rarity: RarityTier.COMMON,
      probability: 30,
      icon: '⚓',
      color: '#4682B4',
      powerLevel: 1
    },
    {
      id: 'seaman_apprentice',
      name: 'Seaman Apprentice',
      rarity: RarityTier.COMMON,
      probability: 25,
      icon: '⚓',
      color: '#4682B4',
      powerLevel: 1
    },
    {
      id: 'seaman_first_class',
      name: 'Seaman First Class',
      rarity: RarityTier.UNCOMMON,
      probability: 15,
      icon: '⚓',
      color: '#000080',
      powerLevel: 2
    },
    {
      id: 'petty_officer',
      name: 'Petty Officer',
      rarity: RarityTier.UNCOMMON,
      probability: 10,
      icon: '⚓',
      color: '#000080',
      powerLevel: 2
    },
    {
      id: 'chief_petty_officer',
      name: 'Chief Petty Officer',
      rarity: RarityTier.RARE,
      probability: 8,
      icon: '⚓',
      color: '#191970',
      powerLevel: 3
    },
    {
      id: 'ensign',
      name: 'Ensign',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '🎖️',
      color: '#191970',
      powerLevel: 3
    },
    {
      id: 'lieutenant',
      name: 'Lieutenant',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '🎖️',
      color: '#4169E1',
      powerLevel: 4
    },
    {
      id: 'captain_marine',
      name: 'Captain',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '🎖️',
      color: '#4169E1',
      powerLevel: 5
    },
    {
      id: 'commodore',
      name: 'Commodore',
      rarity: RarityTier.EPIC,
      probability: 1,
      icon: '🎖️',
      color: '#6495ED',
      powerLevel: 6
    },
    {
      id: 'vice_admiral',
      name: 'Vice Admiral',
      rarity: RarityTier.LEGENDARY,
      probability: 0.7,
      icon: '⭐',
      color: '#FFD700',
      powerLevel: 8
    },
    {
      id: 'admiral',
      name: 'Admiral',
      rarity: RarityTier.MYTHIC,
      probability: 0.3,
      icon: '⭐',
      color: '#FF4500',
      powerLevel: 12
    }
  ]
};

// Revolutionary Army Ranks
export const revolutionaryRankWheelConfig: WheelConfig = {
  id: 'revolutionary_rank',
  name: 'Revolutionary Rank',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'revolutionary_member',
      name: 'Revolutionary Member',
      rarity: RarityTier.COMMON,
      probability: 40,
      icon: '🔥',
      color: '#228B22',
      powerLevel: 2
    },
    {
      id: 'squad_leader',
      name: 'Squad Leader',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '🔥',
      color: '#32CD32',
      powerLevel: 3
    },
    {
      id: 'battalion_commander',
      name: 'Battalion Commander',
      rarity: RarityTier.RARE,
      probability: 15,
      icon: '🔥',
      color: '#228B22',
      powerLevel: 4
    },
    {
      id: 'army_commander',
      name: 'Army Commander',
      rarity: RarityTier.VERY_RARE,
      probability: 10,
      icon: '🔥',
      color: '#006400',
      powerLevel: 6
    },
    {
      id: 'chief_of_staff',
      name: 'Chief of Staff',
      rarity: RarityTier.EPIC,
      probability: 7,
      icon: '🔥',
      color: '#8B0000',
      powerLevel: 8
    },
    {
      id: 'supreme_commander',
      name: 'Supreme Commander',
      rarity: RarityTier.LEGENDARY,
      probability: 3,
      icon: '🔥',
      color: '#DC143C',
      powerLevel: 12
    }
  ]
};

// World Government Positions
export const worldGovernmentRoleWheelConfig: WheelConfig = {
  id: 'world_government_role',
  name: 'World Government Role',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'government_agent',
      name: 'Government Agent',
      rarity: RarityTier.COMMON,
      probability: 50,
      icon: '🌍',
      color: '#4169E1',
      powerLevel: 3
    },
    {
      id: 'intelligence_officer',
      name: 'Intelligence Officer',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '🕵️',
      color: '#191970',
      powerLevel: 4
    },
    {
      id: 'special_advisor',
      name: 'Special Advisor',
      rarity: RarityTier.RARE,
      probability: 15,
      icon: '📋',
      color: '#4682B4',
      powerLevel: 5
    },
    {
      id: 'elder_assistant',
      name: 'Elder Assistant',
      rarity: RarityTier.EPIC,
      probability: 8,
      icon: '👔',
      color: '#2F4F4F',
      powerLevel: 7
    },
    {
      id: 'five_elders',
      name: 'Five Elders',
      rarity: RarityTier.MYTHIC,
      probability: 2,
      icon: '👑',
      color: '#000000',
      powerLevel: 15
    }
  ]
};

// Cipher Pol Agents
export const cipherPolRankWheelConfig: WheelConfig = {
  id: 'cipher_pol_rank',
  name: 'Cipher Pol Rank',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'cp_agent',
      name: 'CP Agent',
      rarity: RarityTier.COMMON,
      probability: 60,
      icon: '🕵️',
      color: '#2F4F4F',
      powerLevel: 4
    },
    {
      id: 'cp_senior_agent',
      name: 'CP Senior Agent',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '🕵️',
      color: '#696969',
      powerLevel: 5
    },
    {
      id: 'cp_chief',
      name: 'CP Chief',
      rarity: RarityTier.RARE,
      probability: 10,
      icon: '🕵️',
      color: '#000000',
      powerLevel: 7
    },
    {
      id: 'cp0_agent',
      name: 'CP0 Agent',
      rarity: RarityTier.LEGENDARY,
      probability: 5,
      icon: '🎭',
      color: '#FFFFFF',
      powerLevel: 10
    }
  ]
};

// Generic/Default Crew Role (for other allegiances)
export const crewRoleWheelConfig: WheelConfig = {
  id: 'crew_role',
  name: 'Crew Role',
  category: WheelCategory.CREW_ROLE,
  isRequired: true,
  hasSubwheel: false,
  items: [
    {
      id: 'crew_member',
      name: 'Crew Member',
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '👤',
      color: '#8B4513',
      powerLevel: 1
    },
    {
      id: 'combatant',
      name: 'Combatant',
      rarity: RarityTier.COMMON,
      probability: 20,
      icon: '⚔️',
      color: '#C0C0C0',
      powerLevel: 2
    },
    {
      id: 'navigator',
      name: 'Navigator',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '🧭',
      color: '#4169E1',
      powerLevel: 2
    },
    {
      id: 'cook',
      name: 'Cook',
      rarity: RarityTier.UNCOMMON,
      probability: 8,
      icon: '👨‍🍳',
      color: '#FF6347',
      powerLevel: 2
    },
    {
      id: 'sniper',
      name: 'Sniper',
      rarity: RarityTier.UNCOMMON,
      probability: 6,
      icon: '🎯',
      color: '#228B22',
      powerLevel: 3
    },
    {
      id: 'doctor',
      name: 'Doctor',
      rarity: RarityTier.RARE,
      probability: 5,
      icon: '⚕️',
      color: '#FF69B4',
      powerLevel: 2
    },
    {
      id: 'archaeologist',
      name: 'Archaeologist',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '📚',
      color: '#9370DB',
      powerLevel: 2
    },
    {
      id: 'shipwright',
      name: 'Shipwright',
      rarity: RarityTier.RARE,
      probability: 3,
      icon: '🔨',
      color: '#A0522D',
      powerLevel: 2
    },
    {
      id: 'musician',
      name: 'Musician',
      rarity: RarityTier.RARE,
      probability: 2,
      icon: '🎵',
      color: '#FFD700',
      powerLevel: 2
    },
    {
      id: 'helmsman',
      name: 'Helmsman',
      rarity: RarityTier.VERY_RARE,
      probability: 2,
      icon: '⚓',
      color: '#4682B4',
      powerLevel: 3
    },
    {
      id: 'first_mate',
      name: 'First Mate',
      rarity: RarityTier.VERY_RARE,
      probability: 3,
      icon: '🥈',
      color: '#C0C0C0',
      powerLevel: 5
    },
    {
      id: 'vice_captain',
      name: 'Vice Captain',
      rarity: RarityTier.EPIC,
      probability: 2,
      icon: '🥉',
      color: '#CD7F32',
      powerLevel: 6
    },
    {
      id: 'captain',
      name: 'Captain',
      rarity: RarityTier.LEGENDARY,
      probability: 2,
      icon: '👑',
      color: '#FFD700',
      powerLevel: 8
    },
    {
      id: 'yonko',
      name: 'Yonko',
      rarity: RarityTier.MYTHIC,
      probability: 1,
      icon: '👑',
      color: '#8B0000',
      powerLevel: 15
    }
  ]
};