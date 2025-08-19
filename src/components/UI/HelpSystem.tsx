import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HelpSystem.module.scss';

export interface TooltipProps {
  term: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

export interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  section?: 'overview' | 'rarity' | 'mechanics' | 'terms' | 'tips' | 'troubleshooting';
}

// One Piece terms database
const onePieceTerms: Record<string, { definition: string; category: string; examples?: string[] }> = {
  'Devil Fruit': {
    definition: 'Mystical fruits that grant supernatural powers to those who eat them, but curse them to never be able to swim.',
    category: 'Powers',
    examples: ['Gomu Gomu no Mi (Rubber)', 'Mera Mera no Mi (Fire)', 'Yami Yami no Mi (Darkness)']
  },
  'Paramecia': {
    definition: 'The most common type of Devil Fruit that grants superhuman abilities or allows the user to alter their body.',
    category: 'Devil Fruit Types',
    examples: ['Rubber powers', 'Barrier creation', 'String manipulation']
  },
  'Logia': {
    definition: 'The rarest type of Devil Fruit that allows users to create, control, and transform into natural elements.',
    category: 'Devil Fruit Types',
    examples: ['Fire', 'Ice', 'Light', 'Magma']
  },
  'Zoan': {
    definition: 'Devil Fruits that allow users to transform into animals or mythical creatures.',
    category: 'Devil Fruit Types',
    examples: ['Human-Human Fruit', 'Dragon-Dragon Fruit', 'Phoenix Fruit']
  },
  'Haki': {
    definition: 'A mysterious power that allows individuals to harness their spiritual energy for various abilities.',
    category: 'Powers',
    examples: ['Observation Haki', 'Armament Haki', 'Conqueror\'s Haki']
  },
  'Observation Haki': {
    definition: 'Allows users to sense the presence, emotions, and intentions of others, and predict attacks.',
    category: 'Haki Types'
  },
  'Armament Haki': {
    definition: 'Allows users to create invisible armor around their body and weapons, and touch Logia users.',
    category: 'Haki Types'
  },
  'Conqueror\'s Haki': {
    definition: 'The rarest form of Haki that allows users to exert their willpower over others and knock out weak-willed individuals.',
    category: 'Haki Types'
  },
  'Grand Line': {
    definition: 'The most dangerous and unpredictable sea in the One Piece world, where the strongest pirates sail.',
    category: 'Locations'
  },
  'New World': {
    definition: 'The second half of the Grand Line, where only the strongest pirates can survive.',
    category: 'Locations'
  },
  'Yonko': {
    definition: 'The four most powerful pirate captains in the New World, considered to be the closest to finding One Piece.',
    category: 'Titles'
  },
  'Shichibukai': {
    definition: 'Seven powerful pirates who work with the World Government in exchange for legal immunity.',
    category: 'Titles'
  },
  'Marine': {
    definition: 'The naval military force of the World Government, dedicated to maintaining law and order.',
    category: 'Organizations'
  },
  'Revolutionary Army': {
    definition: 'An organization led by Monkey D. Dragon that seeks to overthrow the World Government.',
    category: 'Organizations'
  },
  'Bounty': {
    definition: 'The amount of money the World Government will pay for the capture of a wanted criminal, measured in Berry.',
    category: 'System'
  },
  'Berry': {
    definition: 'The standard currency in the One Piece world.',
    category: 'System'
  },
  'Will of D.': {
    definition: 'A mysterious inherited will carried by certain individuals with the initial "D." in their names.',
    category: 'Mysteries'
  },
  'Fishman': {
    definition: 'A race of fish-like humanoids with incredible strength, especially underwater.',
    category: 'Races'
  },
  'Mink': {
    definition: 'A race of animal-like humanoids with natural combat abilities and the power of Electro.',
    category: 'Races'
  },
  'Giant': {
    definition: 'A race of enormous humanoids with incredible physical strength and long lifespans.',
    category: 'Races'
  },
  'Rokushiki': {
    definition: 'Six special martial arts techniques used by CP9 and other World Government agents.',
    category: 'Fighting Styles'
  },
  'Fishman Karate': {
    definition: 'A martial art practiced by Fishmen that manipulates water and can be used on land or underwater.',
    category: 'Fighting Styles'
  },
  'Black Leg Style': {
    definition: 'A fighting style that uses only kicks, developed to protect the hands for cooking.',
    category: 'Fighting Styles'
  },
  'Electro': {
    definition: 'A natural ability of Minks to generate and manipulate electricity.',
    category: 'Racial Abilities'
  },
  'Sulong': {
    definition: 'A transformation available to Minks under a full moon, dramatically increasing their power.',
    category: 'Racial Abilities'
  },
  'Awakening': {
    definition: 'The next level of Devil Fruit mastery, allowing users to affect their environment.',
    category: 'Advanced Abilities'
  },
  'Voice of All Things': {
    definition: 'A rare ability to hear the "voice" of all things, including Sea Kings and Poneglyphs.',
    category: 'Rare Abilities'
  },
  'Poneglyph': {
    definition: 'Ancient stone tablets containing historical information, written in an ancient language.',
    category: 'Mysteries'
  },
  'Road Poneglyph': {
    definition: 'Four special Poneglyphs that reveal the location of Laugh Tale, the final island.',
    category: 'Mysteries'
  },
  'Laugh Tale': {
    definition: 'The final island of the Grand Line where the One Piece treasure is located.',
    category: 'Locations'
  },
  'All Blue': {
    definition: 'A legendary sea where fish from all four seas gather together.',
    category: 'Legends'
  },
  'Void Century': {
    definition: 'A 100-year period erased from history by the World Government.',
    category: 'Mysteries'
  },
  'Ancient Weapon': {
    definition: 'Three legendary weapons of mass destruction: Pluton, Poseidon, and Uranus.',
    category: 'Legends'
  },
  'Cipher Pol': {
    definition: 'Secret intelligence agencies working directly under the World Government.',
    category: 'Organizations'
  },
  'Impel Down': {
    definition: 'The world\'s greatest underwater prison, known as the "Great Prison".',
    category: 'Locations'
  },
  'Marineford': {
    definition: 'The Marine Headquarters, site of the great war between Marines and Whitebeard Pirates.',
    category: 'Locations'
  },
  'Enies Lobby': {
    definition: 'A government stronghold known as the "Island of Justice".',
    category: 'Locations'
  },
  'Wano Country': {
    definition: 'A closed-off country in the New World, home to samurai and known for its isolation.',
    category: 'Locations'
  },
  'Elbaf': {
    definition: 'The island of giants, known for its warrior culture and massive trees.',
    category: 'Locations'
  },
  'Skypiea': {
    definition: 'A sky island located 10,000 meters above the ocean.',
    category: 'Locations'
  },
  'Fish-Man Island': {
    definition: 'An underwater island located beneath the Red Line, home to Fish-Men and Merfolk.',
    category: 'Locations'
  },
  'Rarity': {
    definition: 'The likelihood of obtaining specific abilities or traits, ranging from Common (35%) to Mythic (2%).',
    category: 'Game Mechanics',
    examples: ['Common abilities are easy to get', 'Mythic abilities are extremely rare', 'Higher rarity = more powerful']
  },
  'Luck': {
    definition: 'A modifier that increases your chances of getting rare outcomes when spinning wheels.',
    category: 'Game Mechanics',
    examples: ['Normal (1x)', 'Blessed (1.5x)', 'Lucky (2x)', 'Divine Favor (3x)']
  },
  'Battle': {
    definition: 'A system that compares two characters\' power levels to determine who would win in a fight.',
    category: 'Game Mechanics'
  },
  'One Piece': {
    definition: 'The legendary treasure left by the Pirate King Gol D. Roger, and the manga/anime series this game is based on.',
    category: 'Lore'
  },
  'Stat Tier': {
    definition: 'A 7-level progression system for character abilities, from Tier 1 (weakest) to Tier 7 (godlike).',
    category: 'Game Mechanics',
    examples: ['Tier 1: Useless/Weakling', 'Tier 4: Exceptional/Strong', 'Tier 7: Omnipresent/One-Shot God']
  },
  'Power Level': {
    definition: 'A calculated value representing a character\'s overall combat strength based on all their attributes.',
    category: 'Game Mechanics'
  },
  'Conditional Wheel': {
    definition: 'Wheels that only appear based on previous results, like Devil Fruit type wheels or weapon grade wheels.',
    category: 'Game Mechanics'
  },
  'Character Sheet': {
    definition: 'A complete profile of your generated character showing all their attributes, stats, and abilities.',
    category: 'Game Mechanics'
  },
  'Export/Import': {
    definition: 'Save your character sheets as files or load previously saved characters back into the game.',
    category: 'Game Mechanics'
  }
};

const Tooltip: React.FC<TooltipProps> = ({ 
  term, 
  children, 
  position = 'top', 
  delay = 500 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [actualPosition, setActualPosition] = useState(position);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const termData = onePieceTerms[term];

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true);
      // Calculate optimal position
      if (tooltipRef.current && triggerRef.current) {
        const triggerRect = triggerRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;

        let newPosition = position;

        // Check if tooltip would go off screen and adjust
        if (position === 'top' && triggerRect.top - tooltipRect.height < 0) {
          newPosition = 'bottom';
        } else if (position === 'bottom' && triggerRect.bottom + tooltipRect.height > viewportHeight) {
          newPosition = 'top';
        } else if (position === 'left' && triggerRect.left - tooltipRect.width < 0) {
          newPosition = 'right';
        } else if (position === 'right' && triggerRect.right + tooltipRect.width > viewportWidth) {
          newPosition = 'left';
        }

        setActualPosition(newPosition);
      }
    }, delay);
  };

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (!termData) {
    return <>{children}</>;
  }

  return (
    <div className={styles.tooltipContainer}>
      <div
        ref={triggerRef}
        className={styles.tooltipTrigger}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        tabIndex={0}
      >
        {children}
      </div>
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={tooltipRef}
            className={`${styles.tooltip} ${styles[actualPosition]}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.tooltipHeader}>
              <h4>{term}</h4>
              <span className={styles.tooltipCategory}>{termData.category}</span>
            </div>
            <div className={styles.tooltipContent}>
              <p>{termData.definition}</p>
              {termData.examples && (
                <div className={styles.tooltipExamples}>
                  <strong>Examples:</strong>
                  <ul>
                    {termData.examples.map((example, index) => (
                      <li key={index}>{example}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className={styles.tooltipArrow} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, section = 'overview' }) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'rarity' | 'mechanics' | 'terms' | 'tips' | 'troubleshooting'>(section);

  const sections = {
    overview: {
      title: 'One Piece Spinverse Overview',
      content: (
        <div>
          <h3>Welcome to the Grand Line!</h3>
          <p>
            One Piece Spinverse is a character generator that lets you create unique pirates, marines, 
            and revolutionaries through spinning wheels of fate. Each spin determines a different aspect 
            of your character based on authentic One Piece lore.
          </p>
          <h4>How It Works:</h4>
          <ol>
            <li>Spin wheels to determine character attributes</li>
            <li>Each outcome has different rarity levels</li>
            <li>Rare abilities are harder to obtain but more powerful</li>
            <li>Complete character sheets are generated automatically</li>
            <li>Battle your characters against each other</li>
          </ol>
        </div>
      )
    },
    rarity: {
      title: 'Rarity System',
      content: (
        <div>
          <h3>7-Tier Rarity System</h3>
          <p>All outcomes are weighted by rarity, making powerful abilities appropriately rare:</p>
          <div className={styles.rarityList}>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#8B8B8B' }}></span>
              <strong>Common (35%)</strong> - Basic abilities and common traits
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#4CAF50' }}></span>
              <strong>Uncommon (25%)</strong> - Slightly above average abilities
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#2196F3' }}></span>
              <strong>Rare (15%)</strong> - Notable abilities and traits
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#9C27B0' }}></span>
              <strong>Very Rare (10%)</strong> - Impressive abilities
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#FF9800' }}></span>
              <strong>Epic (8%)</strong> - Exceptional abilities with special effects
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#F44336' }}></span>
              <strong>Legendary (5%)</strong> - Extremely rare abilities with lightning effects
            </div>
            <div className={styles.rarityItem}>
              <span className={styles.rarityColor} style={{ background: '#FFD700' }}></span>
              <strong>Mythic (2%)</strong> - The rarest abilities with royal effects
            </div>
          </div>
        </div>
      )
    },
    mechanics: {
      title: 'Game Mechanics',
      content: (
        <div>
          <h3>Core Mechanics</h3>
          
          <h4>Luck Modifiers</h4>
          <p>Increase your chances of getting rare outcomes:</p>
          <ul>
            <li><strong>Normal (1x):</strong> Standard probabilities</li>
            <li><strong>Blessed (1.5x):</strong> 50% boost to rare outcomes</li>
            <li><strong>Lucky (2x):</strong> Double chance for rare outcomes</li>
            <li><strong>Divine Favor (3x):</strong> Triple chance for rare outcomes</li>
          </ul>

          <h4>Conditional Wheels</h4>
          <p>Some wheels depend on previous results:</p>
          <ul>
            <li><strong>Devil Fruit:</strong> First determine if you have a fruit, then type, then specific fruit</li>
            <li><strong>Weapons:</strong> First determine usage, then weapon type and grade</li>
            <li><strong>Subraces:</strong> Some races have additional subrace wheels</li>
          </ul>

          <h4>Power Calculation</h4>
          <p>Character power is calculated based on:</p>
          <ul>
            <li>Stat tiers (1-7 scale)</li>
            <li>Devil Fruit type and rarity</li>
            <li>Haki levels (0-5 mastery)</li>
            <li>Race bonuses</li>
            <li>Overall rarity bonuses</li>
          </ul>
        </div>
      )
    },
    terms: {
      title: 'One Piece Terms',
      content: (
        <div>
          <h3>Essential One Piece Terms</h3>
          <p>Hover over any highlighted term in the game to see its definition!</p>
          
          <div className={styles.termCategories}>
            {Object.entries(
              Object.entries(onePieceTerms).reduce((acc, [term, data]) => {
                if (!acc[data.category]) acc[data.category] = [];
                acc[data.category].push(term);
                return acc;
              }, {} as Record<string, string[]>)
            ).map(([category, terms]) => (
              <div key={category} className={styles.termCategory}>
                <h4>{category}</h4>
                <div className={styles.termGrid}>
                  {terms.map(term => (
                    <Tooltip key={term} term={term}>
                      <span className={styles.termItem}>{term}</span>
                    </Tooltip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    tips: {
      title: 'Tips & Strategies',
      content: (
        <div>
          <h3>Pro Tips</h3>
          
          <h4>Character Generation</h4>
          <ul>
            <li>Use luck modifiers strategically for the attributes you care about most</li>
            <li>Mythic outcomes have special visual effects - watch for the golden glow!</li>
            <li>Some races like Fishman and Mink have powerful subraces</li>
            <li>Conqueror's Haki is extremely rare but provides massive power boosts</li>
          </ul>

          <h4>Battle System</h4>
          <ul>
            <li>Logia Devil Fruits provide the highest power multipliers</li>
            <li>High-tier stats are more important than having many abilities</li>
            <li>Conqueror's Haki can turn the tide of any battle</li>
            <li>Race bonuses can make a significant difference</li>
          </ul>

          <h4>Power Optimization</h4>
          <ul>
            <li>Focus on getting high stat tiers (5-7) for maximum power</li>
            <li>Mythical Zoan and Logia fruits are the most powerful</li>
            <li>Level 4-5 Haki mastery provides exponential power growth</li>
            <li>Some rare races like Lunarian have built-in power bonuses</li>
          </ul>

          <h4>Collection Strategy</h4>
          <ul>
            <li>Save interesting character combinations for battles</li>
            <li>Try different luck modifier strategies</li>
            <li>Experiment with conditional wheel outcomes</li>
            <li>Build themed character collections (all pirates, all marines, etc.)</li>
          </ul>
        </div>
      )
    },
    troubleshooting: {
      title: 'Troubleshooting',
      content: (
        <div>
          <h3>Common Issues & Solutions</h3>
          
          <h4>Performance Issues</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Wheel spinning is laggy or choppy
            <br />
            <strong>Solution:</strong> The app automatically adjusts effects based on your device performance. Try closing other browser tabs or applications. Check the Performance indicator in the top navigation.
          </div>
          
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Animations are too slow or fast
            <br />
            <strong>Solution:</strong> This is automatically optimized for 60fps. The system adapts to your device - high-end devices get full effects, low-end devices get simplified animations.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Visual effects not showing
            <br />
            <strong>Solution:</strong> Effects are automatically reduced on low-performance devices. Try the "Visual Effects" demo to see what your device supports.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> High memory usage
            <br />
            <strong>Solution:</strong> The app monitors memory usage and clears caches automatically. If issues persist, refresh the page to reset memory usage.
          </div>

          <h4>Character Generation Issues</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Character sheet won't generate
            <br />
            <strong>Solution:</strong> Ensure all required wheels have been spun. Check the browser console (F12) for error messages. The system has automatic error recovery.
          </div>
          
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Conditional wheels not appearing
            <br />
            <strong>Solution:</strong> Some wheels only appear based on previous results (e.g., Devil Fruit type wheel only appears if you have a fruit). This is intentional game design.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Luck modifiers not working
            <br />
            <strong>Solution:</strong> Luck modifiers affect probability, not guarantee outcomes. Higher luck increases chances but doesn't guarantee rare results.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Character seems overpowered/underpowered
            <br />
            <strong>Solution:</strong> This is normal! The rarity system creates diverse power levels. Use the Battle System to compare characters fairly.
          </div>

          <h4>Battle System Issues</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Battle calculations seem incorrect
            <br />
            <strong>Solution:</strong> Power calculations consider all attributes with complex scaling. Stat tiers have exponential effects, and rare abilities provide major bonuses.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Weaker character won the battle
            <br />
            <strong>Solution:</strong> Battles use probability based on power levels. A weaker character can still win, just like in One Piece! Check the battle log for details.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Battle results are inconsistent
            <br />
            <strong>Solution:</strong> Each battle is a new probability calculation. The same characters can have different outcomes, adding excitement and realism.
          </div>

          <h4>Data & Storage Issues</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Characters not saving
            <br />
            <strong>Solution:</strong> The app uses browser localStorage. Ensure you're not in incognito mode, have sufficient storage space, and localStorage is enabled.
          </div>
          
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Import/Export not working
            <br />
            <strong>Solution:</strong> Ensure the file is a valid JSON character sheet. Check file permissions and that the file wasn't corrupted during download.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Lost character data
            <br />
            <strong>Solution:</strong> Character data is stored locally in your browser. Clearing browser data or using incognito mode will lose characters. Always export important characters.
          </div>

          <h4>One Piece Lore Issues</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Character combinations seem impossible
            <br />
            <strong>Solution:</strong> The system includes lore validation with warnings. Some combinations are rare but possible in the One Piece world's vast universe.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Bounty doesn't match character power
            <br />
            <strong>Solution:</strong> Bounties reflect threat level, not just power. The system considers all factors including allegiance, abilities, and lore accuracy.
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Problem:</strong> Race/Devil Fruit combinations seem wrong
            <br />
            <strong>Solution:</strong> The system follows One Piece lore but allows rare combinations. Check the character validation warnings for lore feedback.
          </div>

          <h4>Browser Compatibility</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Recommended Browsers:</strong> Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
            <br />
            <strong>Required Features:</strong> Canvas API, localStorage, ES6 support, WebGL (for advanced effects)
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Mobile Support:</strong> Optimized for touch devices with responsive design
            <br />
            <strong>Note:</strong> Some advanced visual effects may be reduced on mobile for better performance
          </div>

          <h4>Accessibility Features</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Keyboard Navigation:</strong> All interactive elements support keyboard navigation
            <br />
            <strong>Screen Readers:</strong> ARIA labels and semantic HTML for screen reader compatibility
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Reduced Motion:</strong> Respects prefers-reduced-motion settings
            <br />
            <strong>High Contrast:</strong> Supports high contrast mode for better visibility
          </div>

          <h4>Advanced Troubleshooting</h4>
          <div className={styles.troubleshootingItem}>
            <strong>Console Errors:</strong> Open browser console (F12) to see detailed error messages
            <br />
            <strong>Performance Monitoring:</strong> Use the Performance button to see real-time performance metrics
          </div>

          <div className={styles.troubleshootingItem}>
            <strong>Error Recovery:</strong> The system automatically attempts to recover from errors
            <br />
            <strong>Fallback Systems:</strong> Graceful degradation ensures core functionality works on all devices
          </div>

          <h4>Getting Help</h4>
          <p>If you continue experiencing issues:</p>
          <ul>
            <li>Check the browser console (F12) for detailed error messages</li>
            <li>Try refreshing the page or clearing browser cache (Ctrl+F5)</li>
            <li>Ensure JavaScript is enabled and not blocked</li>
            <li>Try a different browser or device to isolate the issue</li>
            <li>Check if your browser supports all required features</li>
            <li>Disable browser extensions that might interfere</li>
            <li>Ensure you have sufficient system resources (RAM, CPU)</li>
          </ul>

          <h4>Performance Tips</h4>
          <ul>
            <li>Close unnecessary browser tabs to free up memory</li>
            <li>Use the latest version of your browser</li>
            <li>Enable hardware acceleration in browser settings</li>
            <li>On mobile, close other apps to free up resources</li>
            <li>The app automatically optimizes for your device performance</li>
          </ul>
        </div>
      )
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.helpOverlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.helpModal}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.helpHeader}>
              <h2>One Piece Spinverse Help</h2>
              <button className={styles.closeButton} onClick={onClose}>
                ✕
              </button>
            </div>

            <div className={styles.helpContent}>
              <nav className={styles.helpNav}>
                {Object.entries(sections).map(([key, section]) => (
                  <button
                    key={key}
                    className={`${styles.navButton} ${activeSection === key ? styles.active : ''}`}
                    onClick={() => setActiveSection(key as keyof typeof sections)}
                  >
                    {section.title}
                  </button>
                ))}
              </nav>

              <div className={styles.helpSection}>
                {sections[activeSection as keyof typeof sections].content}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Hook for managing help system
export const useHelpSystem = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpSection, setHelpSection] = useState<HelpModalProps['section']>('overview');

  const openHelp = (section: HelpModalProps['section'] = 'overview') => {
    setHelpSection(section);
    setIsHelpOpen(true);
  };

  const closeHelp = () => {
    setIsHelpOpen(false);
  };

  return {
    isHelpOpen,
    helpSection,
    openHelp,
    closeHelp
  };
};

export default HelpModal;
export { Tooltip };