import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './AccessibilityEnhancements.module.scss';

interface AccessibilityAnnouncementProps {
  message: string;
  priority?: 'polite' | 'assertive';
  duration?: number;
}

interface AccessibilityEnhancementsProps {
  children: React.ReactNode;
}

// Screen reader announcement component
export const ScreenReaderAnnouncement: React.FC<AccessibilityAnnouncementProps> = ({
  message,
  priority = 'polite',
  duration = 3000
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  if (!isVisible) return null;

  return (
    <div
      className={styles.screenReaderOnly}
      aria-live={priority}
      aria-atomic="true"
    >
      {message}
    </div>
  );
};

// Skip navigation component
export const SkipNavigation: React.FC = () => {
  return (
    <div className={styles.skipNavigation}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <a href="#navigation" className={styles.skipLink}>
        Skip to navigation
      </a>
      <a href="#help" className={styles.skipLink}>
        Skip to help
      </a>
    </div>
  );
};

// Focus trap for modals
export const FocusTrap: React.FC<{ children: React.ReactNode; isActive: boolean }> = ({
  children,
  isActive
}) => {
  const trapRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || !trapRef.current) return;

    const focusableElements = trapRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement?.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement?.focus();
          e.preventDefault();
        }
      }
    };

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Find and trigger close button
        const closeButton = trapRef.current?.querySelector('[aria-label*="close"], [aria-label*="Close"]') as HTMLElement;
        closeButton?.click();
      }
    };

    document.addEventListener('keydown', handleTabKey);
    document.addEventListener('keydown', handleEscapeKey);

    // Focus first element when trap becomes active
    firstElement?.focus();

    return () => {
      document.removeEventListener('keydown', handleTabKey);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isActive]);

  return (
    <div ref={trapRef} className={styles.focusTrap}>
      {children}
    </div>
  );
};

// Keyboard navigation helper
export const useKeyboardNavigation = (onEnter?: () => void, onEscape?: () => void) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Enter':
        case ' ':
          if (onEnter && (e.target as HTMLElement).tagName !== 'INPUT') {
            e.preventDefault();
            onEnter();
          }
          break;
        case 'Escape':
          if (onEscape) {
            e.preventDefault();
            onEscape();
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onEnter, onEscape]);
};

// High contrast mode detector
export const useHighContrastMode = () => {
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: high)');
    setIsHighContrast(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsHighContrast(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isHighContrast;
};

// Reduced motion detector
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};

// Accessible button component
interface AccessibleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  loadingText?: string;
}

export const AccessibleButton: React.FC<AccessibleButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  loading = false,
  loadingText = 'Loading...',
  disabled,
  className,
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      className={`${styles.accessibleButton} ${styles[variant]} ${styles[size]} ${className || ''}`}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-describedby={loading ? 'loading-description' : undefined}
      {...props}
    >
      {loading ? (
        <>
          <span className={styles.loadingSpinner} aria-hidden="true">
            {prefersReducedMotion ? '⏳' : '⚡'}
          </span>
          <span>{loadingText}</span>
          <span id="loading-description" className={styles.screenReaderOnly}>
            Please wait while the operation completes
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
};

// Accessible form field component
interface AccessibleFieldProps {
  label: string;
  id: string;
  error?: string;
  help?: string;
  required?: boolean;
  children: React.ReactNode;
}

export const AccessibleField: React.FC<AccessibleFieldProps> = ({
  label,
  id,
  error,
  help,
  required,
  children
}) => {
  const errorId = error ? `${id}-error` : undefined;
  const helpId = help ? `${id}-help` : undefined;

  return (
    <div className={styles.accessibleField}>
      <label htmlFor={id} className={styles.fieldLabel}>
        {label}
        {required && <span className={styles.requiredIndicator} aria-label="required">*</span>}
      </label>
      
      <div className={styles.fieldInput}>
        {React.cloneElement(children as React.ReactElement, {
          id,
          'aria-describedby': [helpId, errorId].filter(Boolean).join(' ') || undefined,
          'aria-invalid': error ? 'true' : undefined,
          'aria-required': required
        })}
      </div>
      
      {help && (
        <div id={helpId} className={styles.fieldHelp}>
          {help}
        </div>
      )}
      
      {error && (
        <div id={errorId} className={styles.fieldError} role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

// Main accessibility enhancements wrapper
const AccessibilityEnhancements: React.FC<AccessibilityEnhancementsProps> = ({ children }) => {
  const [announcements, setAnnouncements] = useState<Array<{
    id: string;
    message: string;
    priority: 'polite' | 'assertive';
  }>>([]);

  // Global announcement function
  const announce = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const id = `announcement-${Date.now()}`;
    setAnnouncements(prev => [...prev, { id, message, priority }]);
    
    // Remove announcement after 5 seconds
    setTimeout(() => {
      setAnnouncements(prev => prev.filter(a => a.id !== id));
    }, 5000);
  };

  // Make announce function globally available
  useEffect(() => {
    (window as any).announceToScreenReader = announce;
    return () => {
      delete (window as any).announceToScreenReader;
    };
  }, []);

  return (
    <div className={styles.accessibilityWrapper}>
      <SkipNavigation />
      
      {/* Screen reader announcements */}
      <div className={styles.announcementRegion}>
        {announcements.map(({ id, message, priority }) => (
          <ScreenReaderAnnouncement
            key={id}
            message={message}
            priority={priority}
          />
        ))}
      </div>
      
      {children}
    </div>
  );
};

// Utility function to announce messages to screen readers
export const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
  if ((window as any).announceToScreenReader) {
    (window as any).announceToScreenReader(message, priority);
  }
};

export default AccessibilityEnhancements;