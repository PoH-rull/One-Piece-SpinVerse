import { RarityTier } from '../types/core';

export interface Allegiance {
  id: string;
  name: string;
  category: 'Pirate' | 'Marine' | 'Revolutionary' | 'Government' | 'Bounty Hunter' | 'Civilian' | 'Criminal';
  rarity: RarityTier;
  description: string;
  goals: string[];
  powerBonus: number;
  reputation: 'Heroic' | 'Neutral' | 'Villainous' | 'Mixed';
  notableMembers?: string[];
  headquarters?: string;
}

// Pirate Allegiances
export const pirateAllegiances: Allegiance[] = [
  {
    id: 'straw-hat-pirates',
    name: 'Straw Hat Pirates',
    category: 'Pirate',
    rarity: RarityTier.LEGENDARY,
    description: 'A small but incredibly powerful crew led by Monkey D. Luffy.',
    goals: ['Find One Piece', 'Achieve individual dreams', 'Adventure and freedom'],
    powerBonus: 8,
    reputation: 'Heroic',
    notableMembers: ['Monkey D. Luffy', 'Roronoa Zoro', 'Nami', 'Usopp', 'Sanji'],
    headquarters: 'Thousand Sunny'
  },
  {
    id: 'red-hair-pirates',
    name: 'Red Hair Pirates',
    category: 'Pirate',
    rarity: RarityTier.MYTHIC,
    description: 'One of the Four Emperors crews, known for their balanced strength.',
    goals: ['Maintain balance in the New World', 'Protect territories'],
    powerBonus: 12,
    reputation: 'Heroic',
    notableMembers: ['Shanks', 'Benn Beckman', 'Yasopp', 'Lucky Roux'],
    headquarters: 'Red Force'
  },
  {
    id: 'whitebeard-pirates',
    name: 'Whitebeard Pirates',
    category: 'Pirate',
    rarity: RarityTier.MYTHIC,
    description: 'Former strongest pirate crew, known as a family.',
    goals: ['Protect family', 'Maintain territories', 'Honor Whitebeard\'s legacy'],
    powerBonus: 11,
    reputation: 'Heroic',
    notableMembers: ['Edward Newgate (deceased)', 'Marco', 'Portgas D. Ace (deceased)'],
    headquarters: 'Moby Dick (destroyed)'
  },
  {
    id: 'big-mom-pirates',
    name: 'Big Mom Pirates',
    category: 'Pirate',
    rarity: RarityTier.MYTHIC,
    description: 'Yonko crew focused on creating a diverse family nation.',
    goals: ['Create nation of all races', 'Collect rare races', 'Expand territory'],
    powerBonus: 10,
    reputation: 'Villainous',
    notableMembers: ['Charlotte Linlin', 'Charlotte Katakuri', 'Charlotte Smoothie'],
    headquarters: 'Whole Cake Island'
  },
  {
    id: 'beast-pirates',
    name: 'Beast Pirates',
    category: 'Pirate',
    rarity: RarityTier.MYTHIC,
    description: 'Yonko crew focused on creating the strongest army.',
    goals: ['Create strongest crew', 'Start great war', 'Dominate through strength'],
    powerBonus: 11,
    reputation: 'Villainous',
    notableMembers: ['Kaido', 'King', 'Queen', 'Jack'],
    headquarters: 'Onigashima'
  },
  {
    id: 'blackbeard-pirates',
    name: 'Blackbeard Pirates',
    category: 'Pirate',
    rarity: RarityTier.MYTHIC,
    description: 'Ambitious crew seeking to become Pirate King through any means.',
    goals: ['Become Pirate King', 'Collect powerful Devil Fruits', 'Cause chaos'],
    powerBonus: 10,
    reputation: 'Villainous',
    notableMembers: ['Marshall D. Teach', 'Shiryu', 'Van Augur', 'Jesus Burgess'],
    headquarters: 'Saber of Xebec'
  },
  {
    id: 'heart-pirates',
    name: 'Heart Pirates',
    category: 'Pirate',
    rarity: RarityTier.EPIC,
    description: 'Medical-focused pirate crew led by the Surgeon of Death.',
    goals: ['Learn the Will of D', 'Defeat Doflamingo (completed)', 'Support Straw Hats'],
    powerBonus: 6,
    reputation: 'Mixed',
    notableMembers: ['Trafalgar Law', 'Bepo', 'Shachi', 'Penguin'],
    headquarters: 'Polar Tang'
  },
  {
    id: 'kid-pirates',
    name: 'Kid Pirates',
    category: 'Pirate',
    rarity: RarityTier.EPIC,
    description: 'Violent pirate crew known for their brutality.',
    goals: ['Become Pirate King', 'Defeat the Four Emperors', 'Cause destruction'],
    powerBonus: 6,
    reputation: 'Villainous',
    notableMembers: ['Eustass Kid', 'Killer', 'Heat', 'Wire'],
    headquarters: 'Victoria Punk'
  },
  {
    id: 'generic-pirate-crew',
    name: 'Independent Pirate Crew',
    category: 'Pirate',
    rarity: RarityTier.COMMON,
    description: 'A typical pirate crew seeking treasure and adventure.',
    goals: ['Find treasure', 'Adventure', 'Freedom'],
    powerBonus: 2,
    reputation: 'Mixed',
    headquarters: 'Various ships'
  }
];

// Marine Allegiances
export const marineAllegiances: Allegiance[] = [
  {
    id: 'marine-headquarters',
    name: 'Marine Headquarters',
    category: 'Marine',
    rarity: RarityTier.VERY_RARE,
    description: 'The main force of the World Government\'s military.',
    goals: ['Maintain justice', 'Capture pirates', 'Protect civilians'],
    powerBonus: 5,
    reputation: 'Heroic',
    notableMembers: ['Sakazuki (Akainu)', 'Borsalino (Kizaru)', 'Issho (Fujitora)'],
    headquarters: 'New Marineford'
  },
  {
    id: 'marine-branch',
    name: 'Local Marine Branch',
    category: 'Marine',
    rarity: RarityTier.COMMON,
    description: 'Regional Marine forces maintaining local order.',
    goals: ['Local peacekeeping', 'Pirate suppression', 'Law enforcement'],
    powerBonus: 3,
    reputation: 'Heroic',
    headquarters: 'Various Marine bases'
  },
  {
    id: 'sword',
    name: 'SWORD',
    category: 'Marine',
    rarity: RarityTier.LEGENDARY,
    description: 'Secret Marine unit operating independently.',
    goals: ['Covert operations', 'Internal investigations', 'Special missions'],
    powerBonus: 7,
    reputation: 'Heroic',
    notableMembers: ['X Drake', 'Koby', 'Helmeppo'],
    headquarters: 'Classified'
  }
];

// Revolutionary Allegiances
export const revolutionaryAllegiances: Allegiance[] = [
  {
    id: 'revolutionary-army',
    name: 'Revolutionary Army',
    category: 'Revolutionary',
    rarity: RarityTier.LEGENDARY,
    description: 'Organization fighting against the World Government.',
    goals: ['Overthrow World Government', 'Free oppressed people', 'End Celestial Dragon rule'],
    powerBonus: 8,
    reputation: 'Heroic',
    notableMembers: ['Monkey D. Dragon', 'Sabo', 'Emporio Ivankov', 'Bartholomew Kuma'],
    headquarters: 'Baltigo (former), Kamabakka Kingdom'
  }
];

// Government Allegiances
export const governmentAllegiances: Allegiance[] = [
  {
    id: 'cipher-pol-9',
    name: 'Cipher Pol 9',
    category: 'Government',
    rarity: RarityTier.EPIC,
    description: 'Elite World Government assassination unit.',
    goals: ['Eliminate threats to World Government', 'Covert operations', 'Intelligence gathering'],
    powerBonus: 7,
    reputation: 'Villainous',
    notableMembers: ['Rob Lucci', 'Kaku', 'Kalifa', 'Jabra'],
    headquarters: 'Enies Lobby (former)'
  },
  {
    id: 'cipher-pol-0',
    name: 'Cipher Pol 0',
    category: 'Government',
    rarity: RarityTier.LEGENDARY,
    description: 'Highest level World Government agents serving Celestial Dragons.',
    goals: ['Protect Celestial Dragons', 'Eliminate major threats', 'Maintain world order'],
    powerBonus: 9,
    reputation: 'Villainous',
    notableMembers: ['Rob Lucci', 'Stussy', 'Kaku'],
    headquarters: 'Mariejois'
  },
  {
    id: 'world-government',
    name: 'World Government',
    category: 'Government',
    rarity: RarityTier.VERY_RARE,
    description: 'The ruling body of the world.',
    goals: ['Maintain world order', 'Protect Celestial Dragons', 'Control information'],
    powerBonus: 6,
    reputation: 'Mixed',
    notableMembers: ['Five Elders', 'Im-sama', 'Kong'],
    headquarters: 'Mariejois'
  },
  {
    id: 'seven-warlords',
    name: 'Seven Warlords of the Sea',
    category: 'Government',
    rarity: RarityTier.LEGENDARY,
    description: 'Government-sanctioned pirates (system abolished).',
    goals: ['Balance of power', 'Government cooperation', 'Personal goals'],
    powerBonus: 8,
    reputation: 'Mixed',
    notableMembers: ['Dracule Mihawk', 'Boa Hancock', 'Jinbe (former)'],
    headquarters: 'Various'
  }
];

// Bounty Hunter Allegiances
export const bountyHunterAllegiances: Allegiance[] = [
  {
    id: 'baroque-works',
    name: 'Baroque Works',
    category: 'Criminal',
    rarity: RarityTier.EPIC,
    description: 'Former criminal organization disguised as bounty hunters.',
    goals: ['Overthrow Alabasta (failed)', 'Criminal activities', 'Profit'],
    powerBonus: 5,
    reputation: 'Villainous',
    notableMembers: ['Crocodile', 'Nico Robin (former)', 'Mr. 1', 'Miss Doublefinger'],
    headquarters: 'Rain Dinners (former)'
  },
  {
    id: 'independent-bounty-hunter',
    name: 'Independent Bounty Hunter',
    category: 'Bounty Hunter',
    rarity: RarityTier.UNCOMMON,
    description: 'Solo or small group bounty hunters.',
    goals: ['Capture bounties', 'Earn money', 'Justice (sometimes)'],
    powerBonus: 3,
    reputation: 'Neutral',
    notableMembers: ['Roronoa Zoro (former)', 'Johnny and Yosaku'],
    headquarters: 'Various'
  }
];

// Civilian Allegiances
export const civilianAllegiances: Allegiance[] = [
  {
    id: 'kingdom-citizen',
    name: 'Kingdom Citizen',
    category: 'Civilian',
    rarity: RarityTier.COMMON,
    description: 'Citizen of a World Government affiliated kingdom.',
    goals: ['Peaceful life', 'Prosperity', 'Family safety'],
    powerBonus: 1,
    reputation: 'Neutral',
    headquarters: 'Various kingdoms'
  },
  {
    id: 'merchant',
    name: 'Merchant',
    category: 'Civilian',
    rarity: RarityTier.UNCOMMON,
    description: 'Trader traveling between islands.',
    goals: ['Profit', 'Trade expansion', 'Safe passage'],
    powerBonus: 2,
    reputation: 'Neutral',
    headquarters: 'Various trading posts'
  },
  {
    id: 'scientist',
    name: 'Independent Scientist',
    category: 'Civilian',
    rarity: RarityTier.RARE,
    description: 'Researcher working on various scientific projects.',
    goals: ['Scientific advancement', 'Discovery', 'Knowledge'],
    powerBonus: 4,
    reputation: 'Neutral',
    notableMembers: ['Dr. Vegapunk', 'Caesar Clown (criminal)', 'Vinsmoke Judge'],
    headquarters: 'Various laboratories'
  }
];

// Criminal Organizations
export const criminalAllegiances: Allegiance[] = [
  {
    id: 'donquixote-family',
    name: 'Donquixote Family',
    category: 'Criminal',
    rarity: RarityTier.LEGENDARY,
    description: 'Former criminal organization led by Doflamingo.',
    goals: ['Control underworld (failed)', 'Destroy world order', 'Profit from chaos'],
    powerBonus: 7,
    reputation: 'Villainous',
    notableMembers: ['Donquixote Doflamingo', 'Vergo', 'Pica', 'Diamante'],
    headquarters: 'Dressrosa (former)'
  },
  {
    id: 'germa-66',
    name: 'Germa 66',
    category: 'Criminal',
    rarity: RarityTier.EPIC,
    description: 'Military organization and mercenary army.',
    goals: ['Conquer North Blue', 'Scientific advancement', 'Military dominance'],
    powerBonus: 6,
    reputation: 'Villainous',
    notableMembers: ['Vinsmoke Judge', 'Vinsmoke Ichiji', 'Vinsmoke Niji', 'Vinsmoke Yonji'],
    headquarters: 'Germa Kingdom'
  },
  {
    id: 'underworld-broker',
    name: 'Underworld Organization',
    category: 'Criminal',
    rarity: RarityTier.RARE,
    description: 'Criminal organization dealing in illegal goods.',
    goals: ['Profit from illegal trade', 'Control black market', 'Avoid authorities'],
    powerBonus: 4,
    reputation: 'Villainous',
    headquarters: 'Various hidden locations'
  }
];

// Combined allegiances database
export const allAllegiances: Allegiance[] = [
  ...pirateAllegiances,
  ...marineAllegiances,
  ...revolutionaryAllegiances,
  ...governmentAllegiances,
  ...bountyHunterAllegiances,
  ...civilianAllegiances,
  ...criminalAllegiances
];

// Helper functions
export const getAllegiancesByCategory = (category: Allegiance['category']): Allegiance[] => {
  return allAllegiances.filter(allegiance => allegiance.category === category);
};

export const getAllegiancesByRarity = (rarity: RarityTier): Allegiance[] => {
  return allAllegiances.filter(allegiance => allegiance.rarity === rarity);
};

export const getAllegiancesByReputation = (reputation: Allegiance['reputation']): Allegiance[] => {
  return allAllegiances.filter(allegiance => allegiance.reputation === reputation);
};

export const getAllegianceById = (id: string): Allegiance | undefined => {
  return allAllegiances.find(allegiance => allegiance.id === id);
};

export const getRandomAllegiance = (category?: Allegiance['category'], reputation?: Allegiance['reputation']): Allegiance => {
  let allegiances = allAllegiances;
  
  if (category) {
    allegiances = allegiances.filter(a => a.category === category);
  }
  
  if (reputation) {
    allegiances = allegiances.filter(a => a.reputation === reputation);
  }
  
  return allegiances[Math.floor(Math.random() * allegiances.length)];
};

// Allegiance power multipliers for different categories
export const allegiancePowerMultiplier: Record<Allegiance['category'], number> = {
  'Pirate': 1.4,
  'Marine': 1.2,
  'Revolutionary': 1.3,
  'Government': 1.5,
  'Bounty Hunter': 1.1,
  'Civilian': 0.8,
  'Criminal': 1.2
};

// Reputation modifiers
export const reputationModifier: Record<Allegiance['reputation'], number> = {
  'Heroic': 1.1,
  'Neutral': 1.0,
  'Villainous': 1.2,
  'Mixed': 1.05
};