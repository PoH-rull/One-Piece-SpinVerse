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
  autoSpin?: boolean;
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
  onSpinStart,
  autoSpin = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [slices, setSlices] = useState<WheelSlice[]>([]);
  const [selectedSlice, setSelectedSlice] = useState<WheelSlice | null>(null);
  const [currentRotation, setCurrentRotation] = useState(0); // In radians for internal calculations
  const [internalSpinning, setInternalSpinning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResultPopup, setShowResultPopup] = useState(false);
  const autoSpinTriggeredRef = useRef(false);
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
    const colorObj = optimizedWheelOperations.getRarityColor(rarity);
    return colorObj.primary;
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
    // The pointer is at the top (12 o'clock position)
    // Canvas angles start at 3 o'clock (0 radians) and go clockwise
    // To align the target slice center with the pointer, we need to calculate the rotation
    
    // Convert target angle to degrees and adjust for pointer position
    const targetAngleDegrees = (targetSlice.centerAngle * 180) / Math.PI;
    
    // Add extra rotations (3-5 full rotations) for dramatic effect
    const extraRotations = 3 + Math.random() * 2; // 3-5 full rotations
    const fullRotationsDegrees = extraRotations * 360;
    
    // Calculate rotation needed to bring target slice to top (90 degrees in canvas coordinates)
    // We want: currentRotation + finalAngle = position where target slice is at 90 degrees (top)
    const pointerPosition = 90; // Top of wheel in degrees
    const finalAngleDegrees = fullRotationsDegrees + (pointerPosition - targetAngleDegrees);
    
    return finalAngleDegrees;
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
      const currentRotationDegrees = (currentRotation * 180) / Math.PI;
      const finalRotation = currentRotationDegrees + stopAngle;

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
      setCurrentRotation((finalRotation % 360) * Math.PI / 180); // Convert back to radians for internal state
      setSelectedSlice(targetSlice);
      setInternalSpinning(false);

      // Show result popup for 2 seconds
      setShowResultPopup(true);
      setTimeout(() => {
        setShowResultPopup(false);
      }, 2000);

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

      // Call completion callback after a short delay to let popup show
      setTimeout(() => {
        if (onSpinComplete) {
          onSpinComplete(selectedResult);
        }
      }, 2100); // Slightly after popup disappears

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
      
      // Only show text if slice is large enough (more than 0.15 radians)
      if (sliceAngle > 0.15) {
        const textRadius = radius * 0.65;
        const textX = centerX + Math.cos(centerAngle) * textRadius;
        const textY = centerY + Math.sin(centerAngle) * textRadius;
        
        ctx.save();
        ctx.translate(textX, textY);
        
        // Rotate text to be readable (always upright or slightly angled)
        let textRotation = centerAngle;
        if (textRotation > Math.PI / 2 && textRotation < (3 * Math.PI) / 2) {
          // Flip text if it would be upside down
          textRotation += Math.PI;
        }
        ctx.rotate(textRotation);
        
        // Better text styling with high contrast
        const fontSize = Math.max(10, Math.min(14, sliceAngle * 20)); // Dynamic font size based on slice size
        ctx.font = `bold ${fontSize}px Arial, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Always use white text with black outline for maximum visibility
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.strokeText(item.name, 0, 0);
        
        ctx.fillStyle = isSelected ? '#FFD700' : '#FFFFFF';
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

  // Auto-spin effect
  useEffect(() => {
    if (autoSpin && !internalSpinning && !isSpinning && items.length > 0 && !selectedSlice && !autoSpinTriggeredRef.current) {
      // Auto-spin after a short delay when wheel loads, but only if no result yet
      autoSpinTriggeredRef.current = true;
      const timer = setTimeout(() => {
        if (!internalSpinning && !isSpinning) { // Double-check before spinning
          spinWheel();
        }
      }, 1500); // 1.5 second delay before auto-spin
      
      return () => clearTimeout(timer);
    }
  }, [autoSpin, internalSpinning, isSpinning, items.length, selectedSlice, spinWheel]);

  // Reset auto-spin trigger when wheel changes
  useEffect(() => {
    autoSpinTriggeredRef.current = false;
  }, [wheelId]);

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
            top: '5px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '0',
            borderLeft: '12px solid transparent',
            borderRight: '12px solid transparent',
            borderTop: '25px solid #FFD700',
            zIndex: 10,
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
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

      {/* Result Popup - shows for 2 seconds after spin */}
      {showResultPopup && selectedSlice && (
        <motion.div
          className={styles.resultPopup}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "backOut" }}
        >
          <div className={styles.popupContent}>
            <div className={styles.popupIcon}>{selectedSlice.item.icon}</div>
            <div className={styles.popupText}>
              <h3>{selectedSlice.item.name}</h3>
              <p className={styles.popupRarity} style={{ color: getRarityColor(selectedSlice.item.rarity) }}>
                {selectedSlice.item.rarity.replace('_', ' ').toUpperCase()}
              </p>
            </div>
          </div>
        </motion.div>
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