# Design Document

## Overview

"One Piece: Spinverse Character Generator" is a web-based application that creates authentic One Piece universe characters through an interactive spinning wheel system. Players progress through 13+ wheel categories to generate pirates, marines, or revolutionaries with detailed attributes including race/subraces, Devil Fruit powers, Haki abilities, and stat progressions. The application features a 7-tier rarity system, luck modifiers, character sheet generation, and a battle system for character comparison, all themed around One Piece lore and power scaling.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    UI[User Interface Layer]
    WM[Wheel Manager]
    CG[Character Generator]
    BS[Battle System]
    LM[Luck Manager]
    DS[Data Storage]
    
    UI --> WM
    UI --> CG
    UI --> BS
    UI --> LM
    WM --> CG
    CG --> DS
    BS --> DS
    LM --> WM
```

### Technology Stack

- **Frontend Framework**: React with TypeScript for type safety and component-based architecture
- **Animation Library**: Framer Motion for smooth wheel spinning animations
- **Canvas Rendering**: HTML5 Canvas API for wheel visualization and custom graphics
- **State Management**: React Context API for global state management
- **Styling**: CSS Modules with SCSS for component-scoped styling
- **Data Persistence**: LocalStorage for character sheet storage and import/export functionality

## Components and Interfaces

### Core Components

#### WheelComponent
```typescript
interface WheelProps {
  items: WheelItem[]
  onSpinComplete: (result: WheelItem) => void
  luckModifier: number
  isSpinning: boolean
  wheelId: string
  category: WheelCategory
  hasSubwheel?: boolean
}

interface WheelItem {
  id: string
  name: string
  rarity: RarityTier
  probability: number
  icon: string
  color: string
  subrace?: string // For races with subraces
  tier?: number // For stat progression (1-7)
  powerLevel?: number // For battle calculations
}

enum WheelCategory {
  RACE = 'race',
  BIRTHPLACE = 'birthplace', 
  WILL_OF_D = 'will_of_d',
  STATS = 'stats',
  DEVIL_FRUIT = 'devil_fruit',
  WEAPON = 'weapon',
  FIGHTING_STYLE = 'fighting_style',
  HAKI = 'haki',
  BOUNTY = 'bounty',
  CREW_ROLE = 'crew_role',
  ALLEGIANCE = 'allegiance',
  GOAL = 'goal',
  PERSONALITY = 'personality'
}
```

#### CharacterGenerator
```typescript
interface OnePieceCharacter {
  id: string
  name: string
  race: RaceResult
  birthplace: WheelItem
  willOfD: boolean | null // true, false, or null for unknown
  stats: OnePieceStats
  devilFruit?: DevilFruitResult
  weapon?: WeaponResult
  fightingStyle: WheelItem
  haki: HakiAbilities
  bounty: number // In Berry
  crewRole: WheelItem
  allegiance: WheelItem
  goal: WheelItem
  personality: WheelItem
  overallPower: number
  createdAt: Date
}

interface RaceResult {
  mainRace: WheelItem
  subrace?: WheelItem // For Fishman, Mink, etc.
}

interface OnePieceStats {
  strength: StatResult
  speed: StatResult
  endurance: StatResult
  intelligence: StatResult
  battleIQ: StatResult
  luck: StatResult
}

interface StatResult {
  tier: number // 1-7
  label: string // Stat-specific label
  rarity: RarityTier
  powerValue: number // For battle calculations
}

interface DevilFruitResult {
  hasFruit: boolean
  type?: 'Paramecia' | 'Zoan' | 'Ancient Zoan' | 'Mythical Zoan' | 'Logia'
  name?: string
  ability?: string
  awakened?: boolean
}

interface WeaponResult {
  hasWeapon: boolean
  usage?: 'Single' | 'Dual Wield' | 'Master'
  type?: WheelItem
  grade?: 'Normal' | 'Skillful' | 'Great' | 'Supreme' | 'Black Blade'
}

interface HakiAbilities {
  observation: HakiLevel
  armament: HakiLevel
  conquerors: HakiLevel | null
}

interface HakiLevel {
  level: number // 0-5
  mastery: string // Basic, Advanced, etc.
}
```

#### BattleSystem
```typescript
interface BattleResult {
  winner: CharacterSheet
  loser: CharacterSheet
  powerDifference: number
  battleLog: string[]
  winProbability: number
}

interface PowerCalculation {
  totalPower: number
  statsPower: number
  abilitiesPower: number
  rarityBonus: number
}
```

### Rarity System

```typescript
enum RarityTier {
  COMMON = 'common',
  UNCOMMON = 'uncommon', 
  RARE = 'rare',
  VERY_RARE = 'very_rare',
  EPIC = 'epic',
  LEGENDARY = 'legendary',
  MYTHIC = 'mythic'
}

interface RarityConfig {
  tier: RarityTier
  probability: number
  color: string
  powerMultiplier: number
  visualEffect: string
}
```

## Data Models

### Wheel Configuration System

Each character attribute wheel is defined by a configuration object following One Piece lore:

```typescript
interface WheelConfig {
  id: string
  name: string
  category: WheelCategory
  items: WheelItem[]
  dependencies?: string[] // For conditional wheels
  isRequired: boolean
  hasSubwheel?: boolean
}

// Example: Speed Stat Wheel (7-Tier System)
const speedWheel: WheelConfig = {
  id: 'speed',
  name: 'Speed',
  category: WheelCategory.STATS,
  items: [
    { name: 'Snail', tier: 1, rarity: RarityTier.COMMON, probability: 35, powerValue: 1 },
    { name: 'Slow', tier: 2, rarity: RarityTier.UNCOMMON, probability: 25, powerValue: 2 },
    { name: 'Average', tier: 3, rarity: RarityTier.RARE, probability: 15, powerValue: 3 },
    { name: 'Fast', tier: 4, rarity: RarityTier.VERY_RARE, probability: 10, powerValue: 5 },
    { name: 'Supersonic', tier: 5, rarity: RarityTier.EPIC, probability: 8, powerValue: 8 },
    { name: 'Universal', tier: 6, rarity: RarityTier.LEGENDARY, probability: 5, powerValue: 15 },
    { name: 'Omnipresent', tier: 7, rarity: RarityTier.MYTHIC, probability: 2, powerValue: 30 }
  ],
  isRequired: true
}

// Example: Race Wheel with Subraces
const raceWheel: WheelConfig = {
  id: 'race',
  name: 'Race',
  category: WheelCategory.RACE,
  items: [
    { name: 'Human', rarity: RarityTier.COMMON, probability: 40 },
    { name: 'Fishman', rarity: RarityTier.UNCOMMON, probability: 15, hasSubwheel: true },
    { name: 'Mink', rarity: RarityTier.UNCOMMON, probability: 12, hasSubwheel: true },
    { name: 'Giant', rarity: RarityTier.RARE, probability: 8, hasSubwheel: true },
    { name: 'Dwarf', rarity: RarityTier.RARE, probability: 6 },
    { name: 'Lunarian', rarity: RarityTier.LEGENDARY, probability: 3 },
    { name: 'Sky Islander', rarity: RarityTier.RARE, probability: 5, hasSubwheel: true },
    { name: 'Snakeneck', rarity: RarityTier.VERY_RARE, probability: 4 },
    { name: 'Longarm', rarity: RarityTier.VERY_RARE, probability: 3 },
    { name: 'Longleg', rarity: RarityTier.VERY_RARE, probability: 2 },
    { name: 'Three-Eye', rarity: RarityTier.EPIC, probability: 1.5 },
    { name: 'Buccaneer', rarity: RarityTier.MYTHIC, probability: 0.5 }
  ],
  isRequired: true,
  hasSubwheel: true
}

// Subrace Configurations
const fishmanSubraces: WheelItem[] = [
  { name: 'Shark', rarity: RarityTier.COMMON, probability: 25 },
  { name: 'Octopus', rarity: RarityTier.COMMON, probability: 20 },
  { name: 'Whale', rarity: RarityTier.UNCOMMON, probability: 15 },
  { name: 'Ray', rarity: RarityTier.UNCOMMON, probability: 12 },
  { name: 'Swordfish', rarity: RarityTier.RARE, probability: 10 },
  { name: 'Great White', rarity: RarityTier.VERY_RARE, probability: 8 },
  { name: 'Hammerhead', rarity: RarityTier.RARE, probability: 10 }
]

const minkSubraces: WheelItem[] = [
  { name: 'Cat', rarity: RarityTier.COMMON, probability: 25 },
  { name: 'Dog', rarity: RarityTier.COMMON, probability: 25 },
  { name: 'Rabbit', rarity: RarityTier.UNCOMMON, probability: 15 },
  { name: 'Lion', rarity: RarityTier.RARE, probability: 12 },
  { name: 'Bear', rarity: RarityTier.RARE, probability: 10 },
  { name: 'Wolf', rarity: RarityTier.VERY_RARE, probability: 8 },
  { name: 'Tiger', rarity: RarityTier.EPIC, probability: 5 }
]
```

### Luck Modifier System

```typescript
interface LuckModifier {
  id: string
  name: string
  multiplier: number
  description: string
  cost?: number // For future currency system
}

const luckModifiers: LuckModifier[] = [
  { id: 'normal', name: 'Normal Luck', multiplier: 1.0 },
  { id: 'blessed', name: 'Blessed', multiplier: 1.5 },
  { id: 'lucky', name: 'Lucky', multiplier: 2.0 },
  { id: 'divine', name: 'Divine Favor', multiplier: 3.0 }
]
```

## Error Handling

### Wheel Spinning Errors
- **Invalid Probability Distribution**: Validate that all wheel probabilities sum to 100%
- **Animation Interruption**: Handle cases where users try to spin while wheel is already spinning
- **Missing Dependencies**: Ensure conditional wheels have required parent results

### Character Generation Errors
- **Incomplete Character**: Validate all required wheels have been spun before generating character sheet
- **Power Calculation Overflow**: Handle edge cases in power calculation algorithms
- **Storage Limits**: Manage localStorage capacity for character sheet storage

### Battle System Errors
- **Invalid Character Data**: Validate character sheets before battle calculations
- **Power Calculation Errors**: Handle division by zero and extreme power differences
- **Import/Export Failures**: Graceful handling of corrupted character sheet files

## Testing Strategy

### Unit Testing
- **Probability Engine**: Test rarity distribution accuracy across multiple spins
- **Power Calculation**: Verify power calculations for various character combinations
- **Luck Modifiers**: Ensure luck multipliers correctly adjust probabilities
- **Wheel Animation**: Test animation timing and completion callbacks

### Integration Testing
- **Character Generation Flow**: Test complete character creation from start to finish
- **Battle System**: Test character battles with various power level combinations
- **Import/Export**: Test character sheet serialization and deserialization
- **Conditional Wheels**: Test weapon wheel dependency logic

### Performance Testing
- **Animation Smoothness**: Ensure 60fps during wheel spinning animations
- **Large Character Collections**: Test performance with 100+ stored characters
- **Battle Calculations**: Benchmark power calculation algorithms for responsiveness

### User Experience Testing
- **Mobile Responsiveness**: Test wheel interactions on touch devices
- **Accessibility**: Ensure keyboard navigation and screen reader compatibility
- **Visual Feedback**: Validate rarity-based visual effects and animations

## Implementation Phases

### Phase 1: Core One Piece Wheel System
- Basic wheel rendering with One Piece theming
- 7-tier rarity system implementation
- Stat progression system (Useless → Omnipresent)
- Race and subrace wheel mechanics

### Phase 2: One Piece Content Integration
- Devil Fruit conditional wheel system (Has Fruit → Type → Specific Fruit)
- Weapon conditional wheels (Usage → Type → Grade)
- Haki level generation (0-5 mastery levels)
- Bounty calculation based on power levels

### Phase 3: Character Generation & Battle System
- Complete One Piece character sheet compilation
- Power calculation using One Piece scaling
- Battle system with lore-accurate comparisons
- Character import/export with One Piece formatting

### Phase 4: One Piece Polish & Features
- Anime-style visual effects for rare outcomes
- One Piece themed animations and sound effects
- Luck modifier system ("Divine Favor", "Cursed", etc.)
- Mobile responsiveness with One Piece UI design