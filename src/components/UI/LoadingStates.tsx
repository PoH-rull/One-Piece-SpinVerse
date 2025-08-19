import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './LoadingStates.module.scss';

export interface LoadingStateProps {
  isLoading: boolean;
  type?: 'wheel' | 'character' | 'battle' | 'general';
  message?: string;
  progress?: number; // 0-100
  size?: 'small' | 'medium' | 'large';
}

const LoadingSpinner: React.FC<{ size: string }> = ({ size }) => (
  <motion.div
    className={`${styles.spinner} ${styles[size]}`}
    animate={{ rotate: 360 }}
    transition={{
      duration: 1,
      repeat: Infinity,
      ease: "linear"
    }}
  >
    <div className={styles.spinnerInner}>
      <span className={styles.spinnerIcon}>⚓</span>
    </div>
  </motion.div>
);

const WheelLoadingAnimation: React.FC<{ size: string }> = ({ size }) => (
  <div className={`${styles.wheelLoading} ${styles[size]}`}>
    <motion.div
      className={styles.wheelSpinner}
      animate={{ rotate: 360 }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <div className={styles.wheelSlice} style={{ background: '#8B8B8B' }} />
      <div className={styles.wheelSlice} style={{ background: '#4CAF50' }} />
      <div className={styles.wheelSlice} style={{ background: '#2196F3' }} />
      <div className={styles.wheelSlice} style={{ background: '#9C27B0' }} />
      <div className={styles.wheelSlice} style={{ background: '#FF9800' }} />
      <div className={styles.wheelSlice} style={{ background: '#F44336' }} />
      <div className={styles.wheelSlice} style={{ background: '#FFD700' }} />
    </motion.div>
    <div className={styles.wheelPointer}>📍</div>
  </div>
);

const CharacterLoadingAnimation: React.FC<{ size: string }> = ({ size }) => (
  <div className={`${styles.characterLoading} ${styles[size]}`}>
    <motion.div
      className={styles.characterSilhouette}
      animate={{
        opacity: [0.3, 1, 0.3],
        scale: [0.9, 1.1, 0.9]
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      👤
    </motion.div>
    <div className={styles.characterEffects}>
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={styles.characterParticle}
          animate={{
            y: [-20, -40, -20],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeOut"
          }}
        >
          ✨
        </motion.div>
      ))}
    </div>
  </div>
);

const BattleLoadingAnimation: React.FC<{ size: string }> = ({ size }) => (
  <div className={`${styles.battleLoading} ${styles[size]}`}>
    <div className={styles.battleCharacters}>
      <motion.div
        className={styles.battleCharacter}
        animate={{
          x: [0, 10, 0],
          rotate: [0, 5, 0]
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🏴‍☠️
      </motion.div>
      <motion.div
        className={styles.battleVs}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ⚔️
      </motion.div>
      <motion.div
        className={styles.battleCharacter}
        animate={{
          x: [0, -10, 0],
          rotate: [0, -5, 0]
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ⚓
      </motion.div>
    </div>
    <motion.div
      className={styles.battleEffects}
      animate={{
        opacity: [0.5, 1, 0.5]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      💥
    </motion.div>
  </div>
);

const ProgressBar: React.FC<{ progress: number; size: string }> = ({ progress, size }) => (
  <div className={`${styles.progressContainer} ${styles[size]}`}>
    <div className={styles.progressBar}>
      <motion.div
        className={styles.progressFill}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
      <div className={styles.progressShine} />
    </div>
    <div className={styles.progressText}>{Math.round(progress)}%</div>
  </div>
);

const LoadingMessages = {
  wheel: [
    "Spinning the wheel of fate...",
    "Consulting the Grand Line compass...",
    "Channeling your inner pirate spirit...",
    "The sea is deciding your destiny...",
    "Fortune favors the bold...",
    "The winds of change are blowing...",
    "Your adventure begins now...",
    "Destiny calls from the horizon..."
  ],
  character: [
    "Forging your pirate legend...",
    "Awakening your Devil Fruit powers...",
    "Training your Haki abilities...",
    "Setting sail on the Grand Line...",
    "Your bounty is being calculated...",
    "Crafting your unique story...",
    "The World Government takes notice...",
    "Your crew awaits your leadership...",
    "A new legend is born..."
  ],
  battle: [
    "Preparing for epic battle...",
    "Calculating power levels...",
    "The clash of titans begins...",
    "Haki is surging through the air...",
    "Who will claim victory?",
    "The battlefield trembles...",
    "Conqueror's will clashes...",
    "Only the strongest survive...",
    "History will remember this fight..."
  ],
  general: [
    "Loading One Piece adventure...",
    "Preparing your journey...",
    "Setting course for the New World...",
    "Adventure awaits...",
    "The Grand Line beckons...",
    "Your story begins here...",
    "Treasure and glory await...",
    "The age of pirates continues..."
  ]
};

const LoadingTips = [
  "💡 Tip: Higher luck modifiers increase your chances of rare outcomes!",
  "⚡ Tip: Conqueror's Haki is the rarest ability - only 1 in 50 people can use it!",
  "🍎 Tip: Logia Devil Fruits are the most powerful but also the rarest!",
  "🏴‍☠️ Tip: Your bounty reflects your overall power and threat level!",
  "⚔️ Tip: Some races have natural advantages in battle!",
  "🌊 Tip: Fishmen are 10 times stronger underwater!",
  "👑 Tip: Will of D. carriers often possess incredible willpower!",
  "🗡️ Tip: Black Blades are the ultimate weapon grade!",
  "🔥 Tip: Devil Fruit awakening requires exceptional mastery!",
  "💪 Tip: Stat tiers 6-7 represent godlike abilities!"
];

const LoadingStates: React.FC<LoadingStateProps> = ({
  isLoading,
  type = 'general',
  message,
  progress,
  size = 'medium'
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);
  const messages = LoadingMessages[type];

  // Rotate loading messages
  React.useEffect(() => {
    if (!isLoading || message) return;

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isLoading, message, messages.length]);

  const displayMessage = message || messages[currentMessageIndex];

  const renderLoadingAnimation = () => {
    switch (type) {
      case 'wheel':
        return <WheelLoadingAnimation size={size} />;
      case 'character':
        return <CharacterLoadingAnimation size={size} />;
      case 'battle':
        return <BattleLoadingAnimation size={size} />;
      default:
        return <LoadingSpinner size={size} />;
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={`${styles.loadingOverlay} ${styles[size]}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.loadingContent}>
            {renderLoadingAnimation()}
            
            <motion.div
              className={styles.loadingMessage}
              key={displayMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              {displayMessage}
            </motion.div>

            {progress !== undefined && (
              <ProgressBar progress={progress} size={size} />
            )}

            <div className={styles.loadingTips}>
              <motion.div
                key={Math.floor(Date.now() / 3000)} // Change tip every 3 seconds
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0.5, 1, 0.5], y: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {LoadingTips[Math.floor(Date.now() / 3000) % LoadingTips.length]}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Specialized loading components for specific use cases
export const WheelLoadingState: React.FC<Omit<LoadingStateProps, 'type'>> = (props) => (
  <LoadingStates {...props} type="wheel" />
);

export const CharacterLoadingState: React.FC<Omit<LoadingStateProps, 'type'>> = (props) => (
  <LoadingStates {...props} type="character" />
);

export const BattleLoadingState: React.FC<Omit<LoadingStateProps, 'type'>> = (props) => (
  <LoadingStates {...props} type="battle" />
);

// Advanced loading animation for high-performance devices
const AdvancedLoadingAnimation: React.FC<{ type: string; size: string }> = ({ type, size }) => {
  const [particles, setParticles] = React.useState<Array<{
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    color: string;
  }>>([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => {
        const newParticles = prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            life: p.life - 1
          }))
          .filter(p => p.life > 0);

        // Add new particles
        if (newParticles.length < 10) {
          newParticles.push({
            id: Date.now() + Math.random(),
            x: Math.random() * 200,
            y: Math.random() * 200,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 60,
            color: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1'][Math.floor(Math.random() * 4)]
          });
        }

        return newParticles;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`${styles.advancedLoading} ${styles[size]}`}>
      <div className={styles.particleContainer}>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className={styles.particle}
            style={{
              left: particle.x,
              top: particle.y,
              backgroundColor: particle.color
            }}
            animate={{
              opacity: particle.life / 60,
              scale: [0.5, 1, 0.5]
            }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>
      <motion.div
        className={styles.centerIcon}
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{
          rotate: { duration: 3, repeat: Infinity, ease: "linear" },
          scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        {type === 'wheel' ? '🎯' : type === 'character' ? '👤' : type === 'battle' ? '⚔️' : '⚓'}
      </motion.div>
    </div>
  );
};

// Performance-optimized loading component
const OptimizedLoadingStates: React.FC<LoadingStateProps> = (props) => {
  const [performanceLevel, setPerformanceLevel] = React.useState<'high' | 'medium' | 'low'>('high');

  React.useEffect(() => {
    // Detect performance level
    const detectPerformance = () => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl');
      
      if (!gl) {
        setPerformanceLevel('low');
        return;
      }

      const deviceMemory = (navigator as any).deviceMemory;
      if (deviceMemory && deviceMemory < 4) {
        setPerformanceLevel('medium');
        return;
      }

      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        setPerformanceLevel('medium');
        return;
      }

      setPerformanceLevel('high');
    };

    detectPerformance();
  }, []);

  // Use advanced animations only on high-performance devices
  if (performanceLevel === 'high' && props.type && ['wheel', 'character', 'battle'].includes(props.type)) {
    return (
      <AnimatePresence>
        {props.isLoading && (
          <motion.div
            className={`${styles.loadingOverlay} ${styles[props.size || 'medium']}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.loadingContent}>
              <AdvancedLoadingAnimation type={props.type} size={props.size || 'medium'} />
              
              <motion.div
                className={styles.loadingMessage}
                key={props.message || 'default'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                {props.message || LoadingMessages[props.type][0]}
              </motion.div>

              {props.progress !== undefined && (
                <ProgressBar progress={props.progress} size={props.size || 'medium'} />
              )}

              <div className={styles.loadingTips}>
                <motion.div
                  key={Math.floor(Date.now() / 3000)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: [0.5, 1, 0.5], y: 0 }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {LoadingTips[Math.floor(Date.now() / 3000) % LoadingTips.length]}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Fallback to standard loading for medium/low performance
  return <LoadingStates {...props} />;
};

// Enhanced loading messages with more variety
const EnhancedLoadingMessages = {
  wheel: [
    "Spinning the wheel of fate...",
    "Consulting the Grand Line compass...",
    "Channeling your inner pirate spirit...",
    "The sea is deciding your destiny...",
    "Fortune favors the bold...",
    "The winds of change are blowing...",
    "Your adventure begins now...",
    "Destiny calls from the horizon...",
    "The wheel of fortune turns...",
    "Luck is on your side today...",
    "The gods of chance smile upon you...",
    "Your pirate legend unfolds..."
  ],
  character: [
    "Forging your pirate legend...",
    "Awakening your Devil Fruit powers...",
    "Training your Haki abilities...",
    "Setting sail on the Grand Line...",
    "Your bounty is being calculated...",
    "Crafting your unique story...",
    "The World Government takes notice...",
    "Your crew awaits your leadership...",
    "A new legend is born...",
    "Mastering your fighting style...",
    "Discovering your true potential...",
    "The seas call your name...",
    "Your adventure begins here...",
    "Becoming the pirate you're meant to be..."
  ],
  battle: [
    "Preparing for epic battle...",
    "Calculating power levels...",
    "The clash of titans begins...",
    "Haki is surging through the air...",
    "Who will claim victory?",
    "The battlefield trembles...",
    "Conqueror's will clashes...",
    "Only the strongest survive...",
    "History will remember this fight...",
    "The ultimate showdown awaits...",
    "Powers beyond imagination collide...",
    "The fate of the seas hangs in balance...",
    "Legends face off in combat...",
    "The world watches in awe..."
  ],
  general: [
    "Loading One Piece adventure...",
    "Preparing your journey...",
    "Setting course for the New World...",
    "Adventure awaits...",
    "The Grand Line beckons...",
    "Your story begins here...",
    "Treasure and glory await...",
    "The age of pirates continues...",
    "Charting unknown waters...",
    "Following your dreams...",
    "The sea of possibilities opens...",
    "Your destiny unfolds..."
  ]
};

// Enhanced loading tips with more variety and categories
const EnhancedLoadingTips = {
  gameplay: [
    "💡 Tip: Higher luck modifiers increase your chances of rare outcomes!",
    "⚡ Tip: Conqueror's Haki is the rarest ability - only 1 in 50 people can use it!",
    "🍎 Tip: Logia Devil Fruits are the most powerful but also the rarest!",
    "🏴‍☠️ Tip: Your bounty reflects your overall power and threat level!",
    "⚔️ Tip: Some races have natural advantages in battle!",
    "🌊 Tip: Fishmen are 10 times stronger underwater!",
    "👑 Tip: Will of D. carriers often possess incredible willpower!",
    "🗡️ Tip: Black Blades are the ultimate weapon grade!",
    "🔥 Tip: Devil Fruit awakening requires exceptional mastery!",
    "💪 Tip: Stat tiers 6-7 represent godlike abilities!"
  ],
  lore: [
    "📚 Lore: The Grand Line is the most dangerous sea in the world!",
    "🏝️ Lore: Sky Islands exist 10,000 meters above the ocean!",
    "🐟 Lore: Fish-Man Island is located beneath the Red Line!",
    "⚡ Lore: Minks can generate electricity naturally!",
    "🔥 Lore: Lunarians are a nearly extinct race with fire abilities!",
    "🗿 Lore: Giants can live for over 300 years!",
    "🌟 Lore: The Will of D. is one of the greatest mysteries!",
    "💎 Lore: Poneglyphs contain the true history of the world!",
    "🏴‍☠️ Lore: The Pirate King's treasure awaits at Laugh Tale!",
    "⚓ Lore: Marines maintain order across the seas!"
  ],
  strategy: [
    "🎯 Strategy: Focus on high stat tiers for maximum power!",
    "🎲 Strategy: Use luck modifiers strategically!",
    "⚖️ Strategy: Balance offense and defense in battles!",
    "🔄 Strategy: Conditional wheels create unique combinations!",
    "📊 Strategy: Power calculations consider all attributes!",
    "🎪 Strategy: Rare outcomes have special visual effects!",
    "💾 Strategy: Export your best characters for safekeeping!",
    "🔍 Strategy: Check character validation for lore accuracy!",
    "⚡ Strategy: High-tier Haki can turn any battle!",
    "🌟 Strategy: Mythic abilities are worth the wait!"
  ],
  performance: [
    "⚡ Performance: The app automatically optimizes for your device!",
    "🎮 Performance: Close other tabs for better performance!",
    "📱 Performance: Mobile devices get optimized animations!",
    "🖥️ Performance: High-end devices get full visual effects!",
    "🔧 Performance: Error recovery systems keep things running!",
    "💾 Performance: Memory usage is monitored automatically!",
    "🎯 Performance: 60fps animations for smooth experience!",
    "🔄 Performance: Graceful degradation ensures compatibility!",
    "📊 Performance: Real-time monitoring prevents issues!",
    "⚙️ Performance: Optimized rendering for all devices!"
  ]
};

// Hook for managing loading states with performance optimization
export const useLoadingState = (initialState: boolean = false) => {
  const [isLoading, setIsLoading] = React.useState(initialState);
  const [progress, setProgress] = React.useState(0);
  const [message, setMessage] = React.useState<string>();
  const [startTime, setStartTime] = React.useState<number>(0);
  const [currentTipCategory, setCurrentTipCategory] = React.useState<keyof typeof EnhancedLoadingTips>('gameplay');

  const startLoading = (customMessage?: string, tipCategory?: keyof typeof EnhancedLoadingTips) => {
    setIsLoading(true);
    setProgress(0);
    setMessage(customMessage);
    setStartTime(performance.now());
    if (tipCategory) setCurrentTipCategory(tipCategory);
  };

  const updateProgress = (newProgress: number, customMessage?: string) => {
    setProgress(Math.max(0, Math.min(100, newProgress)));
    if (customMessage) setMessage(customMessage);
  };

  const finishLoading = () => {
    setProgress(100);
    const duration = performance.now() - startTime;
    
    // Log performance metrics with more detailed analysis
    if (duration > 5000) {
      console.warn(`Loading took ${duration.toFixed(2)}ms - consider optimization`);
    } else if (duration < 1000) {
      console.info(`Fast loading: ${duration.toFixed(2)}ms`);
    }
    
    setTimeout(() => {
      setIsLoading(false);
      setProgress(0);
      setMessage(undefined);
      setStartTime(0);
    }, 500);
  };

  const stopLoading = () => {
    setIsLoading(false);
    setProgress(0);
    setMessage(undefined);
    setStartTime(0);
  };

  const getCurrentTips = () => {
    return EnhancedLoadingTips[currentTipCategory];
  };

  return {
    isLoading,
    progress,
    message,
    startLoading,
    updateProgress,
    finishLoading,
    stopLoading,
    getCurrentTips,
    duration: startTime > 0 ? performance.now() - startTime : 0
  };
};

// Enhanced loading component with better performance monitoring
const EnhancedLoadingStates: React.FC<LoadingStateProps> = ({
  isLoading,
  type = 'general',
  message,
  progress,
  size = 'medium'
}) => {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);
  const [currentTipIndex, setCurrentTipIndex] = React.useState(0);
  const [performanceLevel, setPerformanceLevel] = React.useState<'high' | 'medium' | 'low'>('high');
  const messages = EnhancedLoadingMessages[type];
  const allTips = Object.values(EnhancedLoadingTips).flat();

  // Detect performance level
  React.useEffect(() => {
    const detectPerformance = () => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl');
      
      if (!gl) {
        setPerformanceLevel('low');
        return;
      }

      const deviceMemory = (navigator as any).deviceMemory;
      if (deviceMemory && deviceMemory < 4) {
        setPerformanceLevel('medium');
        return;
      }

      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        setPerformanceLevel('medium');
        return;
      }

      setPerformanceLevel('high');
    };

    detectPerformance();
  }, []);

  // Rotate loading messages
  React.useEffect(() => {
    if (!isLoading || message) return;

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isLoading, message, messages.length]);

  // Rotate tips
  React.useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % allTips.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isLoading, allTips.length]);

  const displayMessage = message || messages[currentMessageIndex];

  const renderLoadingAnimation = () => {
    switch (type) {
      case 'wheel':
        return performanceLevel === 'high' ? 
          <AdvancedLoadingAnimation type={type} size={size} /> : 
          <WheelLoadingAnimation size={size} />;
      case 'character':
        return performanceLevel === 'high' ? 
          <AdvancedLoadingAnimation type={type} size={size} /> : 
          <CharacterLoadingAnimation size={size} />;
      case 'battle':
        return performanceLevel === 'high' ? 
          <AdvancedLoadingAnimation type={type} size={size} /> : 
          <BattleLoadingAnimation size={size} />;
      default:
        return <LoadingSpinner size={size} />;
    }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={`${styles.loadingOverlay} ${styles[size]}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={styles.loadingContent}>
            {renderLoadingAnimation()}
            
            <motion.div
              className={styles.loadingMessage}
              key={displayMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              {displayMessage}
            </motion.div>

            {progress !== undefined && (
              <ProgressBar progress={progress} size={size} />
            )}

            <div className={styles.loadingTips}>
              <motion.div
                key={currentTipIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0.5, 1, 0.5], y: 0 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {allTips[currentTipIndex]}
              </motion.div>
            </div>

            {performanceLevel !== 'high' && (
              <div className={styles.performanceNotice}>
                <small>
                  {performanceLevel === 'medium' ? 
                    '⚡ Optimized for your device' : 
                    '📱 Simplified for better performance'
                  }
                </small>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Export the optimized version as default
export default OptimizedLoadingStates;