// Example demonstrating conditional wheel systems
import { 
  devilFruitWheelConfig,
  weaponWheelConfig,
  raceWheelConfig
} from '../data/wheels';
import { 
  getNextConditionalWheel, 
  shouldSkipSubsequentWheels,
  getWheelPaths
} from '../utils/conditionalWheels';

// Example 1: Devil Fruit Conditional System
console.log('=== Devil Fruit Conditional System Example ===');

// Simulate spinning the main Devil Fruit wheel
const hasFruitItem = devilFruitWheelConfig.items.find(item => item.id === 'has_fruit')!;
const noFruitItem = devilFruitWheelConfig.items.find(item => item.id === 'no_fruit')!;

console.log('1. Spinning Devil Fruit wheel...');
console.log(`Selected: ${hasFruitItem.name}`);

// Check if this triggers a conditional wheel
const devilFruitResult = getNextConditionalWheel(hasFruitItem, devilFruitWheelConfig.conditionalWheels);
if (devilFruitResult.shouldTrigger) {
  console.log(`✓ Triggers next wheel: ${devilFruitResult.nextWheel!.name}`);
  
  // Simulate spinning the Devil Fruit type wheel
  const logiaItem = devilFruitResult.nextWheel!.items.find(item => item.id === 'logia')!;
  console.log(`2. Selected fruit type: ${logiaItem.name}`);
  
  // Check if this triggers another conditional wheel
  const typeResult = getNextConditionalWheel(logiaItem, devilFruitResult.nextWheel!.conditionalWheels);
  if (typeResult.shouldTrigger) {
    console.log(`✓ Triggers specific fruit wheel: ${typeResult.nextWheel!.name}`);
    console.log(`Available fruits: ${typeResult.nextWheel!.items.slice(0, 3).map(item => item.name).join(', ')}...`);
  }
} else {
  console.log('✗ No conditional wheel triggered');
}

console.log('\nAlternative: Selecting "No Devil Fruit"');
console.log(`Selected: ${noFruitItem.name}`);
const noFruitResult = getNextConditionalWheel(noFruitItem, devilFruitWheelConfig.conditionalWheels);
console.log(`Should skip subsequent wheels: ${shouldSkipSubsequentWheels(noFruitItem)}`);
console.log(`Triggers conditional wheel: ${noFruitResult.shouldTrigger}`);

// Example 2: Weapon Conditional System
console.log('\n=== Weapon Conditional System Example ===');

const singleWeaponItem = weaponWheelConfig.items.find(item => item.id === 'single')!;
const barehandedItem = weaponWheelConfig.items.find(item => item.id === 'barehanded')!;

console.log('1. Spinning Weapon Usage wheel...');
console.log(`Selected: ${singleWeaponItem.name}`);

const weaponResult = getNextConditionalWheel(singleWeaponItem, weaponWheelConfig.conditionalWheels);
if (weaponResult.shouldTrigger) {
  console.log(`✓ Triggers next wheel: ${weaponResult.nextWheel!.name}`);
  
  // Simulate spinning weapon type wheel
  const katanaItem = weaponResult.nextWheel!.items.find(item => item.id === 'katana')!;
  console.log(`2. Selected weapon type: ${katanaItem.name}`);
  
  // Check if this triggers weapon grade wheel
  const gradeResult = getNextConditionalWheel(katanaItem, weaponResult.nextWheel!.conditionalWheels);
  if (gradeResult.shouldTrigger) {
    console.log(`✓ Triggers weapon grade wheel: ${gradeResult.nextWheel!.name}`);
    console.log(`Available grades: ${gradeResult.nextWheel!.items.map(item => item.name).join(', ')}`);
  }
}

console.log('\nAlternative: Selecting "Barehanded"');
console.log(`Selected: ${barehandedItem.name}`);
const barehandedResult = getNextConditionalWheel(barehandedItem, weaponWheelConfig.conditionalWheels);
console.log(`Should skip subsequent wheels: ${shouldSkipSubsequentWheels(barehandedItem)}`);
console.log(`Triggers conditional wheel: ${barehandedResult.shouldTrigger}`);

// Example 3: Race Subrace System
console.log('\n=== Race Subrace System Example ===');

const fishmanItem = raceWheelConfig.items.find(item => item.id === 'fishman')!;
const humanItem = raceWheelConfig.items.find(item => item.id === 'human')!;

console.log('1. Spinning Race wheel...');
console.log(`Selected: ${fishmanItem.name}`);

const raceResult = getNextConditionalWheel(fishmanItem, raceWheelConfig.conditionalWheels);
if (raceResult.shouldTrigger) {
  console.log(`✓ Triggers subrace wheel: ${raceResult.nextWheel!.name}`);
  console.log(`Available subraces: ${raceResult.nextWheel!.items.map(item => item.name).join(', ')}`);
}

console.log('\nAlternative: Selecting "Human"');
console.log(`Selected: ${humanItem.name}`);
const humanResult = getNextConditionalWheel(humanItem, raceWheelConfig.conditionalWheels);
console.log(`Triggers subrace wheel: ${humanResult.shouldTrigger}`);

// Example 4: Wheel Paths Analysis
console.log('\n=== Wheel Paths Analysis ===');

const devilFruitPaths = getWheelPaths(devilFruitWheelConfig);
console.log(`Devil Fruit system has ${devilFruitPaths.length} possible paths`);
console.log('Sample paths:');
devilFruitPaths.slice(0, 3).forEach((path, index) => {
  console.log(`  Path ${index + 1}: ${path.map(wheel => wheel.name).join(' → ')}`);
});

const weaponPaths = getWheelPaths(weaponWheelConfig);
console.log(`\nWeapon system has ${weaponPaths.length} possible paths`);
console.log('Sample paths:');
weaponPaths.slice(0, 3).forEach((path, index) => {
  console.log(`  Path ${index + 1}: ${path.map(wheel => wheel.name).join(' → ')}`);
});

export { 
  devilFruitWheelConfig,
  weaponWheelConfig,
  raceWheelConfig,
  getNextConditionalWheel,
  shouldSkipSubsequentWheels,
  getWheelPaths
};