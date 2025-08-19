import { RarityTier } from '../types/core';

export interface DevilFruit {
  id: string;
  name: string;
  type: 'Paramecia' | 'Zoan' | 'Ancient Zoan' | 'Mythical Zoan' | 'Logia';
  rarity: RarityTier;
  ability: string;
  description: string;
  powerLevel: number;
  awakening?: string;
  notableUsers?: string[];
}

// Paramecia Devil Fruits
export const parameciaDFs: DevilFruit[] = [
  {
    id: 'gomu-gomu',
    name: 'Gomu Gomu no Mi',
    type: 'Paramecia',
    rarity: RarityTier.LEGENDARY,
    ability: 'Rubber Body',
    description: 'Grants the user a rubber body, making them immune to blunt attacks and electricity.',
    powerLevel: 25,
    awakening: 'Gear 5 - Sun God Nika transformation',
    notableUsers: ['Monkey D. Luffy']
  },
  {
    id: 'bara-bara',
    name: 'Bara Bara no Mi',
    type: 'Paramecia',
    rarity: RarityTier.UNCOMMON,
    ability: 'Chop-Chop',
    description: 'Allows the user to split their body into pieces and control them independently.',
    powerLevel: 8,
    notableUsers: ['Buggy']
  },
  {
    id: 'sube-sube',
    name: 'Sube Sube no Mi',
    type: 'Paramecia',
    rarity: RarityTier.RARE,
    ability: 'Slip-Slip',
    description: 'Makes the user\'s skin smooth and slippery, deflecting attacks.',
    powerLevel: 6,
    notableUsers: ['Alvida']
  },
  {
    id: 'bomu-bomu',
    name: 'Bomu Bomu no Mi',
    type: 'Paramecia',
    rarity: RarityTier.VERY_RARE,
    ability: 'Bomb-Bomb',
    description: 'Allows the user to make any part of their body explode.',
    powerLevel: 12,
    notableUsers: ['Mr. 5']
  },
  {
    id: 'kilo-kilo',
    name: 'Kilo Kilo no Mi',
    type: 'Paramecia',
    rarity: RarityTier.UNCOMMON,
    ability: 'Weight Control',
    description: 'Allows the user to change their weight from 1 to 10,000 kilograms.',
    powerLevel: 7,
    notableUsers: ['Miss Valentine']
  }
];

// Zoan Devil Fruits
export const zoanDFs: DevilFruit[] = [
  {
    id: 'ushi-ushi-bison',
    name: 'Ushi Ushi no Mi, Model: Bison',
    type: 'Zoan',
    rarity: RarityTier.UNCOMMON,
    ability: 'Bison Transformation',
    description: 'Allows the user to transform into a bison or bison-human hybrid.',
    powerLevel: 10,
    notableUsers: ['Dalton']
  },
  {
    id: 'hito-hito',
    name: 'Hito Hito no Mi',
    type: 'Zoan',
    rarity: RarityTier.RARE,
    ability: 'Human Transformation',
    description: 'Allows animals to transform into humans or human-animal hybrids.',
    powerLevel: 15,
    awakening: 'Monster Point - uncontrolled giant form',
    notableUsers: ['Tony Tony Chopper']
  },
  {
    id: 'tori-tori-falcon',
    name: 'Tori Tori no Mi, Model: Falcon',
    type: 'Zoan',
    rarity: RarityTier.UNCOMMON,
    ability: 'Falcon Transformation',
    description: 'Allows the user to transform into a falcon or falcon-human hybrid.',
    powerLevel: 9,
    notableUsers: ['Pell']
  },
  {
    id: 'inu-inu-jackal',
    name: 'Inu Inu no Mi, Model: Jackal',
    type: 'Zoan',
    rarity: RarityTier.UNCOMMON,
    ability: 'Jackal Transformation',
    description: 'Allows the user to transform into a jackal or jackal-human hybrid.',
    powerLevel: 8,
    notableUsers: ['Chaka']
  },
  {
    id: 'uma-uma',
    name: 'Uma Uma no Mi',
    type: 'Zoan',
    rarity: RarityTier.UNCOMMON,
    ability: 'Horse Transformation',
    description: 'Allows the user to transform into a horse or horse-human hybrid.',
    powerLevel: 7,
    notableUsers: ['Pierre']
  }
];

// Ancient Zoan Devil Fruits
export const ancientZoanDFs: DevilFruit[] = [
  {
    id: 'ryu-ryu-allosaurus',
    name: 'Ryu Ryu no Mi, Model: Allosaurus',
    type: 'Ancient Zoan',
    rarity: RarityTier.EPIC,
    ability: 'Allosaurus Transformation',
    description: 'Allows the user to transform into an allosaurus or allosaurus-human hybrid.',
    powerLevel: 20,
    notableUsers: ['X Drake']
  },
  {
    id: 'ryu-ryu-spinosaurus',
    name: 'Ryu Ryu no Mi, Model: Spinosaurus',
    type: 'Ancient Zoan',
    rarity: RarityTier.EPIC,
    ability: 'Spinosaurus Transformation',
    description: 'Allows the user to transform into a spinosaurus or spinosaurus-human hybrid.',
    powerLevel: 22,
    notableUsers: ['Page One']
  },
  {
    id: 'zou-zou-mammoth',
    name: 'Zou Zou no Mi, Model: Mammoth',
    type: 'Ancient Zoan',
    rarity: RarityTier.EPIC,
    ability: 'Mammoth Transformation',
    description: 'Allows the user to transform into a mammoth or mammoth-human hybrid.',
    powerLevel: 24,
    notableUsers: ['Jack']
  },
  {
    id: 'ryu-ryu-pteranodon',
    name: 'Ryu Ryu no Mi, Model: Pteranodon',
    type: 'Ancient Zoan',
    rarity: RarityTier.EPIC,
    ability: 'Pteranodon Transformation',
    description: 'Allows the user to transform into a pteranodon or pteranodon-human hybrid.',
    powerLevel: 26,
    notableUsers: ['King']
  },
  {
    id: 'ryu-ryu-brachiosaurus',
    name: 'Ryu Ryu no Mi, Model: Brachiosaurus',
    type: 'Ancient Zoan',
    rarity: RarityTier.EPIC,
    ability: 'Brachiosaurus Transformation',
    description: 'Allows the user to transform into a brachiosaurus or brachiosaurus-human hybrid.',
    powerLevel: 25,
    notableUsers: ['Queen']
  }
];

// Mythical Zoan Devil Fruits
export const mythicalZoanDFs: DevilFruit[] = [
  {
    id: 'tori-tori-phoenix',
    name: 'Tori Tori no Mi, Model: Phoenix',
    type: 'Mythical Zoan',
    rarity: RarityTier.LEGENDARY,
    ability: 'Phoenix Transformation',
    description: 'Allows the user to transform into a phoenix with regenerative blue flames.',
    powerLevel: 28,
    notableUsers: ['Marco']
  },
  {
    id: 'hito-hito-daibutsu',
    name: 'Hito Hito no Mi, Model: Daibutsu',
    type: 'Mythical Zoan',
    rarity: RarityTier.LEGENDARY,
    ability: 'Buddha Transformation',
    description: 'Allows the user to transform into a giant golden Buddha with shockwave attacks.',
    powerLevel: 30,
    notableUsers: ['Sengoku']
  },
  {
    id: 'uo-uo-azure-dragon',
    name: 'Uo Uo no Mi, Model: Seiryu',
    type: 'Mythical Zoan',
    rarity: RarityTier.MYTHIC,
    ability: 'Azure Dragon Transformation',
    description: 'Allows the user to transform into an eastern dragon with elemental powers.',
    powerLevel: 35,
    notableUsers: ['Kaido']
  },
  {
    id: 'inu-inu-kyubi',
    name: 'Inu Inu no Mi, Model: Kyubi no Kitsune',
    type: 'Mythical Zoan',
    rarity: RarityTier.LEGENDARY,
    ability: 'Nine-Tailed Fox Transformation',
    description: 'Allows the user to transform into a nine-tailed fox with illusion powers.',
    powerLevel: 27,
    notableUsers: ['Catarina Devon']
  },
  {
    id: 'hito-hito-nika',
    name: 'Hito Hito no Mi, Model: Nika',
    type: 'Mythical Zoan',
    rarity: RarityTier.MYTHIC,
    ability: 'Sun God Nika Transformation',
    description: 'The true form of the Gomu Gomu no Mi, grants the power of the Sun God Nika.',
    powerLevel: 40,
    awakening: 'Gear 5 - Complete freedom of body and imagination',
    notableUsers: ['Monkey D. Luffy']
  }
];

// Logia Devil Fruits
export const logiaDFs: DevilFruit[] = [
  {
    id: 'moku-moku',
    name: 'Moku Moku no Mi',
    type: 'Logia',
    rarity: RarityTier.VERY_RARE,
    ability: 'Smoke Control',
    description: 'Allows the user to create, control, and transform into smoke.',
    powerLevel: 18,
    notableUsers: ['Smoker']
  },
  {
    id: 'mera-mera',
    name: 'Mera Mera no Mi',
    type: 'Logia',
    rarity: RarityTier.EPIC,
    ability: 'Fire Control',
    description: 'Allows the user to create, control, and transform into fire.',
    powerLevel: 22,
    notableUsers: ['Portgas D. Ace', 'Sabo']
  },
  {
    id: 'suna-suna',
    name: 'Suna Suna no Mi',
    type: 'Logia',
    rarity: RarityTier.EPIC,
    ability: 'Sand Control',
    description: 'Allows the user to create, control, and transform into sand.',
    powerLevel: 21,
    awakening: 'Desert transformation and moisture absorption',
    notableUsers: ['Crocodile']
  },
  {
    id: 'goro-goro',
    name: 'Goro Goro no Mi',
    type: 'Logia',
    rarity: RarityTier.LEGENDARY,
    ability: 'Lightning Control',
    description: 'Allows the user to create, control, and transform into lightning.',
    powerLevel: 28,
    notableUsers: ['Enel']
  },
  {
    id: 'hie-hie',
    name: 'Hie Hie no Mi',
    type: 'Logia',
    rarity: RarityTier.LEGENDARY,
    ability: 'Ice Control',
    description: 'Allows the user to create, control, and transform into ice.',
    powerLevel: 26,
    awakening: 'Permanent environmental ice transformation',
    notableUsers: ['Kuzan (Aokiji)']
  },
  {
    id: 'magu-magu',
    name: 'Magu Magu no Mi',
    type: 'Logia',
    rarity: RarityTier.LEGENDARY,
    ability: 'Magma Control',
    description: 'Allows the user to create, control, and transform into magma.',
    powerLevel: 30,
    awakening: 'Permanent environmental magma transformation',
    notableUsers: ['Sakazuki (Akainu)']
  },
  {
    id: 'pika-pika',
    name: 'Pika Pika no Mi',
    type: 'Logia',
    rarity: RarityTier.LEGENDARY,
    ability: 'Light Control',
    description: 'Allows the user to create, control, and transform into light.',
    powerLevel: 29,
    notableUsers: ['Borsalino (Kizaru)']
  },
  {
    id: 'yami-yami',
    name: 'Yami Yami no Mi',
    type: 'Logia',
    rarity: RarityTier.MYTHIC,
    ability: 'Darkness Control',
    description: 'Allows the user to create and control darkness, nullifying other Devil Fruit powers.',
    powerLevel: 32,
    notableUsers: ['Marshall D. Teach (Blackbeard)']
  }
];

// Combined Devil Fruit database
export const allDevilFruits: DevilFruit[] = [
  ...parameciaDFs,
  ...zoanDFs,
  ...ancientZoanDFs,
  ...mythicalZoanDFs,
  ...logiaDFs
];

// Helper functions
export const getDevilFruitsByType = (type: DevilFruit['type']): DevilFruit[] => {
  return allDevilFruits.filter(df => df.type === type);
};

export const getDevilFruitsByRarity = (rarity: RarityTier): DevilFruit[] => {
  return allDevilFruits.filter(df => df.rarity === rarity);
};

export const getDevilFruitById = (id: string): DevilFruit | undefined => {
  return allDevilFruits.find(df => df.id === id);
};

export const getRandomDevilFruit = (type?: DevilFruit['type']): DevilFruit => {
  const fruits = type ? getDevilFruitsByType(type) : allDevilFruits;
  return fruits[Math.floor(Math.random() * fruits.length)];
};