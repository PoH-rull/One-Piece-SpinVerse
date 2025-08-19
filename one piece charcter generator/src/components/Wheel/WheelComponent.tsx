import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { WheelItem, WheelCategory, RarityTier } from '../../types/core';
import { selectRandomOutcome, applyLuckModifier, getLuckModifierVisualEffects } from '../../utils/probabilityEngine';
import { useLuckModifier } from '../../contexts/LuckModifierContext';
import VisualEffects from '../UI/VisualEffects';
import { soundEffects } from '../../utils/soundEffects';
import { CanvasOptimizer, PerformanceMonitor, optimizedWheelOperations } from '../../utils/performanceOptimization';
import { WheelValidator, ErrorLogger, safeExecute, checkPerformance } from '../../utils/errorHandling';
import LoadingStates from '../UI/LoadingStates';
import { Tooltip } from '../UI/HelpSystem';
import styles from './WheelComponent.module.scss';

export interface WheelProps {
  items: WheelItem[];
  onSpinComplete?: (result: WheelItem) => void;
  luckModifier?: number;
  isSpinning?: boolean;
  wheelId: string;
  category: WheelCategory;
  hasSubwheel?: boolean;
  size?: number;
  onSpinStart?: () => void;
}

interface WheelSlice {
  item: WheelItem;
  startAngle: number;
  endAngle: number;
  centerAngle: number;
}

const WheelComponent: React.FC<WheelProps> = ({
  items,
  onSpinComplete,
  luckModifier,
  isSpinning = false,
  wheelId,
  category,
  hasSubwheel = false,
  size = 300,
  onSpinStart
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [slices, setSlices] = useState<WheelSlice[]>([]);
  const [selectedSlice, setSelectedSlice] = useState<WheelSlice | null>(null);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [internalSpinning, setInternalSpinning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controls = useAnimation();
  
  // Use luck modifier from context if not provided as prop
  const { currentLuckModifier, isLuckActive } = useLuckModifier();
  const effectiveLuckModifier = luckModifier ?? currentLuckModifier.multiplier;
  const visualEffects = getLuckModifierVisualEffects(effectiveLuckModifier);

  // Validate wheel configuration on mount and when items change
  useEffect(() => {
    const validateWheel = () => {
      try {
        if (items && items.length > 0) {
          WheelValidator.validateProbabilityDistribution(items, wheelId);
          setError(null);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown wheel configuration error';
        setError(errorMessage);
        ErrorLogger.logError(err as Error, { wheelId, items });
      }
    };

    validateWheel();
  }, [items, wheelId]);

  // Calculate wheel slices using optimized function
  const calculateSlices = useCallback((wheelItems: WheelItem[]): WheelSlice[] => {
    const endMeasurement = PerformanceMonitor.startMeasurement('calculateSlices');
    
    const result = safeExecute(
      () => optimizedWheelOperations.calculateSlices(wheelItems),
      [],
      { wheelId, itemCount: wheelItems.length }
    );
    
    const duration = endMeasurement();
    checkPerformance('calculateSlices', duration, 5); // 5ms limit for slice calculation
    
    return result;
  }, [wheelId]);

  // Get rarity-based color using optimized function
  const getRarityColor = useCallback((rarity: string): string => {
    return optimizedWheelOperations.getRarityColor(rarity);
  }, []);

  // Get darker shade for slice borders
  const getDarkerColor = useCallback((color: string): string => {
    // Convert hex to RGB, darken by 20%, convert back to hex
    const hex = color.replace('#', '');
    const r = Math.max(0, parseInt(hex.substring(0, 2), 16) - 50);
    const g = Math.max(0, parseInt(hex.substring(2, 4), 16) - 50);
    const b = Math.max(0, parseInt(hex.substring(4, 6), 16) - 50);
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }, []);

  // Calculate the angle where the wheel should stop based on selected result
  const calculateStopAngle = useCallback((targetSlice: WheelSlice): number => {
    // We want the pointer (at top, 0 degrees) to point to the center of the target slice
    // The pointer is at 0 degrees (top), so we need to rotate the wheel so that
    // the target slice's center is at 0 degrees (accounting for current rotation)
    const targetAngle = targetSlice.centerAngle;
    
    // Calculate how much we need to rotate to get the target slice to the top
    // We add extra rotations (3-5 full rotations) for dramatic effect
    const extraRotations = 3 + Math.random() * 2; // 3-5 full rotations
    const fullRotations = extraRotations * 2 * Math.PI;
    
    // The final angle should position the target slice at the top (0 degrees)
    // Since we're rotating the wheel, we need to rotate by the negative of the target angle
    const finalAngle = fullRotations - targetAngle;
    
    return finalAngle;
  }, []);

  // Spin the wheel with animation and error handling
  const spinWheel = useCallback(async () => {
    if (internalSpinning || items.length === 0 || error) return;

    const endMeasurement = PerformanceMonitor.startMeasurement('wheelSpin');
    
    try {
      setInternalSpinning(true);
      setSelectedSlice(null);
      setIsLoading(true);
      
      if (onSpinStart) {
        onSpinStart();
      }

      // Play wheel spinning sound
      safeExecute(() => soundEffects.playWheelSpin(), undefined, { wheelId, stage: 'sound_effect' });

      // Apply luck modifier to items with validation
      const modifiedItems = safeExecute(
        () => applyLuckModifier(items, effectiveLuckModifier),
        items,
        { wheelId, luckModifier: effectiveLuckModifier }
      );
      
      // Select the result based on probability
      const selectedResult = safeExecute(
        () => selectRandomOutcome(modifiedItems),
        items[0], // Fallback to first item
        { wheelId, modifiedItems }
      );
      
      // Find the corresponding slice
      const targetSlice = slices.find(slice => slice.item.name === selectedResult.name);
      if (!targetSlice) {
        throw new Error(`Target slice not found for result: ${selectedResult.name}`);
      }

      // Calculate the stop angle
      const stopAngle = calculateStopAngle(targetSlice);
      const finalRotation = currentRotation + stopAngle;

      setIsLoading(false);

      // Animate the wheel spinning
      await controls.start({
        rotate: finalRotation,
        transition: {
          duration: 2 + Math.random() * 2, // 2-4 seconds as per requirements
          ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for gradual deceleration
          type: "tween"
        }
      });

      // Update state after animation completes
      setCurrentRotation(finalRotation % (2 * Math.PI));
      setSelectedSlice(targetSlice);
      setInternalSpinning(false);

      // Play rarity-based sound effect
      safeExecute(
        () => soundEffects.playRaritySound(selectedResult.rarity),
        undefined,
        { wheelId, rarity: selectedResult.rarity }
      );

      // Play special sounds for specific categories
      if (category === WheelCategory.DEVIL_FRUIT_TYPE && selectedResult.name !== 'No Devil Fruit') {
        setTimeout(() => {
          safeExecute(
            () => soundEffects.playDevilFruitSound(selectedResult.name),
            undefined,
            { wheelId, fruitName: selectedResult.name }
          );
        }, 500);
      }

      if (category === WheelCategory.HAKI && selectedResult.name.includes('Conqueror')) {
        setTimeout(() => {
          safeExecute(
            () => soundEffects.playHakiSound('Conquerors'),
            undefined,
            { wheelId, hakiType: 'Conquerors' }
          );
        }, 500);
      }

      // Call completion callback
      if (onSpinComplete) {
        onSpinComplete(selectedResult);
      }

      const duration = endMeasurement();
      checkPerformance('wheelSpin', duration, 5000); // 5 second limit for complete spin

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error during wheel spin';
      setError(errorMessage);
      setInternalSpinning(false);
      setIsLoading(false);
      ErrorLogger.logError(err as Error, { wheelId, category, stage: 'wheel_spin' });
      
      endMeasurement();
    }
  }, [internalSpinning, items, effectiveLuckModifier, slices, currentRotation, calculateStopAngle, controls, onSpinStart, onSpinComplete, category, error, wheelId]);

  // Render the wheel on canvas with optimization
  const renderWheel = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || slices.length === 0 || error) return;

    const endMeasurement = PerformanceMonitor.startMeasurement('wheelRender');

    try {
      const ctx = CanvasOptimizer.optimizeCanvas(canvas, size, size);
      if (!ctx) return;

      const centerX = size / 2;
      const centerY = size / 2;
      const radius = (size / 2) - 10; // Leave some margin

      // Clear canvas efficiently
      CanvasOptimizer.clearCanvas(ctx, size, size);

    // Draw wheel slices
    slices.forEach((slice) => {
      const { item, startAngle, endAngle } = slice;
      const isSelected = selectedSlice === slice && !internalSpinning;
      
      // Get colors
      const fillColor = getRarityColor(item.rarity);
      const strokeColor = getDarkerColor(fillColor);
      
      // Draw slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      
      // Fill with rarity color, add glow effect for selected slice
      if (isSelected) {
        // Add glow effect for selected slice
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 20;
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.shadowBlur = 0;
        
        // Add bright border for selected slice
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 4;
        ctx.stroke();
        
        // Add inner highlight
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius - 5, startAngle, endAngle);
        ctx.closePath();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = fillColor;
        ctx.fill();
        
        // Add border
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#333333';
    ctx.fill();
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Add text labels for slices (if slice is large enough)
    slices.forEach((slice) => {
      const { item, centerAngle, startAngle, endAngle } = slice;
      const sliceAngle = endAngle - startAngle;
      const isSelected = selectedSlice === slice && !internalSpinning;
      
      // Only show text if slice is large enough (more than 0.2 radians)
      if (sliceAngle > 0.2) {
        const textRadius = radius * 0.7;
        const textX = centerX + Math.cos(centerAngle - Math.PI / 2) * textRadius;
        const textY = centerY + Math.sin(centerAngle - Math.PI / 2) * textRadius;
        
        ctx.save();
        ctx.translate(textX, textY);
        ctx.rotate(centerAngle - Math.PI / 2);
        
        // Make selected text more prominent
        ctx.fillStyle = isSelected ? '#FFD700' : '#000000';
        ctx.font = isSelected ? 'bold 14px Arial' : 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Draw text with outline for better visibility
        ctx.strokeStyle = isSelected ? '#000000' : '#FFFFFF';
        ctx.lineWidth = isSelected ? 2 : 3;
        ctx.strokeText(item.name, 0, 0);
        ctx.fillText(item.name, 0, 0);
        
        ctx.restore();
      }
    });

      const duration = endMeasurement();
      checkPerformance('wheelRender', duration, 16.67); // 60fps target

    } catch (err) {
      ErrorLogger.logError(err as Error, { wheelId, stage: 'wheel_render' });
      endMeasurement();
    }
  }, [slices, selectedSlice, internalSpinning, size, getRarityColor, getDarkerColor, error, wheelId]);

  // Initialize slices when items change
  useEffect(() => {
    if (items && items.length > 0) {
      const calculatedSlices = calculateSlices(items);
      setSlices(calculatedSlices);
    }
  }, [items, calculateSlices]);

  // Render wheel when slices change using throttled render
  useEffect(() => {
    optimizedWheelOperations.throttledRender(renderWheel);
  }, [renderWheel]);

  // Handle spin button click
  const handleSpinClick = useCallback(() => {
    if (!internalSpinning && !isSpinning) {
      spinWheel();
    }
  }, [internalSpinning, isSpinning, spinWheel]);

  // Show error state if there's an error
  if (error) {
    return (
      <div className={`${styles.wheelComponent} ${styles.errorState}`} data-testid={`wheel-${wheelId}`}>
        <div className={styles.wheelHeader}>
          <h3>{category.replace('_', ' ').toUpperCase()} Wheel</h3>
        </div>
        <div className={styles.errorContainer}>
          <div className={styles.errorIcon}>⚠️</div>
          <div className={styles.errorMessage}>
            <strong>Wheel Configuration Error</strong>
            <p>{error}</p>
          </div>
          <button 
            className={styles.retryButton}
            onClick={() => setError(null)}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.wheelComponent} ${visualEffects.showEnhancedEffects ? styles.luckActive : ''}`} data-testid={`wheel-${wheelId}`}>
      <LoadingStates 
        isLoading={isLoading} 
        type="wheel" 
        size="small"
        message="Preparing wheel spin..."
      />
      
      <div className={styles.wheelHeader}>
        <Tooltip term={category === WheelCategory.DEVIL_FRUIT_TYPE ? 'Devil Fruit' : category === WheelCategory.HAKI ? 'Haki' : ''}>
          <h3>{category.replace('_', ' ').toUpperCase()} Wheel</h3>
        </Tooltip>
        <div className={styles.headerIndicators}>
          {hasSubwheel && <span className={styles.subwheelIndicator}>Has Subwheel</span>}
          {visualEffects.showEnhancedEffects && (
            <span className={styles.luckIndicator}>
              ✨ {currentLuckModifier.name} Active
            </span>
          )}
        </div>
      </div>
      
      <div className={`${styles.wheelContainer} ${visualEffects.showEnhancedEffects ? styles.wheelContainerEnhanced : ''}`}>
        <VisualEffects 
          rarity={selectedSlice?.item.rarity || RarityTier.COMMON} 
          isActive={internalSpinning && (selectedSlice?.item.rarity === RarityTier.EPIC || selectedSlice?.item.rarity === RarityTier.LEGENDARY || selectedSlice?.item.rarity === RarityTier.MYTHIC)} 
          effectType="wheel"
        >
          <motion.div
            animate={controls}
            style={{
              display: 'inline-block',
              transformOrigin: 'center center',
              filter: visualEffects.showEnhancedEffects ? `drop-shadow(0 0 ${visualEffects.glowIntensity * 20}px rgba(233, 69, 96, 0.6))` : 'none'
            }}
          >
            <canvas
              ref={canvasRef}
              width={size}
              height={size}
              style={{
                border: '2px solid #333',
                borderRadius: '50%',
                display: 'block'
              }}
              data-testid={`wheel-canvas-${wheelId}`}
            />
          </motion.div>
        </VisualEffects>
        
        {/* Pointer/indicator - stays fixed while wheel spins */}
        <div 
          className={styles.wheelPointer}
          style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '10px solid transparent',
            borderRight: '10px solid transparent',
            borderTop: '20px solid #FF0000',
            zIndex: 10,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
          }}
        />
      </div>
      
      <div className={styles.wheelControls}>
        <button
          onClick={handleSpinClick}
          disabled={internalSpinning || isSpinning}
          className={styles.spinButton}
          data-testid={`spin-button-${wheelId}`}
        >
          {internalSpinning || isSpinning ? 'Spinning...' : 'SPIN!'}
        </button>
      </div>
      
      {selectedSlice && !internalSpinning && (
        <VisualEffects 
          rarity={selectedSlice.item.rarity} 
          isActive={true} 
          effectType="result"
        >
          <div className={styles.wheelResult} data-testid={`wheel-result-${wheelId}`}>
            <div className={styles.resultItem}>
              <span className={styles.resultIcon}>{selectedSlice.item.icon}</span>
              <span className={styles.resultName}>{selectedSlice.item.name}</span>
              <span className={styles.resultRarity} style={{ color: getRarityColor(selectedSlice.item.rarity) }}>
                {selectedSlice.item.rarity.replace('_', ' ').toUpperCase()}
              </span>
              <span className={styles.resultProbability}>{selectedSlice.item.probability.toFixed(1)}%</span>
            </div>
          </div>
        </VisualEffects>
      )}
      
      <div className={styles.wheelInfo}>
        <p>Total Items: {items.length}</p>
        <p>Luck Modifier: {effectiveLuckModifier}x</p>
        {visualEffects.showEnhancedEffects && (
          <p className={styles.luckBoostInfo}>
            Higher rarities boosted by {((effectiveLuckModifier - 1) * 100).toFixed(0)}%
          </p>
        )}
        {(internalSpinning || isSpinning) && <p className={styles.spinningIndicator}>Spinning...</p>}
      </div>
    </div>
  );
};

export default WheelComponent;