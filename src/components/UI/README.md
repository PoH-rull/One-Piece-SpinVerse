# Luck Modifier System

The Luck Modifier system allows players to enhance their chances of obtaining rare outcomes when spinning wheels in the One Piece Spinverse Character Generator.

## Overview

The system provides four predefined luck levels that modify probability distributions to favor higher rarity outcomes:

- **Normal Luck** (1.0x): Standard probability distribution with no modifications
- **Blessed** (1.5x): Slightly increased chances for higher rarity outcomes (+50% luck boost)
- **Lucky** (2.0x): Significantly improved chances for rare abilities (2x luck boost)
- **Divine Favor** (3.0x): Dramatically enhanced probability for legendary outcomes (3x luck boost)

## Components

### LuckModifier Component

The main UI component for selecting and managing luck modifiers.

```tsx
import LuckModifier from './components/UI/LuckModifier';
import { useLuckModifier } from './contexts/LuckModifierContext';

function MyComponent() {
  const { currentLuckModifier, setLuckModifier } = useLuckModifier();
  
  return (
    <LuckModifier
      selectedModifier={currentLuckModifier}
      onModifierChange={setLuckModifier}
      showProbabilityPreview={true}
    />
  );
}
```

#### Props

- `selectedModifier`: Currently selected luck modifier
- `onModifierChange`: Callback when user selects a different modifier
- `showProbabilityPreview?`: Whether to show probability adjustment preview (default: true)

### LuckModifierContext

Provides global state management for luck modifiers across the application.

```tsx
import { LuckModifierProvider, useLuckModifier } from './contexts/LuckModifierContext';

// Wrap your app with the provider
function App() {
  return (
    <LuckModifierProvider>
      <YourAppComponents />
    </LuckModifierProvider>
  );
}

// Use the hook in components
function WheelComponent() {
  const { currentLuckModifier, isLuckActive, resetLuck } = useLuckModifier();
  
  // Use currentLuckModifier.multiplier in probability calculations
}
```

#### Context API

- `currentLuckModifier`: The currently selected luck modifier object
- `setLuckModifier(modifier)`: Function to change the current luck modifier
- `isLuckActive`: Boolean indicating if luck enhancement is active (multiplier > 1.0)
- `resetLuck()`: Function to reset luck to normal (1.0x)

## Integration with Probability Engine

The luck modifier system integrates seamlessly with the probability engine:

```tsx
import { applyLuckModifier, selectRandomOutcome } from './utils/probabilityEngine';
import { useLuckModifier } from './contexts/LuckModifierContext';

function SpinWheel({ items }) {
  const { currentLuckModifier } = useLuckModifier();
  
  const handleSpin = () => {
    // Apply luck modifier to wheel items
    const modifiedItems = applyLuckModifier(items, currentLuckModifier.multiplier);
    
    // Select outcome with modified probabilities
    const result = selectRandomOutcome(modifiedItems);
    
    return result;
  };
}
```

## Visual Effects

The system provides visual feedback when luck modifiers are active:

### Component-Level Effects

- **Luck Indicator**: Shows active luck modifier with animated glow
- **Enhanced Wheel Styling**: Glowing effects and color changes when luck is active
- **Probability Preview**: Real-time display of how luck affects outcome chances

### CSS Classes

The system adds CSS classes for styling based on luck state:

```scss
.wheelComponent.luckActive {
  // Enhanced styling when luck is active
  box-shadow: 0 0 20px rgba(155, 89, 182, 0.3);
}

.luck-indicator {
  // Animated indicator showing active luck
  animation: luckPulse 2s ease-in-out infinite alternate;
}
```

## Probability Mechanics

### How Luck Modifiers Work

1. **Rarity Boost Calculation**: Higher rarities receive larger probability boosts
2. **Normalization**: All probabilities are normalized to sum to 100%
3. **Minimum Thresholds**: Common items maintain minimum probability (0.1%)

### Mathematical Formula

```typescript
// Simplified version of the luck modifier algorithm
const rarityBoost = rarityIndex / (totalRarities - 1); // 0 to 1 scale

if (rarityBoost > 0.5) {
  // Boost higher rarities
  item.probability *= (1 + (luckMultiplier - 1) * rarityBoost * 1.5);
} else {
  // Slightly reduce lower rarities
  item.probability *= Math.max(0.1, 1 - (luckMultiplier - 1) * (1 - rarityBoost) * 0.2);
}
```

### Example Impact

For a Mythic item with 2% base probability:

- **Normal Luck (1.0x)**: ~2.0% chance
- **Blessed (1.5x)**: ~2.8% chance (+40% increase)
- **Lucky (2.0x)**: ~3.7% chance (+85% increase)
- **Divine Favor (3.0x)**: ~5.4% chance (+170% increase)

## Testing

The system includes comprehensive tests:

```bash
# Run luck modifier tests
npm test -- --testNamePattern="luck|Luck"

# Run integration tests
npm test -- --testPathPattern="luckModifier.integration"
```

### Test Coverage

- ✅ Predefined luck modifier validation
- ✅ Probability calculation accuracy
- ✅ UI component interactions
- ✅ Context state management
- ✅ Integration with probability engine
- ✅ Visual effects generation
- ✅ Statistical outcome validation

## Usage Examples

### Basic Usage

```tsx
import { LuckModifierProvider } from './contexts/LuckModifierContext';
import LuckModifier from './components/UI/LuckModifier';

function CharacterGenerator() {
  return (
    <LuckModifierProvider>
      <div>
        <LuckModifier
          selectedModifier={currentModifier}
          onModifierChange={setModifier}
        />
        <WheelComponent items={wheelItems} />
      </div>
    </LuckModifierProvider>
  );
}
```

### Advanced Integration

```tsx
function AdvancedWheelSystem() {
  const { currentLuckModifier, isLuckActive } = useLuckModifier();
  const [spinResults, setSpinResults] = useState([]);
  
  const handleSpin = useCallback(() => {
    const modifiedItems = applyLuckModifier(items, currentLuckModifier.multiplier);
    const result = selectRandomOutcome(modifiedItems);
    const effects = getLuckModifierVisualEffects(currentLuckModifier.multiplier);
    
    setSpinResults(prev => [...prev, { result, effects }]);
  }, [items, currentLuckModifier]);
  
  return (
    <div className={isLuckActive ? 'enhanced-mode' : 'normal-mode'}>
      {/* Your wheel and results UI */}
    </div>
  );
}
```

## Best Practices

1. **Always use the context provider** at the app root level
2. **Apply luck modifiers consistently** across all wheel components
3. **Show visual feedback** when luck is active to enhance user experience
4. **Validate probability distributions** after applying luck modifiers
5. **Test statistical outcomes** to ensure luck modifiers work as expected

## Troubleshooting

### Common Issues

**Probabilities don't sum to 100%**
- Ensure you're using `applyLuckModifier` correctly
- Check that input items have valid probability values

**Visual effects not showing**
- Verify the component is wrapped in `LuckModifierProvider`
- Check CSS imports for luck modifier styles

**Context not available**
- Make sure `useLuckModifier` is called within a `LuckModifierProvider`
- Verify the provider is at the correct level in your component tree

### Debug Tips

```tsx
// Debug luck modifier state
const { currentLuckModifier, isLuckActive } = useLuckModifier();
console.log('Current luck:', currentLuckModifier.name, currentLuckModifier.multiplier);
console.log('Is active:', isLuckActive);

// Debug probability modifications
const modifiedItems = applyLuckModifier(items, multiplier);
console.log('Original total:', items.reduce((sum, item) => sum + item.probability, 0));
console.log('Modified total:', modifiedItems.reduce((sum, item) => sum + item.probability, 0));
```