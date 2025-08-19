import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RarityTier } from '../../types/core';
import styles from './VisualEffects.module.scss';

export interface VisualEffectsProps {
  rarity: RarityTier;
  isActive: boolean;
  effectType: 'wheel' | 'result' | 'battle';
  children?: React.ReactNode;
}

interface ParticleProps {
  id: number;
  rarity: RarityTier;
  delay: number;
}

const Particle: React.FC<ParticleProps> = ({ id, rarity, delay }) => {
  const getParticleConfig = (rarity: RarityTier) => {
    switch (rarity) {
      case RarityTier.EPIC:
        return { 
          color: '#FF9800', 
          size: 4, 
          symbol: '✨',
          duration: 2
        };
      case RarityTier.LEGENDARY:
        return { 
          color: '#F44336', 
          size: 6, 
          symbol: '⚡',
          duration: 2.5
        };
      case RarityTier.MYTHIC:
        return { 
          color: '#FFD700', 
          size: 8, 
          symbol: '👑',
          duration: 3
        };
      default:
        return { 
          color: '#FFF', 
          size: 2, 
          symbol: '•',
          duration: 1.5
        };
    }
  };

  const config = getParticleConfig(rarity);
  
  return (
    <motion.div
      className={styles.particle}
      initial={{ 
        opacity: 0, 
        scale: 0,
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100
      }}
      animate={{ 
        opacity: [0, 1, 0], 
        scale: [0, 1, 0],
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
        rotate: 360
      }}
      transition={{ 
        duration: config.duration,
        delay: delay,
        ease: "easeOut"
      }}
      style={{
        color: config.color,
        fontSize: `${config.size * 2}px`
      }}
    >
      {config.symbol}
    </motion.div>
  );
};

const LightningEffect: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className={styles.lightning}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 0, 1, 0],
            scale: [1, 1.1, 1, 1.05, 1]
          }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: 0.5,
            times: [0, 0.1, 0.2, 0.3, 1]
          }}
        >
          <div className={styles.lightningBolt}>⚡</div>
          <div className={styles.lightningBolt}>⚡</div>
          <div className={styles.lightningBolt}>⚡</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ConquerorsHakiEffect: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className={styles.conquerorsHaki}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.5, 2, 3],
          }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: 2,
            ease: "easeOut"
          }}
        >
          <div className={styles.hakiWave}></div>
          <div className={styles.hakiWave}></div>
          <div className={styles.hakiWave}></div>
          <div className={styles.hakiSymbol}>👑</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const DevilFruitAura: React.FC<{ isActive: boolean; fruitType?: string }> = ({ isActive, fruitType }) => {
  const getAuraColor = (type?: string) => {
    switch (type) {
      case 'Logia':
        return '#00BCD4'; // Cyan for elemental powers
      case 'Mythical Zoan':
        return '#9C27B0'; // Purple for mythical creatures
      case 'Ancient Zoan':
        return '#FF5722'; // Deep orange for ancient beasts
      case 'Zoan':
        return '#4CAF50'; // Green for animal transformations
      case 'Paramecia':
      default:
        return '#FF9800'; // Orange for general paramecia
    }
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          className={styles.devilFruitAura}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.8, 0.6, 0],
            scale: [0, 1, 1.2, 1.5],
            rotate: [0, 180, 360]
          }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: 3,
            ease: "easeInOut"
          }}
          style={{
            background: `radial-gradient(circle, ${getAuraColor(fruitType)}40 0%, ${getAuraColor(fruitType)}20 50%, transparent 100%)`
          }}
        >
          <div className={styles.auraRing} style={{ borderColor: getAuraColor(fruitType) }}></div>
          <div className={styles.auraRing} style={{ borderColor: getAuraColor(fruitType) }}></div>
          <div className={styles.auraRing} style={{ borderColor: getAuraColor(fruitType) }}></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const VisualEffects: React.FC<VisualEffectsProps> = ({ 
  rarity, 
  isActive, 
  effectType, 
  children 
}) => {
  const [particles, setParticles] = useState<ParticleProps[]>([]);
  const [showSpecialEffect, setShowSpecialEffect] = useState(false);

  useEffect(() => {
    if (isActive && (rarity === RarityTier.EPIC || rarity === RarityTier.LEGENDARY || rarity === RarityTier.MYTHIC)) {
      // Generate particles
      const particleCount = rarity === RarityTier.MYTHIC ? 20 : rarity === RarityTier.LEGENDARY ? 15 : 10;
      const newParticles = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        rarity,
        delay: i * 0.1
      }));
      setParticles(newParticles);
      setShowSpecialEffect(true);

      // Clear particles after animation
      const timeout = setTimeout(() => {
        setParticles([]);
        setShowSpecialEffect(false);
      }, 4000);

      return () => clearTimeout(timeout);
    }
  }, [isActive, rarity]);

  const getRarityGlow = (rarity: RarityTier) => {
    switch (rarity) {
      case RarityTier.EPIC:
        return 'rgba(255, 152, 0, 0.6)';
      case RarityTier.LEGENDARY:
        return 'rgba(244, 67, 54, 0.6)';
      case RarityTier.MYTHIC:
        return 'rgba(255, 215, 0, 0.8)';
      default:
        return 'transparent';
    }
  };

  return (
    <div 
      className={`${styles.visualEffectsContainer} ${isActive ? styles.active : ''}`}
      style={{
        filter: isActive && (rarity === RarityTier.EPIC || rarity === RarityTier.LEGENDARY || rarity === RarityTier.MYTHIC) 
          ? `drop-shadow(0 0 20px ${getRarityGlow(rarity)})` 
          : 'none'
      }}
    >
      {children}
      
      {/* Particle System */}
      <div className={styles.particleContainer}>
        {particles.map(particle => (
          <Particle key={particle.id} {...particle} />
        ))}
      </div>

      {/* Special Effects */}
      {rarity === RarityTier.LEGENDARY && (
        <LightningEffect isActive={showSpecialEffect} />
      )}
      
      {rarity === RarityTier.MYTHIC && effectType === 'result' && (
        <ConquerorsHakiEffect isActive={showSpecialEffect} />
      )}
      
      {(rarity === RarityTier.EPIC || rarity === RarityTier.LEGENDARY || rarity === RarityTier.MYTHIC) && effectType === 'wheel' && (
        <DevilFruitAura isActive={showSpecialEffect} />
      )}
    </div>
  );
};

export default VisualEffects;