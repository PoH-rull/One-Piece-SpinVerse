// Pirate name generation or allow custom naming
import { OnePieceCharacter } from '../types/character';

// One Piece style name components
const firstNames = [
  'Monkey', 'Roronoa', 'Portgas', 'Trafalgar', 'Eustass', 'Basil', 'Jewelry', 'Scratchmen', 
  'Red-Haired', 'Whitebeard', 'Blackbeard', 'Kaido', 'Charlotte', 'Donquixote', 'Bartholomew',
  'Dracule', 'Gecko', 'Crocodile', 'Boa', 'Jinbe', 'Buggy', 'Alvida', 'Arlong', 'Kuro',
  'Don', 'Capone', 'Killer', 'X', 'Urouge', 'Apoo', 'Hawkins', 'Bonney', 'Drake'
];

const lastNames = [
  'D. Luffy', 'Zoro', 'D. Ace', 'Law', 'Kid', 'Hawkins', 'Bonney', 'Apoo',
  'Shanks', 'Newgate', 'Teach', 'Beast', 'Linlin', 'Doflamingo', 'Kuma',
  'Mihawk', 'Moria', 'Sir', 'Hancock', 'Knight', 'Clown', 'Iron Mace', 'Saw',
  'Krieg', 'Bege', 'Machine', 'Drake', 'Mad Monk', 'Roar', 'Magician', 'Big Eater'
];

const epithets = [
  'Straw Hat', 'Pirate Hunter', 'Fire Fist', 'Surgeon of Death', 'Captain', 'Magician',
  'Big Eater', 'Roar of the Sea', 'Red Hair', 'Whitebeard', 'Blackbeard', 'King of Beasts',
  'Big Mom', 'Heavenly Demon', 'Tyrant', 'Hawk Eyes', 'Gecko', 'Desert King', 'Pirate Empress',
  'Knight of the Sea', 'Genius Jester', 'Iron Mace', 'Saw-Tooth', 'Fleet Admiral', 'Gang',
  'Massacre Soldier', 'Red Flag', 'Mad Monk', 'Sea Roar', 'Magician', 'Glutton'
];

const titles = [
  'Captain', 'Admiral', 'Commodore', 'Vice Admiral', 'Rear Admiral', 'Commander',
  'Lieutenant', 'Ensign', 'Warlord', 'Yonko', 'Supernova', 'Worst Generation',
  'Revolutionary', 'Cipher Pol', 'World Noble', 'Celestial Dragon'
];

export interface GeneratedName {
  fullName: string;
  firstName: string;
  lastName: string;
  epithet?: string;
  title?: string;
}

export function generatePirateName(character?: OnePieceCharacter): GeneratedName {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  // Generate epithet based on character traits
  let epithet: string | undefined;
  if (character) {
    epithet = generateEpithetFromCharacter(character);
  } else {
    epithet = Math.random() > 0.3 ? epithets[Math.floor(Math.random() * epithets.length)] : undefined;
  }
  
  // Generate title based on allegiance and crew role
  let title: string | undefined;
  if (character) {
    title = generateTitleFromCharacter(character);
  }
  
  const fullName = epithet 
    ? `"${epithet}" ${firstName} ${lastName}`
    : `${firstName} ${lastName}`;
  
  return {
    fullName: title ? `${title} ${fullName}` : fullName,
    firstName,
    lastName,
    epithet,
    title
  };
}

function generateEpithetFromCharacter(character: OnePieceCharacter): string | undefined {
  const traits: string[] = [];
  
  // Based on Devil Fruit
  if (character.devilFruit?.hasFruit) {
    switch (character.devilFruit.type) {
      case 'Logia':
        traits.push('Elemental', 'Storm', 'Lightning', 'Flame', 'Ice');
        break;
      case 'Zoan':
      case 'Ancient Zoan':
      case 'Mythical Zoan':
        traits.push('Beast', 'Wild', 'Feral', 'Primal');
        break;
      case 'Paramecia':
        traits.push('Rubber', 'Steel', 'Diamond', 'Quake');
        break;
    }
  }
  
  // Based on fighting style
  switch (character.fightingStyle.id) {
    case 'swordsmanship':
      traits.push('Blade', 'Sword', 'Steel', 'Cut');
      break;
    case 'gunner':
      traits.push('Shot', 'Bullet', 'Sniper');
      break;
    case 'fishman_karate':
      traits.push('Tide', 'Wave', 'Ocean');
      break;
    case 'black_leg_style':
      traits.push('Black Leg', 'Kick');
      break;
  }
  
  // Based on Haki
  if (character.haki.conquerors) {
    traits.push('Conqueror', 'King', 'Supreme', 'Overlord');
  }
  
  // Based on stats
  if (character.stats.strength.tier >= 6) {
    traits.push('Titan', 'Crusher', 'Destroyer');
  }
  if (character.stats.speed.tier >= 6) {
    traits.push('Lightning', 'Flash', 'Blur');
  }
  
  // Based on personality
  switch (character.personality.id) {
    case 'ruthless':
      traits.push('Demon', 'Devil', 'Reaper');
      break;
    case 'charismatic':
      traits.push('Charmer', 'Leader');
      break;
    case 'genius':
      traits.push('Mastermind', 'Genius');
      break;
  }
  
  return traits.length > 0 ? traits[Math.floor(Math.random() * traits.length)] : undefined;
}

function generateTitleFromCharacter(character: OnePieceCharacter): string | undefined {
  // Based on crew role
  switch (character.crewRole.id) {
    case 'captain':
      return 'Captain';
    case 'vice_captain':
      return 'Vice Captain';
    case 'first_mate':
      return 'First Mate';
    case 'yonko':
      return 'Yonko';
    default:
      break;
  }
  
  // Based on allegiance
  switch (character.allegiance.id) {
    case 'marine':
      return 'Admiral'; // Simplified for generation
    case 'warlord':
      return 'Warlord';
    case 'celestial_dragon':
      return 'Saint';
    default:
      return undefined;
  }
}

export function validateCustomName(name: string): { isValid: boolean; error?: string } {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: 'Name cannot be empty' };
  }
  
  if (name.length > 50) {
    return { isValid: false, error: 'Name must be 50 characters or less' };
  }
  
  // Check for inappropriate characters
  const invalidChars = /[<>{}[\]\\\/]/;
  if (invalidChars.test(name)) {
    return { isValid: false, error: 'Name contains invalid characters' };
  }
  
  return { isValid: true };
}