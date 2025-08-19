// Performance optimization utilities for One Piece Spinverse

import { WheelItem } from '../types/core';

/**
 * Debounce function to limit function calls
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function to limit function calls to once per interval
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * RequestAnimationFrame-based throttle for smooth animations
 */
export function rafThrottle<T extends (...args: any[]) => any>(
  func: T
): (...args: Parameters<T>) => void {
  let rafId: number | null = null;
  return (...args: Parameters<T>) => {
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        func(...args);
        rafId = null;
      });
    }
  };
}

/**
 * Memoization utility for expensive calculations
 */
export function memoize<T extends (...args: any[]) => any>(
  func: T,
  getKey?: (...args: Parameters<T>) => string
): T {
  const cache = new Map<string, ReturnType<T>>();
  
  return ((...args: Parameters<T>) => {
    const key = getKey ? getKey(...args) : JSON.stringify(args);
    
    if (cache.has(key)) {
      return cache.get(key)!;
    }
    
    const result = func(...args);
    cache.set(key, result);
    return result;
  }) as T;
}

/**
 * Canvas optimization utilities
 */
export class CanvasOptimizer {
  private static devicePixelRatio = window.devicePixelRatio || 1;
  
  /**
   * Optimize canvas for high DPI displays
   */
  static optimizeCanvas(canvas: HTMLCanvasElement, width: number, height: number): CanvasRenderingContext2D | null {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    
    // Set actual size in memory (scaled to account for extra pixel density)
    const scaledWidth = width * this.devicePixelRatio;
    const scaledHeight = height * this.devicePixelRatio;
    
    canvas.width = scaledWidth;
    canvas.height = scaledHeight;
    
    // Scale the canvas back down using CSS
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    
    // Scale the drawing context so everything draws at the correct size
    ctx.scale(this.devicePixelRatio, this.devicePixelRatio);
    
    // Enable image smoothing for better quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    
    return ctx;
  }
  
  /**
   * Clear canvas efficiently
   */
  static clearCanvas(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    ctx.clearRect(0, 0, width, height);
  }
  
  /**
   * Batch canvas operations for better performance
   */
  static batchCanvasOperations(ctx: CanvasRenderingContext2D, operations: (() => void)[]): void {
    ctx.save();
    operations.forEach(operation => operation());
    ctx.restore();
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
 * Performance monitoring utilities
 */
export class PerformanceMonitor {
  private static measurements = new Map<string, number[]>();
  
  /**
   * Start measuring performance for a given operation
   */
  static startMeasurement(name: string): () => number {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      
      if (!this.measurements.has(name)) {
        this.measurements.set(name, []);
      }
      
      const measurements = this.measurements.get(name)!;
      measurements.push(duration);
      
      // Keep only last 100 measurements
      if (measurements.length > 100) {
        measurements.shift();
      }
      
      return duration;
    };
  }
  
  /**
   * Get average performance for an operation
   */
  static getAveragePerformance(name: string): number {
    const measurements = this.measurements.get(name);
    if (!measurements || measurements.length === 0) return 0;
    
    return measurements.reduce((sum, time) => sum + time, 0) / measurements.length;
  }
  
  /**
   * Check if performance is within acceptable limits (60fps = ~16.67ms per frame)
   */
  static isPerformanceAcceptable(name: string, maxTime: number = 16.67): boolean {
    const avgTime = this.getAveragePerformance(name);
    return avgTime <= maxTime;
  }
  
  /**
   * Get performance report
   */
  static getPerformanceReport(): Record<string, { average: number; acceptable: boolean; sampleCount: number }> {
    const report: Record<string, { average: number; acceptable: boolean; sampleCount: number }> = {};
    
    this.measurements.forEach((measurements, name) => {
      const average = this.getAveragePerformance(name);
      report[name] = {
        average,
        acceptable: this.isPerformanceAcceptable(name),
        sampleCount: measurements.length
      };
    });
    
    return report;
  }
}

/**
 * Memory optimization utilities
 */
export class MemoryOptimizer {
  private static objectPools = new Map<string, any[]>();
  
  /**
   * Create an object pool for reusing objects
   */
  static createPool<T>(name: string, factory: () => T, initialSize: number = 10): void {
    const pool: T[] = [];
    for (let i = 0; i < initialSize; i++) {
      pool.push(factory());
    }
    this.objectPools.set(name, pool);
  }
  
  /**
   * Get an object from the pool
   */
  static getFromPool<T>(name: string, factory: () => T): T {
    const pool = this.objectPools.get(name);
    if (pool && pool.length > 0) {
      return pool.pop() as T;
    }
    return factory();
  }
  
  /**
   * Return an object to the pool
   */
  static returnToPool<T>(name: string, obj: T): void {
    const pool = this.objectPools.get(name);
    if (pool) {
      pool.push(obj);
      // Limit pool size to prevent memory leaks
      if (pool.length > 50) {
        pool.shift();
      }
    }
  }
  
  /**
   * Clear all object pools
   */
  static clearPools(): void {
    this.objectPools.clear();
  }
}

/**
 * Advanced animation optimization for 60fps performance
 */
export class AnimationOptimizer {
  private static animationFrameId: number | null = null;
  private static pendingAnimations = new Set<() => void>();
  private static isAnimating = false;
  private static frameTimeHistory: number[] = [];
  private static performanceLevel: 'high' | 'medium' | 'low' = 'high';

  /**
   * Batch animations to run in a single frame
   */
  static batchAnimation(animation: () => void): void {
    this.pendingAnimations.add(animation);
    
    if (!this.isAnimating) {
      this.isAnimating = true;
      this.animationFrameId = requestAnimationFrame(() => {
        this.executeBatchedAnimations();
      });
    }
  }

  private static executeBatchedAnimations(): void {
    const startTime = performance.now();
    const maxFrameTime = this.getFrameBudget();
    
    this.pendingAnimations.forEach(animation => {
      if (performance.now() - startTime <= maxFrameTime * 0.8) {
        try {
          animation();
          this.pendingAnimations.delete(animation);
        } catch (error) {
          console.error('Animation error:', error);
          this.pendingAnimations.delete(animation);
        }
      }
    });

    const frameTime = performance.now() - startTime;
    this.recordFrameTime(frameTime);

    if (this.pendingAnimations.size > 0) {
      // Continue with remaining animations in next frame
      this.animationFrameId = requestAnimationFrame(() => {
        this.executeBatchedAnimations();
      });
    } else {
      this.isAnimating = false;
      this.animationFrameId = null;
    }
  }

  /**
   * Record frame time and adjust performance level
   */
  private static recordFrameTime(frameTime: number): void {
    this.frameTimeHistory.push(frameTime);
    if (this.frameTimeHistory.length > 60) { // Keep last 60 frames
      this.frameTimeHistory.shift();
    }

    // Adjust performance level based on frame times
    const avgFrameTime = this.frameTimeHistory.reduce((sum, time) => sum + time, 0) / this.frameTimeHistory.length;
    
    if (avgFrameTime > 20 && this.performanceLevel === 'high') {
      this.performanceLevel = 'medium';
      console.warn('Animation performance degraded to medium level');
    } else if (avgFrameTime > 33 && this.performanceLevel === 'medium') {
      this.performanceLevel = 'low';
      console.warn('Animation performance degraded to low level');
    } else if (avgFrameTime < 16 && this.performanceLevel !== 'high') {
      this.performanceLevel = 'high';
      console.info('Animation performance improved to high level');
    }
  }

  /**
   * Get frame budget based on performance level
   */
  private static getFrameBudget(): number {
    switch (this.performanceLevel) {
      case 'high': return 16.67; // 60fps
      case 'medium': return 33.33; // 30fps
      case 'low': return 50; // 20fps
      default: return 16.67;
    }
  }

  /**
   * Get current performance level
   */
  static getPerformanceLevel(): 'high' | 'medium' | 'low' {
    return this.performanceLevel;
  }

  /**
   * Cancel all pending animations
   */
  static cancelAnimations(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.pendingAnimations.clear();
    this.isAnimating = false;
  }

  /**
   * Optimized easing functions for smooth animations
   */
  static easing = {
    easeOutCubic: (t: number) => 1 - Math.pow(1 - t, 3),
    easeInOutCubic: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    easeOutElastic: (t: number) => {
      const c4 = (2 * Math.PI) / 3;
      return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    },
    onePieceSpinEasing: (t: number) => {
      // Custom easing for One Piece wheel spinning
      if (t < 0.7) {
        return 0.5 * t / 0.7; // Slow start
      } else {
        const remaining = (t - 0.7) / 0.3;
        return 0.5 + 0.5 * (1 - Math.pow(1 - remaining, 4)); // Dramatic slowdown
      }
    },
    // Performance-optimized easing for low-end devices
    linearOptimized: (t: number) => t,
    easeOutQuad: (t: number) => 1 - (1 - t) * (1 - t),
    easeInOutQuad: (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
  };

  /**
   * Get optimized easing function based on performance level
   */
  static getOptimizedEasing(preferredEasing: keyof typeof AnimationOptimizer.easing): (t: number) => number {
    if (this.performanceLevel === 'low') {
      return this.easing.linearOptimized;
    } else if (this.performanceLevel === 'medium') {
      return this.easing.easeOutQuad;
    }
    return this.easing[preferredEasing];
  }
}

/**
 * One Piece visual effects optimization
 */
export class OnePieceEffectsOptimizer {
  private static particlePool: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
    color: string;
    type: string;
  }> = [];

  /**
   * Create optimized particle system for rare outcomes
   */
  static createParticleEffect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    rarity: string,
    count: number = 20
  ): void {
    const colors = this.getRarityEffectColors(rarity);
    const particles = [];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 3;
      
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 60, // 1 second at 60fps
        maxLife: 60,
        size: 2 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: rarity
      });
    }

    this.animateParticles(ctx, particles);
  }

  private static getRarityEffectColors(rarity: string): string[] {
    const colorMap: Record<string, string[]> = {
      common: ['#B0B0B0', '#D0D0D0'],
      uncommon: ['#4CAF50', '#66BB6A'],
      rare: ['#2196F3', '#42A5F5'],
      very_rare: ['#9C27B0', '#BA68C8'],
      epic: ['#FF9800', '#FFB74D', '#FFA726'],
      legendary: ['#F44336', '#EF5350', '#FF6B6B', '#FFD700'],
      mythic: ['#FFD700', '#FFF176', '#FFEB3B', '#FF6F00', '#E65100']
    };
    return colorMap[rarity] || colorMap.common;
  }

  private static animateParticles(
    ctx: CanvasRenderingContext2D,
    particles: Array<any>
  ): void {
    const animate = () => {
      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1; // Gravity
        particle.life--;

        const alpha = particle.life / particle.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (particle.life <= 0) {
          particles.splice(index, 1);
        }
      });

      if (particles.length > 0) {
        AnimationOptimizer.batchAnimation(animate);
      }
    };

    AnimationOptimizer.batchAnimation(animate);
  }

  /**
   * Optimized lightning effect for legendary outcomes
   */
  static createLightningEffect(
    ctx: CanvasRenderingContext2D,
    centerX: number,
    centerY: number,
    radius: number
  ): void {
    const branches = 8;
    const segments = 12;
    
    for (let b = 0; b < branches; b++) {
      const angle = (Math.PI * 2 * b) / branches;
      let x = centerX;
      let y = centerY;
      
      ctx.save();
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#FFD700';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(x, y);
      
      for (let s = 0; s < segments; s++) {
        const segmentLength = radius / segments;
        const deviation = (Math.random() - 0.5) * 20;
        
        x += Math.cos(angle) * segmentLength + deviation;
        y += Math.sin(angle) * segmentLength + deviation;
        
        ctx.lineTo(x, y);
      }
      
      ctx.stroke();
      ctx.restore();
    }
  }

  /**
   * Optimized glow effect for mythic outcomes
   */
  static createGlowEffect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    intensity: number = 1
  ): void {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(255, 215, 0, ${0.8 * intensity})`);
    gradient.addColorStop(0.5, `rgba(255, 215, 0, ${0.4 * intensity})`);
    gradient.addColorStop(1, `rgba(255, 215, 0, 0)`);
    
    ctx.save();
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Optimized wheel item processing with enhanced One Piece effects
 */
export const optimizedWheelOperations = {
  /**
   * Memoized slice calculation with enhanced precision
   */
  calculateSlices: memoize((items: WheelItem[]) => {
    let currentAngle = 0;
    const slices = [];
    const totalProbability = items.reduce((sum, item) => sum + item.probability, 0);

    for (const item of items) {
      const normalizedProbability = item.probability / totalProbability;
      const sliceAngle = normalizedProbability * 2 * Math.PI;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sliceAngle;
      const centerAngle = startAngle + sliceAngle / 2;

      slices.push({
        item,
        startAngle,
        endAngle,
        centerAngle,
        normalizedProbability
      });

      currentAngle = endAngle;
    }

    return slices;
  }, (items) => items.map(i => `${i.name}-${i.probability}-${i.rarity}`).join(',')),

  /**
   * Enhanced rarity color calculation with gradients
   */
  getRarityColor: memoize((rarity: string) => {
    const colors: Record<string, { primary: string; secondary: string; glow: string }> = {
      common: { primary: '#8B8B8B', secondary: '#A0A0A0', glow: '#B0B0B0' },
      uncommon: { primary: '#4CAF50', secondary: '#66BB6A', glow: '#81C784' },
      rare: { primary: '#2196F3', secondary: '#42A5F5', glow: '#64B5F6' },
      very_rare: { primary: '#9C27B0', secondary: '#BA68C8', glow: '#CE93D8' },
      epic: { primary: '#FF9800', secondary: '#FFB74D', glow: '#FFCC02' },
      legendary: { primary: '#F44336', secondary: '#EF5350', glow: '#FF6B6B' },
      mythic: { primary: '#FFD700', secondary: '#FFF176', glow: '#FFEB3B' }
    };
    return colors[rarity] || colors.common;
  }),

  /**
   * Optimized wheel rendering with One Piece effects
   */
  renderWheelSlice: (
    ctx: CanvasRenderingContext2D,
    slice: any,
    centerX: number,
    centerY: number,
    radius: number,
    isHighlighted: boolean = false
  ) => {
    const colors = optimizedWheelOperations.getRarityColor(slice.item.rarity);
    
    ctx.save();
    
    // Create gradient for slice
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    gradient.addColorStop(0, colors.secondary);
    gradient.addColorStop(1, colors.primary);
    
    // Draw slice
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, slice.startAngle, slice.endAngle);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Add glow effect for rare items or when highlighted
    if (isHighlighted || ['epic', 'legendary', 'mythic'].includes(slice.item.rarity)) {
      ctx.shadowColor = colors.glow;
      ctx.shadowBlur = isHighlighted ? 20 : 10;
      ctx.stroke();
    }
    
    // Draw border
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.restore();
  },

  /**
   * Throttled render function with frame timing
   */
  throttledRender: rafThrottle((renderFunction: () => void) => {
    const startTime = performance.now();
    renderFunction();
    const endTime = performance.now();
    
    // Monitor performance
    PerformanceMonitor.startMeasurement('wheel_render')();
    
    if (endTime - startTime > 16.67) {
      console.warn(`Wheel render took ${(endTime - startTime).toFixed(2)}ms, exceeding 60fps budget`);
    }
  }),

  /**
   * Optimized text rendering for wheel labels
   */
  renderWheelText: memoize((
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    angle: number,
    fontSize: number = 14
  ) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${fontSize}px 'Pirate Font', Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.strokeText(text, 0, 0);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  }, (ctx, text, x, y, angle, fontSize) => `${text}-${x}-${y}-${angle}-${fontSize}`)
};
/**
 * 
Performance monitoring with One Piece specific metrics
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
      console.warn(`Wheel spin took ${duration.toFixed(2)}ms, exceeding acceptable limit`);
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
      console.warn(`Character generation took ${duration.toFixed(2)}ms, exceeding acceptable limit`);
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
      console.warn(`Battle calculation took ${duration.toFixed(2)}ms, exceeding acceptable limit`);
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