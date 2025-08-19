// One Piece power calculation system for battles
import { OnePieceCharacter, DevilFruitResult, WeaponResult, HakiAbilities, OnePieceStats, RaceResult } from '../types/character';

export interface PowerCalculation {
  totalPower: number;
  statsPower: number;
  abilitiesPower: number;
  rarityBonus: number;
  breakdown: {
    baseStats: number;
    devilFruit: number;
    haki: number;
    race: number;
    weapon: number;
    fightingStyle: number;
    willOfD: number;
  };
}

export function calculateOverallPower(character: OnePieceCharacter): PowerCalculation {
  // Base stats power with One Piece scaling (exponential growth for higher tiers)
  const baseStats = calculateStatsPower(character.stats);
  
  // Devil Fruit power multipliers following One Piece hierarchy
  const devilFruitPower = calculateDevilFruitPower(character.devilFruit, baseStats);
  
  // Enhanced Haki power bonuses with Conqueror's Haki dominance
  const hakiPower = calculateHakiPower(character.haki, baseStats);
  
  // Race power bonuses with One Piece scaling
  const racePower = calculateRacePower(character.race);
  
  // Weapon power with One Piece grade scaling
  const weaponPower = calculateWeaponPower(character.weapon);
  
  // Fighting style power
  const fightingStylePower = character.fightingStyle.powerLevel || 1;
  
  // Will of D. power bonus (significant in One Piece)
  const willOfDPower = calculateWillOfDPower(character.willOfD, baseStats);
  
  // Bounty-based power correlation
  const bountyPowerBonus = calculateBountyPowerBonus(character.bounty);
  
  // Calculate abilities power (everything except base stats)
  const abilitiesPower = devilFruitPower + hakiPower + racePower + weaponPower + fightingStylePower + willOfDPower + bountyPowerBonus;
  
  // Rarity bonus based on overall character rarity
  const rarityBonus = calculateRarityBonus(character);
  
  // Total power calculation with One Piece scaling
  const totalPower = Math.floor(baseStats + abilitiesPower + rarityBonus);
  
  return {
    totalPower,
    statsPower: baseStats,
    abilitiesPower,
    rarityBonus,
    breakdown: {
      baseStats,
      devilFruit: devilFruitPower,
      haki: hakiPower,
      race: racePower,
      weapon: weaponPower,
      fightingStyle: fightingStylePower,
      willOfD: willOfDPower
    }
  };
}

// Enhanced stats power calculation with One Piece exponential scaling
function calculateStatsPower(stats: OnePieceStats): number {
  const statValues = [
    stats.strength.powerValue,
    stats.speed.powerValue,
    stats.endurance.powerValue,
    stats.intelligence.powerValue,
    stats.battleIQ.powerValue,
    stats.luck.powerValue
  ];
  
  // One Piece uses exponential power scaling for higher tiers
  const totalStatPower = statValues.reduce((sum, value) => {
    // Exponential scaling: tier 7 is vastly more powerful than tier 6
    return sum + Math.pow(value, 1.5);
  }, 0);
  
  return Math.floor(totalStatPower);
}

// Devil Fruit power calculation following One Piece hierarchy
function calculateDevilFruitPower(devilFruit: DevilFruitResult | undefined, baseStats: number): number {
  if (!devilFruit?.hasFruit) return 0;
  
  // Base Devil Fruit power scales with user's base stats
  const baseDFPower = Math.max(15, baseStats * 0.3);
  
  // One Piece Devil Fruit hierarchy: Logia > Mythical Zoan > Ancient Zoan > Paramecia > Zoan
  const typeMultipliers = {
    'Paramecia': 2.5,    // Versatile but not inherently overpowered
    'Zoan': 2.0,        // Physical enhancement, lowest multiplier
    'Ancient Zoan': 4.0, // Rare and powerful
    'Mythical Zoan': 6.0, // Extremely rare with unique abilities
    'Logia': 5.5        // Intangibility makes them extremely powerful
  };
  
  const multiplier = typeMultipliers[devilFruit.type as keyof typeof typeMultipliers] || 1;
  
  // Awakened Devil Fruits get significant boost
  const awakeningBonus = devilFruit.awakened ? 2.0 : 1.0;
  
  return Math.floor(baseDFPower * multiplier * awakeningBonus);
}

// Enhanced Haki power calculation with Conqueror's dominance
function calculateHakiPower(haki: HakiAbilities, baseStats: number): number {
  let hakiPower = 0;
  
  // Observation Haki - enhances awareness and reaction
  hakiPower += haki.observation.level * Math.max(3, baseStats * 0.05);
  
  // Armament Haki - enhances attack and defense
  hakiPower += haki.armament.level * Math.max(5, baseStats * 0.08);
  
  // Conqueror's Haki - exponential power boost (only 1 in a million have it)
  if (haki.conquerors) {
    const conquerorsBase = Math.max(20, baseStats * 0.2);
    // Exponential scaling: level 5 Conqueror's is godlike
    hakiPower += conquerorsBase * Math.pow(3, haki.conquerors.level);
  }
  
  return Math.floor(hakiPower);
}

// Race power calculation with One Piece racial advantages
function calculateRacePower(race: RaceResult): number {
  let racePower = race.mainRace.powerLevel || 1;
  
  // Subrace bonuses
  if (race.subrace) {
    racePower += race.subrace.powerLevel || 0;
  }
  
  // Special racial multipliers based on One Piece lore
  const raceMultipliers: { [key: string]: number } = {
    'human': 1.0,
    'fishman': 1.5,      // 10x stronger than humans underwater
    'mink': 1.3,         // Natural fighters with Electro
    'giant': 2.0,        // Massive size and strength
    'dwarf': 1.2,        // Small but incredibly fast and strong
    'lunarian': 3.0,     // Ancient race with fire abilities
    'buccaneer': 2.5,    // Ancient giant-like race
    'three_eye': 1.8,    // Potential to read Poneglyphs
    'snakeneck': 1.1,
    'longarm': 1.1,
    'longleg': 1.1,
    'sky_islander': 1.1
  };
  
  const multiplier = raceMultipliers[race.mainRace.id] || 1.0;
  return Math.floor(racePower * multiplier);
}

// Weapon power calculation with One Piece grade scaling
function calculateWeaponPower(weapon: WeaponResult | undefined): number {
  if (!weapon?.hasWeapon || !weapon.type) return 0;
  
  let weaponPower = weapon.type.powerLevel || 0;
  
  // One Piece weapon grade multipliers (exponential for higher grades)
  const gradeMultipliers = {
    'Normal': 1.0,
    'Skillful': 1.8,
    'Great': 3.2,
    'Supreme': 6.0,      // Only 12 Supreme Grade swords exist
    'Black Blade': 10.0  // Legendary weapons like Yoru
  };
  
  const gradeMultiplier = gradeMultipliers[weapon.grade as keyof typeof gradeMultipliers] || 1;
  weaponPower *= gradeMultiplier;
  
  // Dual wielding bonus
  if (weapon.usage === 'Dual Wield') {
    weaponPower *= 1.5;
  } else if (weapon.usage === 'Master') {
    weaponPower *= 2.0; // Master swordsmen like Mihawk
  }
  
  return Math.floor(weaponPower);
}

// Will of D. power calculation (significant in One Piece)
function calculateWillOfDPower(willOfD: boolean | null, baseStats: number): number {
  if (willOfD === true) {
    // Will of D. carriers have incredible willpower and potential
    return Math.max(25, baseStats * 0.15);
  } else if (willOfD === null) {
    // Unknown status gets small bonus
    return Math.max(5, baseStats * 0.03);
  }
  return 0;
}

// Bounty-based power correlation following One Piece logic
function calculateBountyPowerBonus(bounty: number): number {
  if (bounty <= 0) return 0;
  
  // Bounty ranges and their power bonuses
  if (bounty >= 5000000000) {      // 5B+ Berry (Yonko level)
    return 100;
  } else if (bounty >= 1000000000) { // 1B+ Berry (Yonko Commander level)
    return 50;
  } else if (bounty >= 500000000) {  // 500M+ Berry (Supernova level)
    return 25;
  } else if (bounty >= 100000000) {  // 100M+ Berry (Strong pirate)
    return 10;
  } else if (bounty >= 50000000) {   // 50M+ Berry (Notable pirate)
    return 5;
  } else if (bounty >= 10000000) {   // 10M+ Berry (Rookie)
    return 2;
  }
  
  return 0;
}

function calculateRarityBonus(character: OnePieceCharacter): number {
  let rarityScore = 0;
  
  // Devil Fruit rarity bonuses
  if (character.devilFruit?.hasFruit) {
    switch (character.devilFruit.type) {
      case 'Logia':
        rarityScore += 20; // Extremely rare
        break;
      case 'Mythical Zoan':
        rarityScore += 25; // Rarer than Logia
        break;
      case 'Ancient Zoan':
        rarityScore += 15;
        break;
      case 'Paramecia':
        rarityScore += 8;
        break;
      case 'Zoan':
        rarityScore += 5;
        break;
    }
    
    // Awakened Devil Fruit bonus
    if (character.devilFruit.awakened) {
      rarityScore += 15;
    }
  }
  
  // Conqueror's Haki rarity bonus (1 in a million)
  if (character.haki.conquerors) {
    rarityScore += character.haki.conquerors.level * 15;
  }
  
  // Will of D. rarity bonus
  if (character.willOfD === true) {
    rarityScore += 30;
  }
  
  // Rare races with exponential bonuses
  const rareRacesBonuses: { [key: string]: number } = {
    'lunarian': 35,    // Nearly extinct
    'buccaneer': 30,   // Ancient race
    'three_eye': 25,   // Can read Poneglyphs
    'giant': 15,       // Rare but not extinct
    'dwarf': 12,
    'mink': 10
  };
  
  const raceBonus = rareRacesBonuses[character.race.mainRace.id] || 0;
  rarityScore += raceBonus;
  
  // Supreme/Black Blade weapon bonus
  if (character.weapon?.hasWeapon) {
    if (character.weapon.grade === 'Black Blade') {
      rarityScore += 25;
    } else if (character.weapon.grade === 'Supreme') {
      rarityScore += 15;
    }
  }
  
  return rarityScore;
}

export interface BattleAnalysis {
  stronger: OnePieceCharacter;
  weaker: OnePieceCharacter;
  powerDifference: number;
  winProbability: number;
  battleFactors: {
    powerGap: string;
    keyAdvantages: string[];
    battleOutcome: string;
  };
  powerBreakdown: {
    character1: PowerCalculation & { character: OnePieceCharacter };
    character2: PowerCalculation & { character: OnePieceCharacter };
  };
}

export function comparePowerLevels(character1: OnePieceCharacter, character2: OnePieceCharacter): BattleAnalysis {
  const power1 = calculateOverallPower(character1);
  const power2 = calculateOverallPower(character2);
  
  const stronger = power1.totalPower > power2.totalPower ? character1 : character2;
  const weaker = power1.totalPower > power2.totalPower ? character2 : character1;
  const strongerPower = power1.totalPower > power2.totalPower ? power1 : power2;
  const weakerPower = power1.totalPower > power2.totalPower ? power2 : power1;
  
  const powerDifference = Math.abs(power1.totalPower - power2.totalPower);
  
  // Enhanced win probability calculation with One Piece battle factors
  const winProbability = calculateBattleWinProbability(strongerPower, weakerPower, stronger, weaker);
  
  // Analyze battle factors
  const battleFactors = analyzeBattleFactors(stronger, weaker, strongerPower, weakerPower);
  
  return {
    stronger,
    weaker,
    powerDifference,
    winProbability,
    battleFactors,
    powerBreakdown: {
      character1: { ...power1, character: character1 },
      character2: { ...power2, character: character2 }
    }
  };
}

function calculateBattleWinProbability(
  strongerPower: PowerCalculation, 
  weakerPower: PowerCalculation,
  stronger: OnePieceCharacter,
  weaker: OnePieceCharacter
): number {
  const maxPower = strongerPower.totalPower;
  const minPower = weakerPower.totalPower;
  
  if (maxPower <= 0) return 0.5;
  
  // Base probability calculation
  const powerRatio = minPower / maxPower;
  let baseProbability = 0.5 + (0.45 * (1 - powerRatio));
  
  // One Piece battle factor adjustments
  let adjustments = 0;
  
  // Conqueror's Haki clash advantage
  const strongerConquerors = stronger.haki.conquerors?.level || 0;
  const weakerConquerors = weaker.haki.conquerors?.level || 0;
  if (strongerConquerors > weakerConquerors) {
    adjustments += 0.05 * (strongerConquerors - weakerConquerors);
  }
  
  // Devil Fruit type advantages
  if (stronger.devilFruit?.hasFruit && weaker.devilFruit?.hasFruit) {
    const strongerDF = stronger.devilFruit.type;
    const weakerDF = weaker.devilFruit.type;
    
    // Logia advantage over non-Logia (unless Haki)
    if (strongerDF === 'Logia' && weakerDF !== 'Logia') {
      const weakerHaki = Math.max(weaker.haki.armament.level, weaker.haki.observation.level);
      if (weakerHaki < 3) { // Need advanced Haki to counter Logia
        adjustments += 0.1;
      }
    }
  }
  
  // Will of D. factor (plot armor in battles)
  if (stronger.willOfD === true && weaker.willOfD !== true) {
    adjustments += 0.03;
  }
  
  // Extreme power gaps (like Yonko vs rookie)
  const powerGapRatio = maxPower / Math.max(minPower, 1);
  if (powerGapRatio > 10) {
    adjustments += 0.1; // Overwhelming power difference
  }
  
  const finalProbability = baseProbability + adjustments;
  
  // Ensure probability bounds (55% to 98% for extreme cases)
  return Math.min(0.98, Math.max(0.55, finalProbability));
}

function analyzeBattleFactors(
  stronger: OnePieceCharacter, 
  weaker: OnePieceCharacter,
  strongerPower: PowerCalculation,
  weakerPower: PowerCalculation
): {
  powerGap: string;
  keyAdvantages: string[];
  battleOutcome: string;
} {
  const powerRatio = strongerPower.totalPower / Math.max(weakerPower.totalPower, 1);
  
  // Determine power gap category
  let powerGap: string;
  if (powerRatio > 20) {
    powerGap = "Overwhelming Dominance";
  } else if (powerRatio > 10) {
    powerGap = "Massive Advantage";
  } else if (powerRatio > 5) {
    powerGap = "Significant Advantage";
  } else if (powerRatio > 2) {
    powerGap = "Clear Advantage";
  } else if (powerRatio > 1.5) {
    powerGap = "Slight Advantage";
  } else {
    powerGap = "Even Match";
  }
  
  // Identify key advantages
  const keyAdvantages: string[] = [];
  
  // Devil Fruit advantages
  if (stronger.devilFruit?.hasFruit && !weaker.devilFruit?.hasFruit) {
    keyAdvantages.push(`Devil Fruit Power (${stronger.devilFruit.type})`);
  } else if (stronger.devilFruit?.type === 'Logia' && weaker.devilFruit?.type !== 'Logia') {
    keyAdvantages.push("Logia Intangibility");
  }
  
  // Haki advantages
  const strongerConquerors = stronger.haki.conquerors?.level || 0;
  const weakerConquerors = weaker.haki.conquerors?.level || 0;
  if (strongerConquerors > 0 && weakerConquerors === 0) {
    keyAdvantages.push("Conqueror's Haki");
  }
  
  // Racial advantages
  if (stronger.race.mainRace.id === 'lunarian' || stronger.race.mainRace.id === 'buccaneer') {
    keyAdvantages.push(`Ancient Race (${stronger.race.mainRace.name})`);
  }
  
  // Will of D. advantage
  if (stronger.willOfD === true && weaker.willOfD !== true) {
    keyAdvantages.push("Will of D.");
  }
  
  // Weapon advantages
  if (stronger.weapon?.grade === 'Black Blade' || stronger.weapon?.grade === 'Supreme') {
    keyAdvantages.push(`${stronger.weapon.grade} Grade Weapon`);
  }
  
  // Determine battle outcome description
  let battleOutcome: string;
  if (powerRatio > 20) {
    battleOutcome = "Complete annihilation - no contest";
  } else if (powerRatio > 10) {
    battleOutcome = "Decisive victory with minimal effort";
  } else if (powerRatio > 5) {
    battleOutcome = "Clear victory after moderate battle";
  } else if (powerRatio > 2) {
    battleOutcome = "Victory after intense battle";
  } else if (powerRatio > 1.5) {
    battleOutcome = "Hard-fought victory";
  } else {
    battleOutcome = "Could go either way - epic battle";
  }
  
  return {
    powerGap,
    keyAdvantages,
    battleOutcome
  };
}

// Get power level category based on One Piece scaling
export function getPowerLevelCategory(totalPower: number): {
  category: string;
  description: string;
  examples: string[];
} {
  if (totalPower >= 1000) {
    return {
      category: "Godlike",
      description: "Transcendent beings capable of reshaping the world",
      examples: ["Im-sama", "Joyboy", "Ancient Weapons"]
    };
  } else if (totalPower >= 700) {
    return {
      category: "Yonko Level",
      description: "Emperors of the Sea - the strongest pirates",
      examples: ["Whitebeard", "Kaido", "Big Mom", "Shanks"]
    };
  } else if (totalPower >= 500) {
    return {
      category: "Admiral Level", 
      description: "Marine Admirals and Fleet Admiral tier",
      examples: ["Akainu", "Kizaru", "Aokiji", "Fujitora"]
    };
  } else if (totalPower >= 350) {
    return {
      category: "Yonko Commander",
      description: "First Commanders and top-tier fighters",
      examples: ["Marco", "King", "Katakuri", "Beckman"]
    };
  } else if (totalPower >= 250) {
    return {
      category: "Supernova Elite",
      description: "Top Supernovas and strong pirates",
      examples: ["Luffy (Post-Timeskip)", "Law", "Kid", "Zoro"]
    };
  } else if (totalPower >= 150) {
    return {
      category: "Vice Admiral",
      description: "Marine Vice Admirals and equivalent strength",
      examples: ["Garp (old)", "Smoker", "Vergo", "Doflamingo"]
    };
  } else if (totalPower >= 100) {
    return {
      category: "Veteran Pirate",
      description: "Experienced pirates with notable strength",
      examples: ["Crocodile", "Moria", "Jinbe", "Ace"]
    };
  } else if (totalPower >= 60) {
    return {
      category: "Rookie Pirate",
      description: "New World rookies and strong East Blue pirates",
      examples: ["Luffy (Pre-Timeskip)", "Arlong", "Don Krieg"]
    };
  } else if (totalPower >= 30) {
    return {
      category: "Capable Fighter",
      description: "Trained fighters and bounty hunters",
      examples: ["Zoro (East Blue)", "Sanji (East Blue)", "Captain Kuro"]
    };
  } else {
    return {
      category: "Civilian/Weak",
      description: "Ordinary people or very weak fighters",
      examples: ["Usopp (early)", "Nami (early)", "Regular Marines"]
    };
  }
}