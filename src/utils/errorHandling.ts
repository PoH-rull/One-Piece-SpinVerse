// Comprehensive error handling for One Piece Spinverse

import { WheelItem, OnePieceCharacter, RarityTier } from '../types/core';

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
 * Performance monitoring with One Piece specific metrics
 */
export class OnePiecePerformanceMonitor extends PerformanceMonitor {
  private static wheelSpinTimes: number[] = [];
  private static characterGenerationTimes: number[] = [];
  private static battleCalculationTimes: number[] = [];

  /**
   * Monitor wheel spinning performance
   */
  static monitorWheelSpin(duration: number): void {
    this.wheelSpinTimes.push(duration);
    if (this.wheelSpinTimes.length > 50) {
      this.wheelSpinTimes.shift();
    }

    if (duration > 100) { // Wheel spins should complete within 100ms
      const error = new PerformanceError(
        `Wheel spin took ${duration.toFixed(2)}ms, exceeding acceptable limit`,
        'wheel_spin',
        duration
      );
      ErrorLogger.logError(error);
    }
  }

  /**
   * Monitor character generation performance
   */
  static monitorCharacterGeneration(duration: number): void {
    this.characterGenerationTimes.push(duration);
    if (this.characterGenerationTimes.length > 20) {
      this.characterGenerationTimes.shift();
    }

    if (duration > 500) { // Character generation should complete within 500ms
      const error = new PerformanceError(
        `Character generation took ${duration.toFixed(2)}ms, exceeding acceptable limit`,
        'character_generation',
        duration
      );
      ErrorLogger.logError(error);
    }
  }

  /**
   * Monitor battle calculation performance
   */
  static monitorBattleCalculation(duration: number): void {
    this.battleCalculationTimes.push(duration);
    if (this.battleCalculationTimes.length > 30) {
      this.battleCalculationTimes.shift();
    }

    if (duration > 200) { // Battle calculations should complete within 200ms
      const error = new PerformanceError(
        `Battle calculation took ${duration.toFixed(2)}ms, exceeding acceptable limit`,
        'battle_calculation',
        duration
      );
      ErrorLogger.logError(error);
    }
  }

  /**
   * Get One Piece specific performance report
   */
  static getOnePiecePerformanceReport(): {
    wheelSpins: { average: number; samples: number };
    characterGeneration: { average: number; samples: number };
    battleCalculations: { average: number; samples: number };
  } {
    const avgWheelSpin = this.wheelSpinTimes.length > 0 
      ? this.wheelSpinTimes.reduce((sum, time) => sum + time, 0) / this.wheelSpinTimes.length 
      : 0;

    const avgCharacterGen = this.characterGenerationTimes.length > 0
      ? this.characterGenerationTimes.reduce((sum, time) => sum + time, 0) / this.characterGenerationTimes.length
      : 0;

    const avgBattleCalc = this.battleCalculationTimes.length > 0
      ? this.battleCalculationTimes.reduce((sum, time) => sum + time, 0) / this.battleCalculationTimes.length
      : 0;

    return {
      wheelSpins: { average: avgWheelSpin, samples: this.wheelSpinTimes.length },
      characterGeneration: { average: avgCharacterGen, samples: this.characterGenerationTimes.length },
      battleCalculations: { average: avgBattleCalc, samples: this.battleCalculationTimes.length }
    };
  }
}

/**
 * Graceful degradation for low-performance devices
 */
export class GracefulDegradation {
  private static performanceLevel: 'high' | 'medium' | 'low' = 'high';
  private static frameDropCount = 0;

  /**
   * Detect device performance level
   */
  static detectPerformanceLevel(): 'high' | 'medium' | 'low' {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    
    // Check for WebGL support
    if (!gl) {
      this.performanceLevel = 'low';
      return 'low';
    }

    // Check device memory (if available)
    const deviceMemory = (navigator as any).deviceMemory;
    if (deviceMemory && deviceMemory < 4) {
      this.performanceLevel = 'medium';
      return 'medium';
    }

    // Check hardware concurrency
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
      this.performanceLevel = 'medium';
      return 'medium';
    }

    return 'high';
  }

  /**
   * Adjust effects based on performance level
   */
  static getOptimizedEffectSettings(): {
    particleCount: number;
    animationDuration: number;
    enableGlow: boolean;
    enableLightning: boolean;
    maxSimultaneousEffects: number;
  } {
    const settings = {
      high: {
        particleCount: 30,
        animationDuration: 2000,
        enableGlow: true,
        enableLightning: true,
        maxSimultaneousEffects: 5
      },
      medium: {
        particleCount: 15,
        animationDuration: 1500,
        enableGlow: true,
        enableLightning: false,
        maxSimultaneousEffects: 3
      },
      low: {
        particleCount: 5,
        animationDuration: 1000,
        enableGlow: false,
        enableLightning: false,
        maxSimultaneousEffects: 1
      }
    };

    return settings[this.performanceLevel];
  }

  /**
   * Monitor frame drops and adjust performance level
   */
  static monitorFrameRate(frameTime: number): void {
    if (frameTime > 20) { // Dropped below 50fps
      this.frameDropCount++;
      
      if (this.frameDropCount > 10 && this.performanceLevel === 'high') {
        this.performanceLevel = 'medium';
        console.warn('Performance degraded to medium level due to frame drops');
      } else if (this.frameDropCount > 20 && this.performanceLevel === 'medium') {
        this.performanceLevel = 'low';
        console.warn('Performance degraded to low level due to frame drops');
      }
    } else {
      // Reset frame drop count on good performance
      this.frameDropCount = Math.max(0, this.frameDropCount - 1);
    }
  }
}

/**
 * Global error handler setup with One Piece specific handling
 */
export function setupGlobalErrorHandling(): void {
  // Handle unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    ErrorLogger.logError(
      new Error(`Unhandled Promise Rejection: ${event.reason}`),
      { type: 'unhandled_promise_rejection', reason: event.reason }
    );
    
    // Prevent default browser behavior for better UX
    event.preventDefault();
  });

  // Handle uncaught errors
  window.addEventListener('error', (event) => {
    ErrorLogger.logError(
      new Error(`Uncaught Error: ${event.message}`),
      {
        type: 'uncaught_error',
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      }
    );
  });

  // Handle resource loading errors
  window.addEventListener('error', (event) => {
    if (event.target && event.target !== window) {
      ErrorLogger.logError(
        new Error(`Resource loading error: ${(event.target as any).src || 'Unknown resource'}`),
        { type: 'resource_error', target: event.target }
      );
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
    }
    if (report.characterGeneration.average > 300) {
      console.warn('Character generation performance degraded:', report.characterGeneration);
    }
    if (report.battleCalculations.average > 150) {
      console.warn('Battle calculation performance degraded:', report.battleCalculations);
    }
  }, 30000); // Check every 30 seconds
}