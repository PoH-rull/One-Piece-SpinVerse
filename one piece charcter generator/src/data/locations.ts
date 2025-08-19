import { RarityTier } from '../types/core';

export interface Location {
  id: string;
  name: string;
  sea: 'East Blue' | 'West Blue' | 'North Blue' | 'South Blue' | 'Grand Line Paradise' | 'New World' | 'Calm Belt' | 'Red Line';
  type: 'Island' | 'City' | 'Kingdom' | 'Sea' | 'Sky Island' | 'Underwater' | 'Special';
  rarity: RarityTier;
  description: string;
  climate?: string;
  notableFeatures?: string[];
  dangerLevel: number; // 1-10 scale
  powerBonus?: number; // Bonus for characters born here
}

// East Blue Locations
export const eastBlueLocations: Location[] = [
  {
    id: 'foosha-village',
    name: 'Foosha Village',
    sea: 'East Blue',
    type: 'Island',
    rarity: RarityTier.UNCOMMON,
    description: 'A peaceful village where the Pirate King was executed and Luffy grew up.',
    climate: 'Temperate',
    notableFeatures: ['Windmill', 'Peaceful harbor', 'Mountain bandits'],
    dangerLevel: 2,
    powerBonus: 2
  },
  {
    id: 'shells-town',
    name: 'Shells Town',
    sea: 'East Blue',
    type: 'City',
    rarity: RarityTier.COMMON,
    description: 'A Marine base town where Zoro was imprisoned.',
    climate: 'Temperate',
    notableFeatures: ['Marine Base 153', 'Execution platform'],
    dangerLevel: 3,
    powerBonus: 1
  },
  {
    id: 'orange-town',
    name: 'Orange Town',
    sea: 'East Blue',
    type: 'City',
    rarity: RarityTier.COMMON,
    description: 'A town terrorized by Buggy the Clown.',
    climate: 'Temperate',
    notableFeatures: ['Pet food shop', 'Mayor\'s house'],
    dangerLevel: 4,
    powerBonus: 1
  },
  {
    id: 'syrup-village',
    name: 'Syrup Village',
    sea: 'East Blue',
    type: 'Island',
    rarity: RarityTier.COMMON,
    description: 'Usopp\'s hometown, known for its peaceful atmosphere.',
    climate: 'Temperate',
    notableFeatures: ['Kaya\'s mansion', 'Steep cliffs'],
    dangerLevel: 2,
    powerBonus: 1
  },
  {
    id: 'baratie',
    name: 'Baratie',
    sea: 'East Blue',
    type: 'Special',
    rarity: RarityTier.EPIC,
    description: 'A floating restaurant ship run by former pirates.',
    climate: 'Ocean',
    notableFeatures: ['Sea restaurant', 'Fighting cooks', 'Floating ship'],
    dangerLevel: 5,
    powerBonus: 3
  },
  {
    id: 'cocoyasi-village',
    name: 'Cocoyasi Village',
    sea: 'East Blue',
    type: 'Island',
    rarity: RarityTier.UNCOMMON,
    description: 'Nami\'s hometown, formerly under Arlong\'s control.',
    climate: 'Tropical',
    notableFeatures: ['Tangerine groves', 'Arlong Park (destroyed)'],
    dangerLevel: 3,
    powerBonus: 2
  },
  {
    id: 'loguetown',
    name: 'Loguetown',
    sea: 'East Blue',
    type: 'City',
    rarity: RarityTier.VERY_RARE,
    description: 'The town where Gol D. Roger was born and executed.',
    climate: 'Temperate',
    notableFeatures: ['Execution platform', 'Marine base', 'Weapon shops'],
    dangerLevel: 6,
    powerBonus: 4
  }
];

// Grand Line Paradise Locations
export const grandLineParadiseLocations: Location[] = [
  {
    id: 'reverse-mountain',
    name: 'Reverse Mountain',
    sea: 'Grand Line Paradise',
    type: 'Special',
    rarity: RarityTier.EPIC,
    description: 'The entrance to the Grand Line where four seas meet.',
    climate: 'Variable',
    notableFeatures: ['Upward flowing currents', 'Lighthouse', 'Laboon'],
    dangerLevel: 8,
    powerBonus: 5
  },
  {
    id: 'whisky-peak',
    name: 'Whisky Peak',
    sea: 'Grand Line Paradise',
    type: 'Island',
    rarity: RarityTier.UNCOMMON,
    description: 'A cactus-shaped island inhabited by bounty hunters.',
    climate: 'Desert',
    notableFeatures: ['Cactus rocks', 'Baroque Works agents'],
    dangerLevel: 5,
    powerBonus: 2
  },
  {
    id: 'little-garden',
    name: 'Little Garden',
    sea: 'Grand Line Paradise',
    type: 'Island',
    rarity: RarityTier.RARE,
    description: 'A prehistoric island inhabited by giants and dinosaurs.',
    climate: 'Prehistoric',
    notableFeatures: ['Dinosaurs', 'Giant warriors', 'Volcanic activity'],
    dangerLevel: 7,
    powerBonus: 4
  },
  {
    id: 'drum-island',
    name: 'Drum Island',
    sea: 'Grand Line Paradise',
    type: 'Kingdom',
    rarity: RarityTier.RARE,
    description: 'A winter island known for its medical expertise.',
    climate: 'Winter',
    notableFeatures: ['Drum Rockies', 'Cherry blossoms', 'Medical kingdom'],
    dangerLevel: 4,
    powerBonus: 3
  },
  {
    id: 'alabasta',
    name: 'Alabasta',
    sea: 'Grand Line Paradise',
    type: 'Kingdom',
    rarity: RarityTier.VERY_RARE,
    description: 'A large desert kingdom with ancient history.',
    climate: 'Desert',
    notableFeatures: ['Poneglyph', 'Royal palace', 'Sandora River'],
    dangerLevel: 6,
    powerBonus: 4
  },
  {
    id: 'jaya',
    name: 'Jaya',
    sea: 'Grand Line Paradise',
    type: 'Island',
    rarity: RarityTier.RARE,
    description: 'An island with half of it launched into the sky.',
    climate: 'Tropical',
    notableFeatures: ['Golden bell', 'Knock up stream', 'Ancient ruins'],
    dangerLevel: 6,
    powerBonus: 3
  },
  {
    id: 'skypiea',
    name: 'Skypiea',
    sea: 'Grand Line Paradise',
    type: 'Sky Island',
    rarity: RarityTier.EPIC,
    description: 'A sky island 10,000 meters above the sea.',
    climate: 'Sky',
    notableFeatures: ['Island clouds', 'Dial technology', 'Vearth'],
    dangerLevel: 7,
    powerBonus: 6
  },
  {
    id: 'water-7',
    name: 'Water 7',
    sea: 'Grand Line Paradise',
    type: 'City',
    rarity: RarityTier.VERY_RARE,
    description: 'A water city famous for shipbuilding.',
    climate: 'Aquatic',
    notableFeatures: ['Galley-La Company', 'Sea train', 'Aqua Laguna'],
    dangerLevel: 5,
    powerBonus: 4
  },
  {
    id: 'enies-lobby',
    name: 'Enies Lobby',
    sea: 'Grand Line Paradise',
    type: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'The judicial island of the World Government.',
    climate: 'Perpetual day',
    notableFeatures: ['Gates of Justice', 'Tower of Law', 'No night'],
    dangerLevel: 9,
    powerBonus: 7
  },
  {
    id: 'thriller-bark',
    name: 'Thriller Bark',
    sea: 'Grand Line Paradise',
    type: 'Special',
    rarity: RarityTier.EPIC,
    description: 'The world\'s largest pirate ship, resembling an island.',
    climate: 'Perpetual night',
    notableFeatures: ['Zombie army', 'Moria\'s castle', 'Floating ship'],
    dangerLevel: 8,
    powerBonus: 5
  }
];

// New World Locations
export const newWorldLocations: Location[] = [
  {
    id: 'fishman-island',
    name: 'Fishman Island',
    sea: 'New World',
    type: 'Underwater',
    rarity: RarityTier.LEGENDARY,
    description: 'An underwater kingdom 10,000 meters below the sea.',
    climate: 'Underwater',
    notableFeatures: ['Coral Hill', 'Ryugu Palace', 'Sea Forest'],
    dangerLevel: 7,
    powerBonus: 8
  },
  {
    id: 'punk-hazard',
    name: 'Punk Hazard',
    sea: 'New World',
    type: 'Island',
    rarity: RarityTier.EPIC,
    description: 'An island split between fire and ice from an Admiral battle.',
    climate: 'Fire and Ice',
    notableFeatures: ['Burning Lands', 'Frozen Lands', 'Research facility'],
    dangerLevel: 9,
    powerBonus: 6
  },
  {
    id: 'dressrosa',
    name: 'Dressrosa',
    sea: 'New World',
    type: 'Kingdom',
    rarity: RarityTier.LEGENDARY,
    description: 'The kingdom of love, passion, and toys ruled by Doflamingo.',
    climate: 'Mediterranean',
    notableFeatures: ['Colosseum', 'Toy house', 'Flower field'],
    dangerLevel: 8,
    powerBonus: 7
  },
  {
    id: 'zou',
    name: 'Zou',
    sea: 'New World',
    type: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'A moving island on the back of a giant elephant.',
    climate: 'Tropical',
    notableFeatures: ['Mokomo Dukedom', 'Whale Forest', 'Moving island'],
    dangerLevel: 6,
    powerBonus: 8
  },
  {
    id: 'whole-cake-island',
    name: 'Whole Cake Island',
    sea: 'New World',
    type: 'Island',
    rarity: RarityTier.LEGENDARY,
    description: 'Big Mom\'s territory made entirely of sweets.',
    climate: 'Sweet',
    notableFeatures: ['Whole Cake Chateau', 'Living food', 'Seducing Woods'],
    dangerLevel: 10,
    powerBonus: 9
  },
  {
    id: 'wano-country',
    name: 'Wano Country',
    sea: 'New World',
    type: 'Kingdom',
    rarity: RarityTier.MYTHIC,
    description: 'A closed-off samurai country with ancient traditions.',
    climate: 'Temperate',
    notableFeatures: ['Flower Capital', 'Onigashima', 'Waterfall entrance'],
    dangerLevel: 10,
    powerBonus: 10
  },
  {
    id: 'elbaf',
    name: 'Elbaf',
    sea: 'New World',
    type: 'Kingdom',
    rarity: RarityTier.MYTHIC,
    description: 'The kingdom of giants, strongest country in the world.',
    climate: 'Northern',
    notableFeatures: ['World Tree', 'Giant warriors', 'Yggdrasil'],
    dangerLevel: 9,
    powerBonus: 10
  },
  {
    id: 'laugh-tale',
    name: 'Laugh Tale',
    sea: 'New World',
    type: 'Special',
    rarity: RarityTier.MYTHIC,
    description: 'The final island where One Piece is located.',
    climate: 'Unknown',
    notableFeatures: ['One Piece treasure', 'Final island', 'Rio Poneglyph'],
    dangerLevel: 10,
    powerBonus: 15
  }
];

// Other Seas Locations
export const westBlueLocations: Location[] = [
  {
    id: 'ohara',
    name: 'Ohara',
    sea: 'West Blue',
    type: 'Island',
    rarity: RarityTier.LEGENDARY,
    description: 'The island of scholars, destroyed by the World Government.',
    climate: 'Temperate',
    notableFeatures: ['Tree of Knowledge (destroyed)', 'Archaeological site'],
    dangerLevel: 8,
    powerBonus: 6
  },
  {
    id: 'ilusia-kingdom',
    name: 'Ilusia Kingdom',
    sea: 'West Blue',
    type: 'Kingdom',
    rarity: RarityTier.RARE,
    description: 'A kingdom in West Blue with political significance.',
    climate: 'Temperate',
    notableFeatures: ['Royal palace', 'Political intrigue'],
    dangerLevel: 4,
    powerBonus: 3
  }
];

export const northBlueLocations: Location[] = [
  {
    id: 'germa-kingdom',
    name: 'Germa Kingdom',
    sea: 'North Blue',
    type: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'A mobile kingdom of scientific advancement and warfare.',
    climate: 'Artificial',
    notableFeatures: ['Germa 66', 'Scientific technology', 'Mobile kingdom'],
    dangerLevel: 8,
    powerBonus: 7
  },
  {
    id: 'flevance',
    name: 'Flevance',
    sea: 'North Blue',
    type: 'Kingdom',
    rarity: RarityTier.EPIC,
    description: 'The White City, destroyed by Amber Lead poisoning.',
    climate: 'Temperate',
    notableFeatures: ['White buildings', 'Amber Lead mines (destroyed)'],
    dangerLevel: 9,
    powerBonus: 5
  },
  {
    id: 'swallow-island',
    name: 'Swallow Island',
    sea: 'North Blue',
    type: 'Island',
    rarity: RarityTier.UNCOMMON,
    description: 'An island in North Blue with a notable Marine base.',
    climate: 'Temperate',
    notableFeatures: ['Marine base', 'Training facilities'],
    dangerLevel: 5,
    powerBonus: 2
  }
];

export const southBlueLocations: Location[] = [
  {
    id: 'baterilla',
    name: 'Baterilla',
    sea: 'South Blue',
    type: 'Island',
    rarity: RarityTier.LEGENDARY,
    description: 'The birthplace of Portgas D. Ace.',
    climate: 'Tropical',
    notableFeatures: ['Peaceful village', 'Historical significance'],
    dangerLevel: 3,
    powerBonus: 6
  },
  {
    id: 'karate-island',
    name: 'Karate Island',
    sea: 'South Blue',
    type: 'Island',
    rarity: RarityTier.RARE,
    description: 'An island dedicated to martial arts training.',
    climate: 'Temperate',
    notableFeatures: ['Martial arts dojos', 'Training grounds'],
    dangerLevel: 6,
    powerBonus: 4
  }
];

// Special Locations
export const specialLocations: Location[] = [
  {
    id: 'marineford',
    name: 'Marineford',
    sea: 'Grand Line Paradise',
    type: 'Special',
    rarity: RarityTier.MYTHIC,
    description: 'The former Marine Headquarters, site of the great war.',
    climate: 'Temperate',
    notableFeatures: ['Marine HQ (destroyed)', 'Execution platform', 'War memorial'],
    dangerLevel: 10,
    powerBonus: 8
  },
  {
    id: 'mariejois',
    name: 'Mariejois',
    sea: 'Red Line',
    type: 'Special',
    rarity: RarityTier.MYTHIC,
    description: 'The holy land where the World Government resides.',
    climate: 'Controlled',
    notableFeatures: ['Pangaea Castle', 'World Government', 'Celestial Dragons'],
    dangerLevel: 10,
    powerBonus: 10
  },
  {
    id: 'impel-down',
    name: 'Impel Down',
    sea: 'Calm Belt',
    type: 'Special',
    rarity: RarityTier.LEGENDARY,
    description: 'The great underwater prison.',
    climate: 'Underground',
    notableFeatures: ['Level 6 Eternal Hell', 'Sea Kings', 'Torture chambers'],
    dangerLevel: 10,
    powerBonus: 7
  },
  {
    id: 'amazon-lily',
    name: 'Amazon Lily',
    sea: 'Calm Belt',
    type: 'Kingdom',
    rarity: RarityTier.LEGENDARY,
    description: 'The island of women warriors protected by Sea Kings.',
    climate: 'Tropical',
    notableFeatures: ['Kuja tribe', 'Sea Kings protection', 'Haki users'],
    dangerLevel: 8,
    powerBonus: 8
  }
];

// Combined locations database
export const allLocations: Location[] = [
  ...eastBlueLocations,
  ...grandLineParadiseLocations,
  ...newWorldLocations,
  ...westBlueLocations,
  ...northBlueLocations,
  ...southBlueLocations,
  ...specialLocations
];

// Helper functions
export const getLocationsBySea = (sea: Location['sea']): Location[] => {
  return allLocations.filter(location => location.sea === sea);
};

export const getLocationsByType = (type: Location['type']): Location[] => {
  return allLocations.filter(location => location.type === type);
};

export const getLocationsByRarity = (rarity: RarityTier): Location[] => {
  return allLocations.filter(location => location.rarity === rarity);
};

export const getLocationById = (id: string): Location | undefined => {
  return allLocations.find(location => location.id === id);
};

export const getRandomLocation = (sea?: Location['sea'], type?: Location['type']): Location => {
  let locations = allLocations;
  
  if (sea) {
    locations = locations.filter(l => l.sea === sea);
  }
  
  if (type) {
    locations = locations.filter(l => l.type === type);
  }
  
  return locations[Math.floor(Math.random() * locations.length)];
};

// Sea danger level multipliers for power calculations
export const seaDangerMultiplier: Record<Location['sea'], number> = {
  'East Blue': 1.0,
  'West Blue': 1.1,
  'North Blue': 1.1,
  'South Blue': 1.1,
  'Grand Line Paradise': 1.5,
  'New World': 2.0,
  'Calm Belt': 1.8,
  'Red Line': 2.2
};