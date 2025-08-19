// Comprehensive error handling for One Piece Spinverse

import { WheelItem, RarityTier } from '../types/core';
import { OnePieceCharacter } from '../types/character';
import { OnePiecePerformanceMonitor, GracefulDegradation } from './performanceOptimization';

/**
 * Custom error classes for specific error types
 */
export class OnePieceValidationError extends Error {
  constructor(message: string, public field?: string, public value?: any) {
    super(message);
    this.name = 'OnePieceValidationError';
  }
}

export class WheelConfigurationError extends Error {
  constructor(message: string, public wheelId?: string) {
    super(message);
    this.name = 'WheelConfigurationError';
  }
}

export class CharacterGenerationError extends Error {
  constructor(message: string, public stage?: string) {
    super(message);
    this.name = 'CharacterGenerationError';
  }
}

export class BattleSystemError extends Error {
  constructor(message: string, public battleId?: string) {
    super(message);
    this.name = 'BattleSystemError';
  }
}

export class PerformanceError extends Error {
  constructor(message: string, public operation?: string, public duration?: number) {
    super(message);
    this.name = 'PerformanceError';
  }
}

/**
 * Error logging and reporting system
 */
export class ErrorLogger {
  private static errors: Array<{
    timestamp: Date;
    error: Error;
    context?: any;
    userAgent?: string;
    url?: string;
  }> = [];

  /**
   * Log an error with context
   */
  static logError(error: Error, context?: any): void {
    const errorEntry = {
      timestamp: new Date(),
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack
      },
      context,
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    this.errors.push(errorEntry);
    
    // Keep only last 100 errors to prevent memory issues
    if (this.errors.length > 100) {
      this.errors.shift();
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('One Piece Spinverse Error:', error, context);
    }
  }

  /**
   * Get error report
   */
  static getErrorReport(): typeof ErrorLogger.errors {
    return [...this.errors];
  }

  /**
   * Clear error log
   */
  static clearErrors(): void {
    this.errors.length = 0;
  }

  /**
   * Get error statistics
   */
  static getErrorStats(): Record<string, number> {
    const stats: Record<string, number> = {};
    this.errors.forEach(({ error }) => {
      stats[error.name] = (stats[error.name] || 0) + 1;
    });
    return stats;
  }
}

/**
 * One Piece lore validation functions
 */
export const OnePieceLoreValidator = {
  /**
   * Validate character race and subrace combinations
   */
  validateRaceSubrace(race: string, subrace?: string): boolean {
    const validCombinations: Record<string, string[]> = {
      'Human': [],
      'Fishman': ['Shark', 'Octopus', 'Whale', 'Ray', 'Swordfish', 'Great White', 'Hammerhead'],
      'Mink': ['Cat', 'Dog', 'Rabbit', 'Lion', 'Bear', 'Wolf', 'Tiger'],
      'Giant': ['Elbaf Giant', 'Ancient Giant'],
      'Sky Islander': ['Skypiean', 'Shandian'],
      'Dwarf': [],
      'Lunarian': [],
      'Snakeneck': [],
      'Longarm': [],
      'Longleg': [],
      'Three-Eye': [],
      'Buccaneer': []
    };

    if (!validCombinations.hasOwnProperty(race)) {
      throw new OnePieceValidationError(`Invalid race: ${race}`, 'race', race);
    }

    if (subrace) {
      const validSubraces = validCombinations[race];
      if (validSubraces.length === 0) {
        throw new OnePieceValidationError(`Race ${race} does not have subraces`, 'subrace', subrace);
      }
      if (!validSubraces.includes(subrace)) {
        throw new OnePieceValidationError(`Invalid subrace ${subrace} for race ${race}`, 'subrace', subrace);
      }
    }

    return true;
  },

  /**
   * Validate Devil Fruit combinations
   */
  validateDevilFruit(hasFruit: boolean, type?: string, name?: string): boolean {
    if (!hasFruit) {
      if (type || name) {
        throw new OnePieceValidationError('Character without Devil Fruit cannot have fruit type or name', 'devilFruit');
      }
      return true;
    }

    const validTypes = ['Paramecia', 'Zoan', 'Ancient Zoan', 'Mythical Zoan', 'Logia'];
    if (type && !validTypes.includes(type)) {
      throw new OnePieceValidationError(`Invalid Devil Fruit type: ${type}`, 'devilFruitType', type);
    }

    if (name && !type) {
      throw new OnePieceValidationError('Devil Fruit name provided without type', 'devilFruit');
    }

    return true;
  },

  /**
   * Validate Haki levels
   */
  validateHaki(observation: number, armament: number, conquerors?: number): boolean {
    const validateLevel = (level: number, type: string) => {
      if (level < 0 || level > 5 || !Number.isInteger(level)) {
        throw new OnePieceValidationError(`Invalid ${type} Haki level: ${level}. Must be integer 0-5`, `${type}Haki`, level);
      }
    };

    validateLevel(observation, 'Observation');
    validateLevel(armament, 'Armament');
    
    if (conquerors !== undefined && conquerors !== null) {
      validateLevel(conquerors, 'Conquerors');
    }

    return true;
  },

  /**
   * Validate bounty ranges
   */
  validateBounty(bounty: number): boolean {
    if (bounty < 0) {
      throw new OnePieceValidationError(`Bounty cannot be negative: ${bounty}`, 'bounty', bounty);
    }

    if (bounty > 10000000000) { // 10 billion Berry limit
      throw new OnePieceValidationError(`Bounty too high: ${bounty}. Maximum is 10 billion Berry`, 'bounty', bounty);
    }

    return true;
  },

  /**
   * Validate stat tiers
   */
  validateStatTier(tier: number, statName: string): boolean {
    if (tier < 1 || tier > 7 || !Number.isInteger(tier)) {
      throw new OnePieceValidationError(`Invalid ${statName} tier: ${tier}. Must be integer 1-7`, 'statTier', tier);
    }
    return true;
  },

  /**
   * Validate complete character
   */
  validateCharacter(character: Partial<OnePieceCharacter>): boolean {
    try {
      // Validate required fields
      if (!character.name || character.name.trim().length === 0) {
        throw new OnePieceValidationError('Character name is required', 'name');
      }

      if (!character.race?.mainRace) {
        throw new OnePieceValidationError('Character race is required', 'race');
      }

      // Validate race/subrace combination
      this.validateRaceSubrace(character.race.mainRace.name, character.race.subrace?.name);

      // Validate Devil Fruit
      if (character.devilFruit) {
        this.validateDevilFruit(
          character.devilFruit.hasFruit,
          character.devilFruit.type,
          character.devilFruit.name
        );
      }

      // Validate Haki
      if (character.haki) {
        this.validateHaki(
          character.haki.observation.level,
          character.haki.armament.level,
          character.haki.conquerors?.level
        );
      }

      // Validate bounty
      if (character.bounty !== undefined) {
        this.validateBounty(character.bounty);
      }

      // Validate stats
      if (character.stats) {
        Object.entries(character.stats).forEach(([statName, stat]) => {
          if (stat && typeof stat === 'object' && 'tier' in stat) {
            this.validateStatTier(stat.tier, statName);
          }
        });
      }

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { character, stage: 'character_validation' });
      throw error;
    }
  }
};

/**
 * Wheel configuration validation
 */
export const WheelValidator = {
  /**
   * Validate wheel items probability distribution
   */
  validateProbabilityDistribution(items: WheelItem[], wheelId?: string): boolean {
    try {
      if (!items || items.length === 0) {
        throw new WheelConfigurationError('Wheel must have at least one item', wheelId);
      }

      const total = items.reduce((sum, item) => sum + item.probability, 0);
      const tolerance = 0.001; // Allow for floating point precision

      if (Math.abs(total - 100) > tolerance) {
        throw new WheelConfigurationError(
          `Wheel probability distribution sums to ${total}%, must sum to 100%`,
          wheelId
        );
      }

      // Validate individual items
      items.forEach((item, index) => {
        if (item.probability <= 0) {
          throw new WheelConfigurationError(
            `Item ${index} (${item.name}) has invalid probability: ${item.probability}%`,
            wheelId
          );
        }

        if (!item.name || item.name.trim().length === 0) {
          throw new WheelConfigurationError(`Item ${index} has empty name`, wheelId);
        }

        if (!Object.values(RarityTier).includes(item.rarity)) {
          throw new WheelConfigurationError(
            `Item ${index} (${item.name}) has invalid rarity: ${item.rarity}`,
            wheelId
          );
        }
      });

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { items, wheelId, stage: 'wheel_validation' });
      throw error;
    }
  },

  /**
   * Validate wheel configuration
   */
  validateWheelConfig(config: any, wheelId?: string): boolean {
    try {
      if (!config.items || !Array.isArray(config.items)) {
        throw new WheelConfigurationError('Wheel config must have items array', wheelId);
      }

      this.validateProbabilityDistribution(config.items, wheelId);

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { config, wheelId, stage: 'wheel_config_validation' });
      throw error;
    }
  }
};

/**
 * Safe execution wrapper with error handling
 */
export function safeExecute<T>(
  operation: () => T,
  fallback: T,
  context?: any
): T {
  try {
    return operation();
  } catch (error) {
    ErrorLogger.logError(error as Error, context);
    return fallback;
  }
}

/**
 * Async safe execution wrapper
 */
export async function safeExecuteAsync<T>(
  operation: () => Promise<T>,
  fallback: T,
  context?: any
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    ErrorLogger.logError(error as Error, context);
    return fallback;
  }
}

/**
 * Error boundary hook for React components
 */
export function createErrorBoundary(componentName: string) {
  return (error: Error, errorInfo: any) => {
    ErrorLogger.logError(error, {
      component: componentName,
      errorInfo,
      stage: 'react_error_boundary'
    });
  };
}

/**
 * Performance error detection
 */
export function checkPerformance(operationName: string, duration: number, maxDuration: number = 16.67): void {
  if (duration > maxDuration) {
    const error = new PerformanceError(
      `Operation ${operationName} took ${duration.toFixed(2)}ms, exceeding limit of ${maxDuration}ms`,
      operationName,
      duration
    );
    ErrorLogger.logError(error, { operationName, duration, maxDuration });
  }
}

/**
 * Advanced One Piece lore validation for edge cases
 */
export const AdvancedOnePieceLoreValidator = {
  /**
   * Validate logical character combinations
   */
  validateCharacterLogic(character: Partial<OnePieceCharacter>): boolean {
    try {
      // Lunarians cannot have Devil Fruits (lore-based rule)
      if (character.race?.mainRace.name === 'Lunarian' && character.devilFruit?.hasFruit) {
        throw new OnePieceValidationError(
          'Lunarians typically do not possess Devil Fruit powers due to their natural abilities',
          'raceDevilFruitConflict'
        );
      }

      // Giants with certain Devil Fruits create logical issues
      if (character.race?.mainRace.name === 'Giant' && character.devilFruit?.type === 'Zoan') {
        const giantSize = 'Already massive size may conflict with Zoan transformations';
        console.warn('Character Logic Warning:', giantSize);
      }

      // Fishmen should have higher base strength underwater
      if (character.race?.mainRace.name === 'Fishman' && character.stats?.strength?.tier && character.stats.strength.tier < 3) {
        console.warn('Lore Warning: Fishmen typically have above-average strength');
      }

      // Will of D. carriers often have Conqueror's Haki
      if (character.willOfD === true && character.haki?.conquerors?.level === 0) {
        console.warn('Lore Note: Will of D. carriers often possess Conqueror\'s Haki');
      }

      // Marines with extremely high bounties create logical conflicts
      if (character.allegiance?.name === 'Marine' && character.bounty && character.bounty > 0) {
        throw new OnePieceValidationError(
          'Marines do not have bounties - they issue bounties to pirates',
          'marinesBountyConflict'
        );
      }

      // Revolutionary Army members should have appropriate goals
      if (character.allegiance?.name === 'Revolutionary Army' && character.goal?.name?.includes('Marine')) {
        console.warn('Character Logic: Revolutionary Army member with Marine-aligned goal may be conflicting');
      }

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { character, stage: 'advanced_lore_validation' });
      throw error;
    }
  },

  /**
   * Validate power scaling consistency
   */
  validatePowerScaling(character: Partial<OnePieceCharacter>): boolean {
    try {
      if (!character.stats || !character.bounty) return true;

      const avgStatTier = Object.values(character.stats).reduce((sum, stat) => {
        return sum + (stat && typeof stat === 'object' && 'tier' in stat ? stat.tier : 0);
      }, 0) / 6;

      // High bounty should correlate with high stats
      if (character.bounty > 1000000000 && avgStatTier < 4) { // 1 billion+ bounty
        console.warn('Power Scaling Warning: Very high bounty with relatively low average stats');
      }

      // Mythic rarity items should correlate with higher bounties
      const hasMythicAbilities = [
        character.devilFruit?.type === 'Logia',
        character.haki?.conquerors && character.haki.conquerors.level >= 4,
        Object.values(character.stats || {}).some(stat => 
          stat && typeof stat === 'object' && 'tier' in stat && stat.tier >= 6
        )
      ].some(Boolean);

      if (hasMythicAbilities && character.bounty && character.bounty < 100000000) { // Less than 100M
        console.warn('Power Scaling Warning: Mythic abilities with relatively low bounty');
      }

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { character, stage: 'power_scaling_validation' });
      throw error;
    }
  },

  /**
   * Validate Devil Fruit awakening eligibility
   */
  validateDevilFruitAwakening(character: Partial<OnePieceCharacter>): boolean {
    try {
      if (!character.devilFruit?.awakened) return true;

      // Only high-tier characters should have awakened fruits
      const avgStatTier = character.stats ? 
        Object.values(character.stats).reduce((sum, stat) => {
          return sum + (stat && typeof stat === 'object' && 'tier' in stat ? stat.tier : 0);
        }, 0) / 6 : 0;

      if (character.devilFruit.awakened && avgStatTier < 5) {
        throw new OnePieceValidationError(
          'Devil Fruit awakening requires exceptional mastery (high stat tiers)',
          'awakeningRequirements'
        );
      }

      // Awakening should correlate with high bounty
      if (character.devilFruit.awakened && character.bounty && character.bounty < 500000000) {
        console.warn('Lore Warning: Awakened Devil Fruit users typically have bounties over 500M Berry');
      }

      return true;
    } catch (error) {
      ErrorLogger.logError(error as Error, { character, stage: 'awakening_validation' });
      throw error;
    }
  }
};

/**
 * Enhanced error recovery system
 */
export class ErrorRecoverySystem {
  private static recoveryStrategies = new Map<string, () => void>();
  private static maxRetries = 3;
  private static retryCount = new Map<string, number>();

  /**
   * Register a recovery strategy for a specific error type
   */
  static registerRecoveryStrategy(errorType: string, strategy: () => void): void {
    this.recoveryStrategies.set(errorType, strategy);
  }

  /**
   * Attempt to recover from an error
   */
  static attemptRecovery(error: Error): boolean {
    const errorType = error.name;
    const strategy = this.recoveryStrategies.get(errorType);
    
    if (!strategy) return false;

    const currentRetries = this.retryCount.get(errorType) || 0;
    if (currentRetries >= this.maxRetries) {
      console.error(`Max retries exceeded for error type: ${errorType}`);
      return false;
    }

    try {
      strategy();
      this.retryCount.set(errorType, currentRetries + 1);
      console.info(`Recovery attempted for ${errorType}, retry ${currentRetries + 1}`);
      return true;
    } catch (recoveryError) {
      console.error('Recovery strategy failed:', recoveryError);
      return false;
    }
  }

  /**
   * Reset retry count for successful operations
   */
  static resetRetryCount(errorType: string): void {
    this.retryCount.delete(errorType);
  }
}

/**
 * Enhanced One Piece lore validation with edge case handling
 */
export const ComprehensiveOnePieceLoreValidator = {
  /**
   * Validate character combinations with detailed feedback
   */
  validateCharacterCombination(character: Partial<OnePieceCharacter>): {
    isValid: boolean;
    warnings: string[];
    errors: string[];
    suggestions: string[];
  } {
    const result = {
      isValid: true,
      warnings: [] as string[],
      errors: [] as string[],
      suggestions: [] as string[]
    };

    try {
      // Basic validation first
      OnePieceLoreValidator.validateCharacter(character);

      // Advanced lore validation
      this.validateRacialAbilities(character, result);
      this.validateDevilFruitLogic(character, result);
      this.validateHakiProgression(character, result);
      this.validatePowerScaling(character, result);
      this.validateAllegianceLogic(character, result);
      this.validateGeographicalLogic(character, result);

    } catch (error) {
      result.isValid = false;
      result.errors.push((error as Error).message);
    }

    return result;
  },

  /**
   * Validate racial abilities and characteristics
   */
  validateRacialAbilities(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.race?.mainRace) return;

    const race = character.race.mainRace.name;
    const stats = character.stats;

    switch (race) {
      case 'Fishman':
        if (stats?.strength?.tier && stats.strength.tier < 3) {
          result.warnings.push('Fishmen typically have above-average strength (Tier 3+)');
          result.suggestions.push('Consider increasing strength stat for authentic Fishman character');
        }
        if (character.birthplace?.name && !['Fish-Man Island', 'Grand Line', 'New World'].includes(character.birthplace.name)) {
          result.warnings.push('Most Fishmen are born in Fish-Man Island or underwater locations');
        }
        break;

      case 'Mink':
        if (!character.fightingStyle?.name?.includes('Electro') && Math.random() > 0.3) {
          result.suggestions.push('Minks naturally possess Electro abilities - consider adding to fighting style');
        }
        if (character.birthplace?.name !== 'Zou' && Math.random() > 0.2) {
          result.warnings.push('Most Minks are from Zou, the elephant island');
        }
        break;

      case 'Giant':
        if (stats?.strength?.tier && stats.strength.tier < 4) {
          result.warnings.push('Giants typically have exceptional strength (Tier 4+)');
        }
        if (stats?.speed?.tier && stats.speed.tier > 3) {
          result.warnings.push('Giants are typically slower due to their size');
        }
        if (character.birthplace?.name !== 'Elbaf' && Math.random() > 0.4) {
          result.suggestions.push('Consider Elbaf as birthplace for authentic Giant character');
        }
        break;

      case 'Lunarian':
        if (character.devilFruit?.hasFruit) {
          result.warnings.push('Lunarians rarely possess Devil Fruits due to their natural fire abilities');
        }
        if (stats?.endurance?.tier && stats.endurance.tier < 5) {
          result.suggestions.push('Lunarians have exceptional durability - consider higher endurance');
        }
        break;

      case 'Sky Islander':
        if (character.birthplace?.name && !['Skypiea', 'Sky Island'].includes(character.birthplace.name)) {
          result.warnings.push('Sky Islanders are typically from sky islands like Skypiea');
        }
        break;
    }
  },

  /**
   * Validate Devil Fruit logic and combinations
   */
  validateDevilFruitLogic(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.devilFruit?.hasFruit) return;

    const fruit = character.devilFruit;
    const stats = character.stats;

    // Logia validation
    if (fruit.type === 'Logia') {
      if (stats?.battleIQ?.tier && stats.battleIQ.tier < 4) {
        result.suggestions.push('Logia users typically need high Battle IQ to master their intangibility');
      }
      if (character.haki?.armament?.level && character.haki.armament.level < 3) {
        result.suggestions.push('Experienced Logia users often have strong Armament Haki');
      }
    }

    // Zoan validation
    if (fruit.type?.includes('Zoan')) {
      if (stats?.strength?.tier && stats.strength.tier < 3) {
        result.suggestions.push('Zoan users typically gain enhanced physical abilities');
      }
      if (stats?.endurance?.tier && stats.endurance.tier < 3) {
        result.suggestions.push('Zoan users typically have enhanced recovery and durability');
      }
    }

    // Mythical Zoan validation
    if (fruit.type === 'Mythical Zoan') {
      if (character.bounty && character.bounty < 500000000) {
        result.warnings.push('Mythical Zoan users typically have very high bounties (500M+ Berry)');
      }
      if (character.haki?.conquerors?.level === 0) {
        result.suggestions.push('Mythical Zoan users often possess Conqueror\'s Haki');
      }
    }

    // Awakening validation
    if (fruit.awakened) {
      const avgStatTier = stats ? Object.values(stats).reduce((sum, stat) => {
        return sum + (stat && typeof stat === 'object' && 'tier' in stat ? stat.tier : 0);
      }, 0) / 6 : 0;

      if (avgStatTier < 5) {
        result.errors.push('Devil Fruit awakening requires exceptional mastery (average stat tier 5+)');
      }
      if (character.bounty && character.bounty < 1000000000) {
        result.warnings.push('Awakened Devil Fruit users typically have bounties over 1 billion Berry');
      }
    }
  },

  /**
   * Validate Haki progression and logic
   */
  validateHakiProgression(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.haki) return;

    const haki = character.haki;
    const stats = character.stats;

    // Conqueror's Haki validation
    if (haki.conquerors && haki.conquerors.level > 0) {
      if (character.willOfD !== true && Math.random() > 0.7) {
        result.suggestions.push('Conqueror\'s Haki users often carry the Will of D.');
      }
      if (character.bounty && character.bounty < 100000000) {
        result.warnings.push('Conqueror\'s Haki users typically have significant bounties (100M+ Berry)');
      }
      if (stats?.battleIQ?.tier && stats.battleIQ.tier < 4) {
        result.suggestions.push('Conqueror\'s Haki users typically have high Battle IQ');
      }
    }

    // Advanced Haki validation
    if (haki.observation.level >= 4 || haki.armament.level >= 4) {
      if (character.allegiance?.name === 'Marine' && character.bounty && character.bounty > 0) {
        result.errors.push('Marines cannot have bounties - they issue bounties to pirates');
      }
    }

    // Haki progression logic
    if (haki.conquerors && haki.conquerors.level > haki.observation.level + 2) {
      result.warnings.push('Conqueror\'s Haki mastery typically develops alongside Observation Haki');
    }
  },

  /**
   * Validate power scaling consistency
   */
  validatePowerScaling(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.stats || !character.bounty) return;

    const avgStatTier = Object.values(character.stats).reduce((sum, stat) => {
      return sum + (stat && typeof stat === 'object' && 'tier' in stat ? stat.tier : 0);
    }, 0) / 6;

    // Bounty vs stats correlation
    const expectedBountyRanges = {
      1: [0, 10000000], // 0-10M
      2: [5000000, 50000000], // 5-50M
      3: [30000000, 100000000], // 30-100M
      4: [80000000, 300000000], // 80-300M
      5: [200000000, 800000000], // 200-800M
      6: [500000000, 2000000000], // 500M-2B
      7: [1000000000, 5000000000] // 1-5B+
    };

    const tierRange = expectedBountyRanges[Math.round(avgStatTier) as keyof typeof expectedBountyRanges];
    if (tierRange && (character.bounty < tierRange[0] || character.bounty > tierRange[1])) {
      result.warnings.push(`Bounty ${character.bounty.toLocaleString()} Berry seems inconsistent with average stat tier ${avgStatTier.toFixed(1)}`);
    }

    // High-tier character validation
    if (avgStatTier >= 6) {
      if (!character.haki?.conquerors || character.haki.conquerors.level < 3) {
        result.suggestions.push('God-tier characters (Tier 6+) typically possess advanced Conqueror\'s Haki');
      }
      if (!character.devilFruit?.hasFruit && Math.random() > 0.6) {
        result.suggestions.push('Consider adding a powerful Devil Fruit for god-tier character');
      }
    }
  },

  /**
   * Validate allegiance logic
   */
  validateAllegianceLogic(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.allegiance) return;

    const allegiance = character.allegiance.name;

    switch (allegiance) {
      case 'Marine':
        if (character.bounty && character.bounty > 0) {
          result.errors.push('Marines cannot have bounties - they issue bounties to criminals');
        }
        if (character.goal?.name?.includes('Pirate King')) {
          result.errors.push('Marines cannot aspire to become Pirate King');
        }
        break;

      case 'Revolutionary Army':
        if (character.goal?.name?.includes('Marine') && !character.goal.name.includes('overthrow')) {
          result.warnings.push('Revolutionary Army members typically oppose the Marines');
        }
        break;

      case 'Pirate':
        if (character.bounty === 0) {
          result.suggestions.push('Pirates typically have bounties unless they\'re very new or inactive');
        }
        break;

      case 'Yonko Officer':
        if (character.bounty && character.bounty < 300000000) {
          result.warnings.push('Yonko officers typically have bounties over 300M Berry');
        }
        if (!character.haki?.armament || character.haki.armament.level < 3) {
          result.suggestions.push('Yonko officers typically have strong Armament Haki');
        }
        break;
    }
  },

  /**
   * Validate geographical and cultural logic
   */
  validateGeographicalLogic(character: Partial<OnePieceCharacter>, result: any): void {
    if (!character.birthplace) return;

    const birthplace = character.birthplace.name;
    const allegiance = character.allegiance?.name;

    // East Blue validation
    if (birthplace === 'East Blue') {
      if (character.bounty && character.bounty > 100000000 && allegiance === 'Pirate') {
        result.suggestions.push('East Blue is known as the weakest sea - high bounties are rare there');
      }
    }

    // New World validation
    if (birthplace === 'New World') {
      if (character.bounty && character.bounty < 100000000 && allegiance === 'Pirate') {
        result.warnings.push('New World pirates typically have bounties over 100M Berry');
      }
      if (!character.haki?.observation || character.haki.observation.level < 2) {
        result.suggestions.push('New World survival typically requires at least basic Haki');
      }
    }

    // Wano validation
    if (birthplace === 'Wano Country') {
      if (character.fightingStyle?.name && !character.fightingStyle.name.includes('Sword')) {
        result.suggestions.push('Wano natives often practice swordsmanship');
      }
    }
  }
};

/**
 * Global error handler setup with One Piece specific handling
 */
export function setupGlobalErrorHandling(): void {
  // Register recovery strategies
  ErrorRecoverySystem.registerRecoveryStrategy('WheelConfigurationError', () => {
    console.info('Attempting to reload wheel configuration...');
    // Could trigger a wheel configuration reload
  });

  ErrorRecoverySystem.registerRecoveryStrategy('CharacterGenerationError', () => {
    console.info('Attempting to reset character generation state...');
    // Could clear character generation state
  });

  ErrorRecoverySystem.registerRecoveryStrategy('PerformanceError', () => {
    console.info('Attempting to reduce visual effects for better performance...');
    // Could reduce animation complexity
  });

  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    const error = new Error(`Unhandled Promise Rejection: ${event.reason}`);
    ErrorLogger.logError(error, { type: 'unhandled_promise_rejection', reason: event.reason });
    
    // Attempt recovery
    if (!ErrorRecoverySystem.attemptRecovery(error)) {
      // Show user-friendly error message
      console.error('An unexpected error occurred. Please refresh the page if issues persist.');
    }
    
    // Prevent default browser behavior for better UX
    event.preventDefault();
  });

  // Handle uncaught errors
  window.addEventListener('error', (event) => {
    const error = new Error(`Uncaught Error: ${event.message}`);
    ErrorLogger.logError(error, {
      type: 'uncaught_error',
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno
    });

    // Attempt recovery
    ErrorRecoverySystem.attemptRecovery(error);
  });

  // Handle resource loading errors
  window.addEventListener('error', (event) => {
    if (event.target && event.target !== window) {
      const error = new Error(`Resource loading error: ${(event.target as any).src || 'Unknown resource'}`);
      ErrorLogger.logError(error, { type: 'resource_error', target: event.target });
      
      // For resource errors, we might want to retry loading or use fallbacks
      if ((event.target as any).src) {
        console.warn(`Failed to load resource: ${(event.target as any).src}`);
      }
    }
  }, true);

  // Initialize performance monitoring
  GracefulDegradation.detectPerformanceLevel();
  
  // Set up performance monitoring interval
  setInterval(() => {
    const report = OnePiecePerformanceMonitor.getOnePiecePerformanceReport();
    
    // Log performance warnings if needed
    if (report.wheelSpins.average > 50) {
      console.warn('Wheel spin performance degraded:', report.wheelSpins);
      const perfError = new PerformanceError('Wheel spin performance degraded', 'wheel_spin', report.wheelSpins.average);
      ErrorRecoverySystem.attemptRecovery(perfError);
    }
    if (report.characterGeneration.average > 300) {
      console.warn('Character generation performance degraded:', report.characterGeneration);
      const perfError = new PerformanceError('Character generation performance degraded', 'character_generation', report.characterGeneration.average);
      ErrorRecoverySystem.attemptRecovery(perfError);
    }
    if (report.battleCalculations.average > 150) {
      console.warn('Battle calculation performance degraded:', report.battleCalculations);
      const perfError = new PerformanceError('Battle calculation performance degraded', 'battle_calculation', report.battleCalculations.average);
      ErrorRecoverySystem.attemptRecovery(perfError);
    }
  }, 30000); // Check every 30 seconds

  // Set up memory usage monitoring
  if ('memory' in performance) {
    setInterval(() => {
      const memory = (performance as any).memory;
      if (memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
        console.warn('High memory usage detected, consider clearing caches');
        // Clear memory pools if available
        console.warn('High memory usage detected, consider refreshing the page');
      }
    }, 60000); // Check every minute
  }

  console.info('One Piece Spinverse error handling system initialized');
}