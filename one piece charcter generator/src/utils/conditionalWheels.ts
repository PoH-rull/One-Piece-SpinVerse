// Utility functions for handling conditional wheel systems
import { WheelConfig, WheelItem, ConditionalWheelConfig } from '../types';

export interface ConditionalWheelResult {
  shouldTrigger: boolean;
  nextWheel?: WheelConfig;
}

/**
 * Determines if a conditional wheel should be triggered based on the selected result
 * @param selectedItem The item that was selected from the parent wheel
 * @param conditionalWheels Array of conditional wheel configurations
 * @returns Object indicating if a wheel should be triggered and which one
 */
export function getNextConditionalWheel(
  selectedItem: WheelItem,
  conditionalWheels?: ConditionalWheelConfig[]
): ConditionalWheelResult {
  if (!conditionalWheels || conditionalWheels.length === 0) {
    return { shouldTrigger: false };
  }

  const matchingConditional = conditionalWheels.find(
    conditional => conditional.triggerValue === selectedItem.id
  );

  if (matchingConditional) {
    return {
      shouldTrigger: true,
      nextWheel: matchingConditional.wheelConfig
    };
  }

  return { shouldTrigger: false };
}

/**
 * Checks if a wheel result should skip subsequent wheels (e.g., "No" or "Barehanded")
 * @param selectedItem The selected wheel item
 * @returns True if subsequent wheels should be skipped
 */
export function shouldSkipSubsequentWheels(selectedItem: WheelItem): boolean {
  const skipTriggers = [
    'no_fruit',        // No Devil Fruit
    'barehanded',      // Barehanded weapon usage
    'no',              // Generic "No" responses
    'none'             // Generic "None" responses
  ];

  return skipTriggers.includes(selectedItem.id);
}

/**
 * Validates that all conditional wheel configurations are properly set up
 * @param wheelConfig The wheel configuration to validate
 * @returns Array of validation errors, empty if valid
 */
export function validateConditionalWheels(wheelConfig: WheelConfig): string[] {
  const errors: string[] = [];

  if (!wheelConfig.conditionalWheels) {
    return errors;
  }

  // Check that all trigger values correspond to actual wheel items
  const itemIds = wheelConfig.items.map(item => item.id);
  
  wheelConfig.conditionalWheels.forEach((conditional, index) => {
    if (!itemIds.includes(conditional.triggerValue)) {
      errors.push(
        `Conditional wheel ${index} has trigger value "${conditional.triggerValue}" ` +
        `which doesn't match any item in the parent wheel`
      );
    }

    // Validate the conditional wheel configuration itself
    const subWheelErrors = validateWheelConfig(conditional.wheelConfig);
    errors.push(...subWheelErrors.map(error => `Conditional wheel ${index}: ${error}`));
  });

  return errors;
}

/**
 * Validates a basic wheel configuration
 * @param wheelConfig The wheel configuration to validate
 * @returns Array of validation errors, empty if valid
 */
export function validateWheelConfig(wheelConfig: WheelConfig): string[] {
  const errors: string[] = [];

  // Check that probabilities sum to 100
  const totalProbability = wheelConfig.items.reduce((sum, item) => sum + item.probability, 0);
  if (Math.abs(totalProbability - 100) > 0.01) {
    errors.push(`Probabilities sum to ${totalProbability}% instead of 100%`);
  }

  // Check for duplicate item IDs
  const itemIds = wheelConfig.items.map(item => item.id);
  const duplicateIds = itemIds.filter((id, index) => itemIds.indexOf(id) !== index);
  if (duplicateIds.length > 0) {
    errors.push(`Duplicate item IDs found: ${duplicateIds.join(', ')}`);
  }

  // Check that all items have required properties
  wheelConfig.items.forEach((item, index) => {
    if (!item.id || !item.name || !item.rarity || item.probability === undefined) {
      errors.push(`Item ${index} is missing required properties`);
    }
    if (item.probability < 0 || item.probability > 100) {
      errors.push(`Item ${index} has invalid probability: ${item.probability}%`);
    }
  });

  return errors;
}

/**
 * Gets all possible wheel paths for a conditional wheel system
 * @param rootWheel The root wheel configuration
 * @returns Array of possible wheel sequences
 */
export function getWheelPaths(rootWheel: WheelConfig): WheelConfig[][] {
  const paths: WheelConfig[][] = [];

  function explorePaths(currentWheel: WheelConfig, currentPath: WheelConfig[]) {
    const newPath = [...currentPath, currentWheel];

    if (!currentWheel.conditionalWheels || currentWheel.conditionalWheels.length === 0) {
      paths.push(newPath);
      return;
    }

    // For each conditional wheel, explore its paths
    currentWheel.conditionalWheels.forEach(conditional => {
      explorePaths(conditional.wheelConfig, newPath);
    });

    // Also add path that ends at current wheel (for items that don't trigger conditionals)
    const nonTriggeringItems = currentWheel.items.filter(item => 
      !currentWheel.conditionalWheels!.some(conditional => 
        conditional.triggerValue === item.id
      )
    );

    if (nonTriggeringItems.length > 0) {
      paths.push(newPath);
    }
  }

  explorePaths(rootWheel, []);
  return paths;
}