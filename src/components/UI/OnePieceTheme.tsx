import React from 'react';
import { motion } from 'framer-motion';
import styles from './OnePieceTheme.module.scss';

export interface OnePieceButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'pirate' | 'marine' | 'revolutionary' | 'yonko';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
}

export const OnePieceButton: React.FC<OnePieceButtonProps> = ({
  children,
  onClick,
  variant = 'pirate',
  size = 'medium',
  disabled = false,
  isLoading = false,
  className = ''
}) => {
  return (
    <motion.button
      className={`${styles.onePieceButton} ${styles[variant]} ${styles[size]} ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {isLoading ? (
        <div className={styles.loadingSpinner}>
          <div className={styles.spinner}></div>
        </div>
      ) : (
        children
      )}
    </motion.button>
  );
};

export interface OnePieceCardProps {
  children: React.ReactNode;
  title?: string;
  variant?: 'wanted-poster' | 'bounty' | 'devil-fruit' | 'treasure-map';
  className?: string;
}

export const OnePieceCard: React.FC<OnePieceCardProps> = ({
  children,
  title,
  variant = 'wanted-poster',
  className = ''
}) => {
  return (
    <motion.div
      className={`${styles.onePieceCard} ${styles[variant]} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {title && (
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{title}</h3>
          {variant === 'wanted-poster' && (
            <div className={styles.wantedStamp}>WANTED</div>
          )}
          {variant === 'bounty' && (
            <div className={styles.bountySymbol}>₿</div>
          )}
        </div>
      )}
      <div className={styles.cardContent}>
        {children}
      </div>
      {variant === 'wanted-poster' && (
        <div className={styles.posterFooter}>
          <div className={styles.marineSymbol}>⚓</div>
          <span>WORLD GOVERNMENT</span>
          <div className={styles.marineSymbol}>⚓</div>
        </div>
      )}
    </motion.div>
  );
};

export interface OnePieceBadgeProps {
  rarity: string;
  children: React.ReactNode;
  showGlow?: boolean;
}

export const OnePieceBadge: React.FC<OnePieceBadgeProps> = ({
  rarity,
  children,
  showGlow = false
}) => {
  return (
    <motion.div
      className={`${styles.onePieceBadge} ${styles[`rarity-${rarity}`]} ${showGlow ? styles.glowing : ''}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    >
      {children}
    </motion.div>
  );
};

export interface OnePieceProgressBarProps {
  progress: number; // 0-100
  label?: string;
  variant?: 'haki' | 'power' | 'bounty';
  animated?: boolean;
}

export const OnePieceProgressBar: React.FC<OnePieceProgressBarProps> = ({
  progress,
  label,
  variant = 'power',
  animated = true
}) => {
  return (
    <div className={`${styles.progressContainer} ${styles[variant]}`}>
      {label && <span className={styles.progressLabel}>{label}</span>}
      <div className={styles.progressBar}>
        <motion.div
          className={styles.progressFill}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          transition={{ duration: animated ? 1.5 : 0, ease: "easeOut" }}
        />
        <div className={styles.progressText}>
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
};

export interface OnePieceLoadingProps {
  message?: string;
  variant?: 'wheel' | 'treasure' | 'ship';
}

export const OnePieceLoading: React.FC<OnePieceLoadingProps> = ({
  message = "Loading...",
  variant = 'wheel'
}) => {
  return (
    <div className={styles.loadingContainer}>
      <div className={`${styles.loadingAnimation} ${styles[variant]}`}>
        {variant === 'wheel' && (
          <motion.div
            className={styles.wheelLoader}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            🎯
          </motion.div>
        )}
        {variant === 'treasure' && (
          <motion.div
            className={styles.treasureLoader}
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            💰
          </motion.div>
        )}
        {variant === 'ship' && (
          <motion.div
            className={styles.shipLoader}
            animate={{ 
              x: [-20, 20, -20],
              rotate: [-5, 5, -5]
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            🚢
          </motion.div>
        )}
      </div>
      <p className={styles.loadingMessage}>{message}</p>
    </div>
  );
};

export interface OnePieceTooltipProps {
  children: React.ReactNode;
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export const OnePieceTooltip: React.FC<OnePieceTooltipProps> = ({
  children,
  content,
  position = 'top'
}) => {
  return (
    <div className={styles.tooltipContainer}>
      {children}
      <div className={`${styles.tooltip} ${styles[position]}`}>
        {content}
        <div className={styles.tooltipArrow}></div>
      </div>
    </div>
  );
};