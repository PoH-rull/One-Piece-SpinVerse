# Battle System

The Battle System is a comprehensive wheel-based battle resolution system for One Piece characters. It allows players to select two characters and determine the winner through an animated spinning wheel that uses realistic power calculations based on One Piece lore.

## Features

### 🎯 Core Functionality

- **Character Selection**: Choose any two characters from your collection to battle
- **Power Analysis**: Detailed comparison of character abilities and power levels
- **Wheel-Based Resolution**: Animated spinning wheel determines battle outcome based on calculated probabilities
- **Battle Log**: Comprehensive log showing how the battle was determined
- **Realistic Probabilities**: Win chances based on actual power differences and One Piece battle factors

### ⚔️ Battle Analysis

The system provides detailed pre-battle analysis including:

- **Power Comparison**: Shows each character's total power level
- **Win Probability**: Calculated percentage chance for each character
- **Key Advantages**: Lists special abilities that give advantages (Conqueror's Haki, Devil Fruits, etc.)
- **Power Gap Assessment**: Categorizes the power difference (Even Match → Overwhelming Dominance)

### 🎲 Battle Resolution Wheel

- **Probability-Based**: Wheel slice sizes reflect actual win probabilities
- **Visual Feedback**: Different colors and effects for different probability ranges
- **Smooth Animation**: Realistic spinning animation with gradual deceleration
- **Fair Results**: Uses proper probability distribution for outcome selection

### 📜 Battle Log Generation

Comprehensive battle logs include:

- **Battle Introduction**: Character names and power levels
- **Power Breakdown**: Detailed analysis of each character's power sources
- **Key Advantages**: Explanation of why the stronger character has advantages
- **Battle Factors**: Analysis of special abilities and their impact
- **Final Outcome**: Description of how the battle would play out

## Power Calculation System

The battle system uses a sophisticated power calculation that considers:

### Base Stats (Exponential Scaling)
- Strength, Speed, Endurance, Intelligence, Battle IQ, Luck
- Higher tiers have exponentially more impact (Tier 7 >> Tier 6)

### Devil Fruit Powers
- **Logia**: Intangibility advantage (5.5x multiplier)
- **Mythical Zoan**: Rarest and most powerful (6.0x multiplier)
- **Ancient Zoan**: Powerful prehistoric forms (4.0x multiplier)
- **Paramecia**: Versatile abilities (2.5x multiplier)
- **Zoan**: Basic animal forms (2.0x multiplier)
- **Awakened**: 2x bonus for awakened fruits

### Haki System
- **Observation Haki**: Enhances awareness and reaction
- **Armament Haki**: Boosts attack and defense
- **Conqueror's Haki**: Exponential power boost (only 1 in a million have it)

### Racial Bonuses
- **Lunarian**: 3.0x multiplier (ancient fire race)
- **Buccaneer**: 2.5x multiplier (ancient giant-like race)
- **Giant**: 2.0x multiplier (massive size and strength)
- **Fishman**: 1.5x multiplier (10x stronger underwater)
- **Mink**: 1.3x multiplier (natural Electro ability)

### Weapon Grades
- **Black Blade**: 10.0x multiplier (legendary weapons)
- **Supreme**: 6.0x multiplier (only 12 exist)
- **Great**: 3.2x multiplier
- **Skillful**: 1.8x multiplier
- **Normal**: 1.0x multiplier

### Special Factors
- **Will of D.**: Significant power bonus for carriers
- **Bounty Correlation**: Higher bounties provide power bonuses
- **Rarity Bonuses**: Rare combinations get additional power

## Battle Probability Calculation

Win probabilities are calculated using:

1. **Base Power Ratio**: Primary factor based on total power difference
2. **Conqueror's Haki Advantage**: Bonus for superior Conqueror's Haki
3. **Devil Fruit Type Advantages**: Logia advantage over non-Logia (unless strong Haki)
4. **Will of D. Factor**: Plot armor bonus in battles
5. **Extreme Power Gaps**: Additional bonuses for overwhelming power differences

Probabilities are bounded between 55% and 98% to ensure even weak characters have some chance.

## Usage Examples

### Basic Battle
```typescript
import BattleSystem from './components/Battle/BattleSystem';

function MyApp() {
  const handleBattleComplete = (result) => {
    console.log(`Winner: ${result.winner.name}`);
    console.log(`Battle Log:`, result.battleLog);
  };

  return (
    <BattleSystem onBattleComplete={handleBattleComplete} />
  );
}
```

### Battle Result Interface
```typescript
interface BattleResult {
  winner: OnePieceCharacter;
  loser: OnePieceCharacter;
  powerDifference: number;
  battleLog: string[];
  winProbability: number;
}
```

## Component Props

### BattleSystem Props
```typescript
interface BattleSystemProps {
  onBattleComplete?: (result: BattleResult) => void;
}
```

## Testing

The battle system includes comprehensive tests:

- **Unit Tests**: Individual component functionality
- **Integration Tests**: Complete battle flow testing
- **Probability Tests**: Wheel probability distribution validation
- **Power Calculation Tests**: Accurate power scaling verification

Run tests with:
```bash
npm test -- --testPathPattern="BattleSystem"
```

## One Piece Authenticity

The battle system is designed to be authentic to One Piece lore:

- **Power Scaling**: Follows manga/anime power progression
- **Devil Fruit Hierarchy**: Accurate type advantages and rarities
- **Haki System**: Proper three-type system with Conqueror's dominance
- **Character Examples**: Power levels match canonical character strengths
- **Battle Factors**: Considers plot elements like Will of D. and racial advantages

## Performance

- **Optimized Rendering**: Efficient wheel animation using Canvas API
- **Memory Management**: Proper cleanup of animation resources
- **Responsive Design**: Works on desktop and mobile devices
- **Smooth Animations**: 60fps wheel spinning with realistic physics

## Future Enhancements

Potential improvements for future versions:

- **Team Battles**: Multi-character battle support
- **Battle Tournaments**: Bracket-style competitions
- **Battle History**: Save and review past battles
- **Advanced Analytics**: Detailed statistics and win rates
- **Custom Battle Conditions**: Environmental factors and special rules