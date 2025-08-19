// Devil Fruit wheel configuration with conditional system: Has Fruit → Type → Specific Fruit
import { WheelConfig, WheelCategory, RarityTier, WheelItem, DevilFruitType } from '../../types';

// Main Devil Fruit wheel - determines if character has a fruit
export const devilFruitWheelConfig: WheelConfig = {
  id: 'devil_fruit',
  name: 'Devil Fruit',
  category: WheelCategory.DEVIL_FRUIT,
  isRequired: true,
  hasSubwheel: true,
  items: [
    {
      id: 'no_fruit',
      name: 'No Devil Fruit',
      rarity: RarityTier.COMMON,
      probability: 70,
      icon: '❌',
      color: '#808080',
      powerLevel: 0
    },
    {
      id: 'has_fruit',
      name: 'Has Devil Fruit',
      rarity: RarityTier.RARE,
      probability: 30,
      icon: '🍎',
      color: '#FF6347',
      powerLevel: 5
    }
  ]
};

// Devil Fruit Type wheel - determines the type of Devil Fruit
export const devilFruitTypeWheelConfig: WheelConfig = {
  id: 'devil_fruit_type',
  name: 'Devil Fruit Type',
  category: WheelCategory.DEVIL_FRUIT_TYPE,
  isRequired: false,
  hasSubwheel: true,
  items: [
    {
      id: 'paramecia',
      name: DevilFruitType.PARAMECIA,
      rarity: RarityTier.COMMON,
      probability: 50,
      icon: '🔮',
      color: '#9370DB',
      powerLevel: 3
    },
    {
      id: 'zoan',
      name: DevilFruitType.ZOAN,
      rarity: RarityTier.UNCOMMON,
      probability: 30,
      icon: '🐺',
      color: '#8B4513',
      powerLevel: 4
    },
    {
      id: 'ancient_zoan',
      name: DevilFruitType.ANCIENT_ZOAN,
      rarity: RarityTier.RARE,
      probability: 12,
      icon: '🦕',
      color: '#556B2F',
      powerLevel: 6
    },
    {
      id: 'mythical_zoan',
      name: DevilFruitType.MYTHICAL_ZOAN,
      rarity: RarityTier.LEGENDARY,
      probability: 5,
      icon: '🐉',
      color: '#FFD700',
      powerLevel: 9
    },
    {
      id: 'logia',
      name: DevilFruitType.LOGIA,
      rarity: RarityTier.EPIC,
      probability: 3,
      icon: '⚡',
      color: '#00CED1',
      powerLevel: 8
    }
  ]
};

// Paramecia Devil Fruits
export const parameciaFruitsWheelConfig: WheelConfig = {
  id: 'paramecia_fruits',
  name: 'Paramecia Devil Fruits',
  category: WheelCategory.DEVIL_FRUIT_SPECIFIC,
  isRequired: false,
  items: [
    { id: 'gomu_gomu', name: 'Gomu Gomu no Mi (Rubber)', rarity: RarityTier.COMMON, probability: 14, icon: '🎈', color: '#FF69B4', powerLevel: 4 },
    { id: 'bara_bara', name: 'Bara Bara no Mi (Chop)', rarity: RarityTier.COMMON, probability: 12, icon: '✂️', color: '#DC143C', powerLevel: 3 },
    { id: 'sube_sube', name: 'Sube Sube no Mi (Slip)', rarity: RarityTier.UNCOMMON, probability: 10, icon: '🧴', color: '#FFB6C1', powerLevel: 2 },
    { id: 'bomu_bomu', name: 'Bomu Bomu no Mi (Bomb)', rarity: RarityTier.UNCOMMON, probability: 10, icon: '💣', color: '#FF4500', powerLevel: 5 },
    { id: 'kilo_kilo', name: 'Kilo Kilo no Mi (Weight)', rarity: RarityTier.UNCOMMON, probability: 8, icon: '⚖️', color: '#708090', powerLevel: 3 },
    { id: 'hana_hana', name: 'Hana Hana no Mi (Flower)', rarity: RarityTier.RARE, probability: 8, icon: '🌸', color: '#FF1493', powerLevel: 6 },
    { id: 'doru_doru', name: 'Doru Doru no Mi (Wax)', rarity: RarityTier.RARE, probability: 6, icon: '🕯️', color: '#F0E68C', powerLevel: 4 },
    { id: 'baku_baku', name: 'Baku Baku no Mi (Munch)', rarity: RarityTier.RARE, probability: 5, icon: '👄', color: '#8B0000', powerLevel: 4 },
    { id: 'mane_mane', name: 'Mane Mane no Mi (Clone)', rarity: RarityTier.VERY_RARE, probability: 5, icon: '🎭', color: '#9932CC', powerLevel: 5 },
    { id: 'supa_supa', name: 'Supa Supa no Mi (Blade)', rarity: RarityTier.VERY_RARE, probability: 4, icon: '⚔️', color: '#C0C0C0', powerLevel: 6 },
    { id: 'toge_toge', name: 'Toge Toge no Mi (Spike)', rarity: RarityTier.VERY_RARE, probability: 4, icon: '🌵', color: '#228B22', powerLevel: 5 },
    { id: 'ori_ori', name: 'Ori Ori no Mi (Cage)', rarity: RarityTier.EPIC, probability: 3, icon: '🔒', color: '#2F4F4F', powerLevel: 6 },
    { id: 'bane_bane', name: 'Bane Bane no Mi (Spring)', rarity: RarityTier.EPIC, probability: 3, icon: '🌀', color: '#32CD32', powerLevel: 5 },
    { id: 'noro_noro', name: 'Noro Noro no Mi (Slow)', rarity: RarityTier.EPIC, probability: 2, icon: '🐌', color: '#4169E1', powerLevel: 7 },
    { id: 'doa_doa', name: 'Doa Doa no Mi (Door)', rarity: RarityTier.LEGENDARY, probability: 2, icon: '🚪', color: '#8B4513', powerLevel: 8 },
    { id: 'awa_awa', name: 'Awa Awa no Mi (Bubble)', rarity: RarityTier.LEGENDARY, probability: 1.5, icon: '🫧', color: '#E0E0E0', powerLevel: 6 },
    { id: 'beri_beri', name: 'Beri Beri no Mi (Berry)', rarity: RarityTier.LEGENDARY, probability: 1.5, icon: '🫐', color: '#4B0082', powerLevel: 4 },
    { id: 'gura_gura', name: 'Gura Gura no Mi (Quake)', rarity: RarityTier.MYTHIC, probability: 1, icon: '💥', color: '#FF0000', powerLevel: 10 }
  ]
};

// Zoan Devil Fruits
export const zoanFruitsWheelConfig: WheelConfig = {
  id: 'zoan_fruits',
  name: 'Zoan Devil Fruits',
  category: WheelCategory.DEVIL_FRUIT_SPECIFIC,
  isRequired: false,
  items: [
    { id: 'ushi_ushi_bison', name: 'Ushi Ushi no Mi Model: Bison', rarity: RarityTier.COMMON, probability: 20, icon: '🦬', color: '#8B4513', powerLevel: 4 },
    { id: 'hito_hito', name: 'Hito Hito no Mi (Human)', rarity: RarityTier.COMMON, probability: 15, icon: '👤', color: '#DEB887', powerLevel: 3 },
    { id: 'tori_tori_falcon', name: 'Tori Tori no Mi Model: Falcon', rarity: RarityTier.UNCOMMON, probability: 12, icon: '🦅', color: '#8B4513', powerLevel: 5 },
    { id: 'inu_inu_dachshund', name: 'Inu Inu no Mi Model: Dachshund', rarity: RarityTier.UNCOMMON, probability: 10, icon: '🐕', color: '#D2691E', powerLevel: 3 },
    { id: 'mogu_mogu', name: 'Mogu Mogu no Mi (Mole)', rarity: RarityTier.UNCOMMON, probability: 8, icon: '🦔', color: '#696969', powerLevel: 3 },
    { id: 'inu_inu_wolf', name: 'Inu Inu no Mi Model: Wolf', rarity: RarityTier.RARE, probability: 8, icon: '🐺', color: '#2F4F4F', powerLevel: 5 },
    { id: 'neko_neko_leopard', name: 'Neko Neko no Mi Model: Leopard', rarity: RarityTier.RARE, probability: 6, icon: '🐆', color: '#DAA520', powerLevel: 6 },
    { id: 'zou_zou', name: 'Zou Zou no Mi (Elephant)', rarity: RarityTier.VERY_RARE, probability: 5, icon: '🐘', color: '#708090', powerLevel: 7 },
    { id: 'inu_inu_jackal', name: 'Inu Inu no Mi Model: Jackal', rarity: RarityTier.VERY_RARE, probability: 4, icon: '🐕', color: '#CD853F', powerLevel: 5 },
    { id: 'uma_uma', name: 'Uma Uma no Mi (Horse)', rarity: RarityTier.VERY_RARE, probability: 4, icon: '🐎', color: '#8B4513', powerLevel: 5 },
    { id: 'neko_neko_saber_tooth', name: 'Neko Neko no Mi Model: Saber-Tooth', rarity: RarityTier.EPIC, probability: 3, icon: '🐅', color: '#FF8C00', powerLevel: 7 },
    { id: 'hebi_hebi_anaconda', name: 'Hebi Hebi no Mi Model: Anaconda', rarity: RarityTier.EPIC, probability: 2, icon: '🐍', color: '#228B22', powerLevel: 6 },
    { id: 'tori_tori_phoenix', name: 'Tori Tori no Mi Model: Phoenix', rarity: RarityTier.LEGENDARY, probability: 2, icon: '🔥', color: '#FF4500', powerLevel: 9 },
    { id: 'ryu_ryu_spinosaurus', name: 'Ryu Ryu no Mi Model: Spinosaurus', rarity: RarityTier.MYTHIC, probability: 1, icon: '🦕', color: '#556B2F', powerLevel: 10 }
  ]
};

// Ancient Zoan Devil Fruits
export const ancientZoanFruitsWheelConfig: WheelConfig = {
  id: 'ancient_zoan_fruits',
  name: 'Ancient Zoan Devil Fruits',
  category: WheelCategory.DEVIL_FRUIT_SPECIFIC,
  isRequired: false,
  items: [
    { id: 'ryu_ryu_allosaurus', name: 'Ryu Ryu no Mi Model: Allosaurus', rarity: RarityTier.COMMON, probability: 25, icon: '🦕', color: '#556B2F', powerLevel: 7 },
    { id: 'ryu_ryu_spinosaurus_ancient', name: 'Ryu Ryu no Mi Model: Spinosaurus', rarity: RarityTier.UNCOMMON, probability: 20, icon: '🦕', color: '#2F4F4F', powerLevel: 8 },
    { id: 'ryu_ryu_pteranodon', name: 'Ryu Ryu no Mi Model: Pteranodon', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🦅', color: '#8B4513', powerLevel: 7 },
    { id: 'ryu_ryu_brachiosaurus', name: 'Ryu Ryu no Mi Model: Brachiosaurus', rarity: RarityTier.RARE, probability: 12, icon: '🦕', color: '#228B22', powerLevel: 8 },
    { id: 'ryu_ryu_triceratops', name: 'Ryu Ryu no Mi Model: Triceratops', rarity: RarityTier.RARE, probability: 10, icon: '🦏', color: '#8B4513', powerLevel: 8 },
    { id: 'ryu_ryu_pachycephalosaurus', name: 'Ryu Ryu no Mi Model: Pachycephalosaurus', rarity: RarityTier.VERY_RARE, probability: 8, icon: '🦕', color: '#4682B4', powerLevel: 7 },
    { id: 'zou_zou_mammoth', name: 'Zou Zou no Mi Model: Mammoth', rarity: RarityTier.VERY_RARE, probability: 6, icon: '🦣', color: '#8B4513', powerLevel: 9 },
    { id: 'neko_neko_saber_tooth_ancient', name: 'Neko Neko no Mi Model: Saber-Tooth Tiger', rarity: RarityTier.EPIC, probability: 4, icon: '🐅', color: '#FF8C00', powerLevel: 8 }
  ]
};

// Mythical Zoan Devil Fruits
export const mythicalZoanFruitsWheelConfig: WheelConfig = {
  id: 'mythical_zoan_fruits',
  name: 'Mythical Zoan Devil Fruits',
  category: WheelCategory.DEVIL_FRUIT_SPECIFIC,
  isRequired: false,
  items: [
    { id: 'tori_tori_phoenix_mythical', name: 'Tori Tori no Mi Model: Phoenix', rarity: RarityTier.COMMON, probability: 30, icon: '🔥', color: '#FF4500', powerLevel: 10 },
    { id: 'hito_hito_daibutsu', name: 'Hito Hito no Mi Model: Daibutsu', rarity: RarityTier.UNCOMMON, probability: 25, icon: '🧘', color: '#FFD700', powerLevel: 9 },
    { id: 'hebi_hebi_yamata_no_orochi', name: 'Hebi Hebi no Mi Model: Yamata-no-Orochi', rarity: RarityTier.RARE, probability: 20, icon: '🐍', color: '#8B0000', powerLevel: 9 },
    { id: 'inu_inu_okuchi_no_makami', name: 'Inu Inu no Mi Model: Okuchi no Makami', rarity: RarityTier.VERY_RARE, probability: 15, icon: '🐺', color: '#4B0082', powerLevel: 10 },
    { id: 'uo_uo_seiryu', name: 'Uo Uo no Mi Model: Seiryu', rarity: RarityTier.LEGENDARY, probability: 8, icon: '🐉', color: '#00CED1', powerLevel: 12 },
    { id: 'hito_hito_nika', name: 'Hito Hito no Mi Model: Nika', rarity: RarityTier.MYTHIC, probability: 2, icon: '☀️', color: '#FFD700', powerLevel: 15 }
  ]
};

// Logia Devil Fruits
export const logiaFruitsWheelConfig: WheelConfig = {
  id: 'logia_fruits',
  name: 'Logia Devil Fruits',
  category: WheelCategory.DEVIL_FRUIT_SPECIFIC,
  isRequired: false,
  items: [
    { id: 'moku_moku', name: 'Moku Moku no Mi (Smoke)', rarity: RarityTier.COMMON, probability: 18, icon: '💨', color: '#708090', powerLevel: 7 },
    { id: 'mera_mera', name: 'Mera Mera no Mi (Fire)', rarity: RarityTier.UNCOMMON, probability: 15, icon: '🔥', color: '#FF4500', powerLevel: 8 },
    { id: 'suna_suna', name: 'Suna Suna no Mi (Sand)', rarity: RarityTier.UNCOMMON, probability: 12, icon: '🏜️', color: '#F4A460', powerLevel: 8 },
    { id: 'goro_goro', name: 'Goro Goro no Mi (Lightning)', rarity: RarityTier.RARE, probability: 10, icon: '⚡', color: '#FFD700', powerLevel: 10 },
    { id: 'hie_hie', name: 'Hie Hie no Mi (Ice)', rarity: RarityTier.RARE, probability: 10, icon: '❄️', color: '#87CEEB', powerLevel: 9 },
    { id: 'yami_yami', name: 'Yami Yami no Mi (Darkness)', rarity: RarityTier.VERY_RARE, probability: 8, icon: '🌑', color: '#000000', powerLevel: 11 },
    { id: 'pika_pika', name: 'Pika Pika no Mi (Light)', rarity: RarityTier.VERY_RARE, probability: 7, icon: '💡', color: '#FFFF00', powerLevel: 10 },
    { id: 'magu_magu', name: 'Magu Magu no Mi (Magma)', rarity: RarityTier.EPIC, probability: 6, icon: '🌋', color: '#DC143C', powerLevel: 11 },
    { id: 'numa_numa', name: 'Numa Numa no Mi (Swamp)', rarity: RarityTier.EPIC, probability: 5, icon: '🐊', color: '#556B2F', powerLevel: 8 },
    { id: 'gasu_gasu', name: 'Gasu Gasu no Mi (Gas)', rarity: RarityTier.LEGENDARY, probability: 4, icon: '☁️', color: '#9370DB', powerLevel: 9 },
    { id: 'yuki_yuki', name: 'Yuki Yuki no Mi (Snow)', rarity: RarityTier.LEGENDARY, probability: 3, icon: '🌨️', color: '#F0F8FF', powerLevel: 8 },
    { id: 'mori_mori', name: 'Mori Mori no Mi (Forest)', rarity: RarityTier.MYTHIC, probability: 2, icon: '🌲', color: '#228B22', powerLevel: 12 }
  ]
};

// Add conditional wheels after all fruit wheels are defined
devilFruitWheelConfig.conditionalWheels = [
  {
    triggerValue: 'has_fruit',
    wheelConfig: devilFruitTypeWheelConfig
  }
];

devilFruitTypeWheelConfig.conditionalWheels = [
  {
    triggerValue: 'paramecia',
    wheelConfig: parameciaFruitsWheelConfig
  },
  {
    triggerValue: 'zoan',
    wheelConfig: zoanFruitsWheelConfig
  },
  {
    triggerValue: 'ancient_zoan',
    wheelConfig: ancientZoanFruitsWheelConfig
  },
  {
    triggerValue: 'mythical_zoan',
    wheelConfig: mythicalZoanFruitsWheelConfig
  },
  {
    triggerValue: 'logia',
    wheelConfig: logiaFruitsWheelConfig
  }
];