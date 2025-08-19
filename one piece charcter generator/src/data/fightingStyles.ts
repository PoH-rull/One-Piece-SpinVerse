import { RarityTier } from '../types/core';

export interface FightingStyle {
  id: string;
  name: string;
  category: 'Martial Arts' | 'Swordsmanship' | 'Marksmanship' | 'Devil Fruit' | 'Haki' | 'Technology' | 'Unique';
  rarity: RarityTier;
  description: string;
  origin: string;
  powerLevel: number;
  specialTechniques?: string[];
  requirements?: string[];
  notableUsers?: string[];
}

// Martial Arts Fighting Styles
export const martialArtsStyles: FightingStyle[] = [
  {
    id: 'fishman-karate',
    name: 'Fishman Karate',
    category: 'Martial Arts',
    rarity: RarityTier.EPIC,
    description: 'A martial art that manipulates water and can strike through it.',
    origin: 'Fishman Island',
    powerLevel: 22,
    specialTechniques: ['Water Shot', 'Shark Brick Fist', 'Ocean Current Shoulder Throw'],
    requirements: ['Fishman physiology preferred', 'Water manipulation training'],
    notableUsers: ['Jinbe', 'Arlong', 'Hatchan']
  },
  {
    id: 'fishman-jujutsu',
    name: 'Fishman Jujutsu',
    category: 'Martial Arts',
    rarity: RarityTier.LEGENDARY,
    description: 'Advanced Fishman martial art that controls water in the environment.',
    origin: 'Fishman Island',
    powerLevel: 26,
    specialTechniques: ['Water Heart', 'Shark Tile True Punch', 'Vagabond Drill'],
    requirements: ['Fishman Karate mastery', 'Advanced water manipulation'],
    notableUsers: ['Jinbe']
  },
  {
    id: 'black-leg-style',
    name: 'Black Leg Style',
    category: 'Martial Arts',
    rarity: RarityTier.LEGENDARY,
    description: 'A kick-based fighting style that can ignite legs with friction.',
    origin: 'Baratie',
    powerLevel: 25,
    specialTechniques: ['Diable Jambe', 'Anti-Manner Kick Course', 'Hell Memories'],
    requirements: ['Leg strength training', 'Cooking knowledge'],
    notableUsers: ['Sanji', 'Zeff']
  },
  {
    id: 'rokushiki',
    name: 'Rokushiki',
    category: 'Martial Arts',
    rarity: RarityTier.VERY_RARE,
    description: 'Six superhuman techniques used by World Government agents.',
    origin: 'World Government',
    powerLevel: 20,
    specialTechniques: ['Soru', 'Tekkai', 'Shigan', 'Geppo', 'Rankyaku', 'Kami-e'],
    requirements: ['Government training', 'Superhuman physical conditioning'],
    notableUsers: ['CP9 agents', 'Marine officers']
  },
  {
    id: 'hasshoken',
    name: 'Hasshoken',
    category: 'Martial Arts',
    rarity: RarityTier.EPIC,
    description: 'A martial art that creates vibrations to destroy from within.',
    origin: 'Kano Country',
    powerLevel: 21,
    specialTechniques: ['Hasshoken Ogi', 'Kiryu Kirikugi', 'Buto'],
    requirements: ['Kano Country training', 'Vibration control'],
    notableUsers: ['Chinjao', 'Sai', 'Boo']
  },
  {
    id: 'newkama-kenpo',
    name: 'Newkama Kenpo',
    category: 'Martial Arts',
    rarity: RarityTier.RARE,
    description: 'A flamboyant martial art emphasizing flexibility and acrobatics.',
    origin: 'Kamabakka Kingdom',
    powerLevel: 18,
    specialTechniques: ['44 no Aesthetic', 'Newkama Inferno', 'Death Wink'],
    requirements: ['Flexibility training', 'Okama way philosophy'],
    notableUsers: ['Emporio Ivankov', 'Bentham (Mr. 2)']
  },
  {
    id: 'life-return',
    name: 'Life Return',
    category: 'Martial Arts',
    rarity: RarityTier.LEGENDARY,
    description: 'Complete control over one\'s body functions and form.',
    origin: 'Advanced training',
    powerLevel: 24,
    specialTechniques: ['Body manipulation', 'Hair control', 'Digestive acceleration'],
    requirements: ['Extreme body control', 'Years of training'],
    notableUsers: ['Kumadori', 'Lucci']
  }
];

// Swordsmanship Styles
export const swordsmanshipStyles: FightingStyle[] = [
  {
    id: 'santoryu',
    name: 'Santoryu (Three Sword Style)',
    category: 'Swordsmanship',
    rarity: RarityTier.LEGENDARY,
    description: 'A unique three-sword fighting style using mouth and both hands.',
    origin: 'Self-developed',
    powerLevel: 28,
    specialTechniques: ['Oni Giri', 'Tatsumaki', 'Asura'],
    requirements: ['Three swords', 'Exceptional jaw strength', 'Ambidextrous skill'],
    notableUsers: ['Roronoa Zoro']
  },
  {
    id: 'ittoryu',
    name: 'Ittoryu (One Sword Style)',
    category: 'Swordsmanship',
    rarity: RarityTier.RARE,
    description: 'Traditional single-sword fighting style.',
    origin: 'Traditional swordsmanship',
    powerLevel: 18,
    specialTechniques: ['Iai techniques', 'Single slash mastery'],
    requirements: ['One sword', 'Traditional training'],
    notableUsers: ['Roronoa Zoro', 'Ryuma']
  },
  {
    id: 'nitoryu',
    name: 'Nitoryu (Two Sword Style)',
    category: 'Swordsmanship',
    rarity: RarityTier.UNCOMMON,
    description: 'Dual-wielding sword fighting style.',
    origin: 'Traditional swordsmanship',
    powerLevel: 16,
    specialTechniques: ['Dual slash', 'Cross techniques'],
    requirements: ['Two swords', 'Ambidextrous training'],
    notableUsers: ['Roronoa Zoro', 'Vista']
  },
  {
    id: 'oden-nitoryu',
    name: 'Oden Nitoryu',
    category: 'Swordsmanship',
    rarity: RarityTier.MYTHIC,
    description: 'Legendary two-sword style capable of cutting anything.',
    origin: 'Wano Country',
    powerLevel: 35,
    specialTechniques: ['Togen Totsuka', 'Paradise Totsuka', 'Oden Two-Sword Style'],
    requirements: ['Legendary swords', 'Advanced Haki', 'Wano training'],
    notableUsers: ['Kozuki Oden']
  },
  {
    id: 'flower-sword-style',
    name: 'Flower Sword Style',
    category: 'Swordsmanship',
    rarity: RarityTier.EPIC,
    description: 'Elegant swordsmanship resembling flower petals.',
    origin: 'Whitebeard Pirates',
    powerLevel: 23,
    specialTechniques: ['Rose Rondo', 'Flower Sword techniques'],
    requirements: ['Dual swords', 'Elegant technique'],
    notableUsers: ['Vista']
  }
];

// Marksmanship Styles
export const marksmanshipStyles: FightingStyle[] = [
  {
    id: 'sniper-king-style',
    name: 'Sniper King Style',
    category: 'Marksmanship',
    rarity: RarityTier.EPIC,
    description: 'Precision sniping with various ammunition types.',
    origin: 'Self-developed',
    powerLevel: 20,
    specialTechniques: ['Special Star', 'Kabuto techniques', 'Pop Green'],
    requirements: ['Slingshot mastery', 'Creative ammunition'],
    notableUsers: ['Usopp']
  },
  {
    id: 'dual-gun-style',
    name: 'Dual Gun Style',
    category: 'Marksmanship',
    rarity: RarityTier.UNCOMMON,
    description: 'Fighting with two pistols simultaneously.',
    origin: 'Pirate tradition',
    powerLevel: 14,
    specialTechniques: ['Dual shot', 'Gun kata'],
    requirements: ['Two firearms', 'Ambidextrous shooting'],
    notableUsers: ['Various pirates']
  },
  {
    id: 'rifle-mastery',
    name: 'Rifle Mastery',
    category: 'Marksmanship',
    rarity: RarityTier.RARE,
    description: 'Expert long-range rifle shooting.',
    origin: 'Military training',
    powerLevel: 18,
    specialTechniques: ['Long-range sniping', 'Precision shots'],
    requirements: ['Rifle', 'Marksmanship training'],
    notableUsers: ['Van Augur', 'Yasopp']
  }
];

// Unique Fighting Styles
export const uniqueStyles: FightingStyle[] = [
  {
    id: 'weather-science',
    name: 'Weather Science',
    category: 'Technology',
    rarity: RarityTier.EPIC,
    description: 'Combat using weather manipulation technology.',
    origin: 'Sky Island technology',
    powerLevel: 22,
    specialTechniques: ['Thunder Lance Tempo', 'Mirage Tempo', 'Thunderbolt Tempo'],
    requirements: ['Clima-Tact', 'Weather knowledge', 'Navigation skills'],
    notableUsers: ['Nami']
  },
  {
    id: 'cyborg-combat',
    name: 'Cyborg Combat',
    category: 'Technology',
    rarity: RarityTier.LEGENDARY,
    description: 'Fighting style utilizing cybernetic enhancements.',
    origin: 'Dr. Vegapunk\'s technology',
    powerLevel: 26,
    specialTechniques: ['Radical Beam', 'Strong Right', 'Coup de Vent'],
    requirements: ['Cybernetic body', 'Cola fuel', 'Engineering knowledge'],
    notableUsers: ['Franky']
  },
  {
    id: 'soul-manipulation',
    name: 'Soul Manipulation',
    category: 'Devil Fruit',
    rarity: RarityTier.MYTHIC,
    description: 'Combat using soul-based powers and homies.',
    origin: 'Soru Soru no Mi',
    powerLevel: 32,
    specialTechniques: ['Soul Pocus', 'Homie creation', 'Life span manipulation'],
    requirements: ['Soru Soru no Mi', 'Fear inducement', 'Soul energy'],
    notableUsers: ['Charlotte Linlin (Big Mom)']
  },
  {
    id: 'bone-music',
    name: 'Soul King Style',
    category: 'Unique',
    rarity: RarityTier.EPIC,
    description: 'Musical combat using soul power and swordsmanship.',
    origin: 'Yomi Yomi no Mi + Music',
    powerLevel: 21,
    specialTechniques: ['Soul Solid', 'Nemuriuta Flanc', 'Kasuriuta Fubuki Giri'],
    requirements: ['Yomi Yomi no Mi', 'Musical instrument', 'Soul energy'],
    notableUsers: ['Brook']
  },
  {
    id: 'archaeology-combat',
    name: 'Archaeology Combat',
    category: 'Devil Fruit',
    rarity: RarityTier.LEGENDARY,
    description: 'Combat using body part multiplication and ancient knowledge.',
    origin: 'Hana Hana no Mi + Archaeological training',
    powerLevel: 24,
    specialTechniques: ['Clutch', 'Gigantesco Mano', 'Demonio Fleur'],
    requirements: ['Hana Hana no Mi', 'Archaeological knowledge', 'Strategic thinking'],
    notableUsers: ['Nico Robin']
  },
  {
    id: 'doctor-combat',
    name: 'Medical Combat',
    category: 'Devil Fruit',
    rarity: RarityTier.RARE,
    description: 'Combat utilizing medical knowledge and transformations.',
    origin: 'Hito Hito no Mi + Medical training',
    powerLevel: 19,
    specialTechniques: ['Monster Point', 'Rumble Ball', 'Medical precision'],
    requirements: ['Hito Hito no Mi', 'Medical knowledge', 'Rumble Ball'],
    notableUsers: ['Tony Tony Chopper']
  }
];

// Haki-based Fighting Styles
export const hakiStyles: FightingStyle[] = [
  {
    id: 'conquerors-haki-mastery',
    name: 'Conqueror\'s Haki Mastery',
    category: 'Haki',
    rarity: RarityTier.MYTHIC,
    description: 'Advanced use of Conqueror\'s Haki for combat.',
    origin: 'Innate ability + training',
    powerLevel: 35,
    specialTechniques: ['Haki coating', 'Conqueror\'s clash', 'Supreme King intimidation'],
    requirements: ['Conqueror\'s Haki', 'Supreme willpower', 'Advanced training'],
    notableUsers: ['Shanks', 'Kaido', 'Luffy']
  },
  {
    id: 'advanced-armament',
    name: 'Advanced Armament Haki',
    category: 'Haki',
    rarity: RarityTier.LEGENDARY,
    description: 'Internal destruction and emission Armament Haki.',
    origin: 'Advanced Haki training',
    powerLevel: 28,
    specialTechniques: ['Internal destruction', 'Haki emission', 'Barrier creation'],
    requirements: ['Armament Haki', 'Advanced training', 'Flow control'],
    notableUsers: ['Rayleigh', 'Luffy', 'Sentomaru']
  },
  {
    id: 'future-sight',
    name: 'Future Sight',
    category: 'Haki',
    rarity: RarityTier.LEGENDARY,
    description: 'Advanced Observation Haki that sees the future.',
    origin: 'Advanced Haki training',
    powerLevel: 26,
    specialTechniques: ['Future prediction', 'Dodge mastery', 'Counter-attacks'],
    requirements: ['Observation Haki', 'Calm mind', 'Advanced training'],
    notableUsers: ['Charlotte Katakuri', 'Luffy']
  }
];

// Basic Combat Styles
export const basicStyles: FightingStyle[] = [
  {
    id: 'basic-brawling',
    name: 'Basic Brawling',
    category: 'Martial Arts',
    rarity: RarityTier.COMMON,
    description: 'Simple hand-to-hand combat without formal training.',
    origin: 'Street fighting',
    powerLevel: 8,
    specialTechniques: ['Punch', 'Kick', 'Grapple'],
    requirements: ['Physical strength'],
    notableUsers: ['Many pirates and marines']
  },
  {
    id: 'basic-swordsmanship',
    name: 'Basic Swordsmanship',
    category: 'Swordsmanship',
    rarity: RarityTier.COMMON,
    description: 'Fundamental sword fighting techniques.',
    origin: 'Basic training',
    powerLevel: 10,
    specialTechniques: ['Slash', 'Thrust', 'Block'],
    requirements: ['Sword', 'Basic training'],
    notableUsers: ['Many swordsmen']
  },
  {
    id: 'basic-gunmanship',
    name: 'Basic Gunmanship',
    category: 'Marksmanship',
    rarity: RarityTier.COMMON,
    description: 'Standard firearm usage and tactics.',
    origin: 'Military/Pirate training',
    powerLevel: 9,
    specialTechniques: ['Aimed shot', 'Quick draw', 'Reload'],
    requirements: ['Firearm', 'Basic training'],
    notableUsers: ['Many pirates and marines']
  }
];

// Combined fighting styles database
export const allFightingStyles: FightingStyle[] = [
  ...martialArtsStyles,
  ...swordsmanshipStyles,
  ...marksmanshipStyles,
  ...uniqueStyles,
  ...hakiStyles,
  ...basicStyles
];

// Helper functions
export const getFightingStylesByCategory = (category: FightingStyle['category']): FightingStyle[] => {
  return allFightingStyles.filter(style => style.category === category);
};

export const getFightingStylesByRarity = (rarity: RarityTier): FightingStyle[] => {
  return allFightingStyles.filter(style => style.rarity === rarity);
};

export const getFightingStyleById = (id: string): FightingStyle | undefined => {
  return allFightingStyles.find(style => style.id === id);
};

export const getRandomFightingStyle = (category?: FightingStyle['category']): FightingStyle => {
  const styles = category ? getFightingStylesByCategory(category) : allFightingStyles;
  return styles[Math.floor(Math.random() * styles.length)];
};

// Fighting style power multipliers for different categories
export const fightingStyleMultiplier: Record<FightingStyle['category'], number> = {
  'Martial Arts': 1.2,
  'Swordsmanship': 1.3,
  'Marksmanship': 1.1,
  'Devil Fruit': 1.5,
  'Haki': 1.8,
  'Technology': 1.4,
  'Unique': 1.6
};