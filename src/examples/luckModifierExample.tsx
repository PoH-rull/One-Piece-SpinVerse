// Example usage of the Luck Modifier system

import React, { useState } from 'react';
import { LuckModifierProvider } from '../contexts/LuckModifierContext';
import LuckModifier from '../components/UI/LuckModifier';
import WheelComponent from '../components/Wheel/WheelComponent';
import { WheelItem, WheelCategory, RarityTier } from '../types/core';
import { getDefaultLuckModifier, LUCK_MODIFIERS } from '../data/luckModifiers';

// Example wheel items with different rarities
const exampleWheelItems: WheelItem[] = [
  {
    id: 'common-1',
    name: 'Common Item',
    rarity: RarityTier.COMMON,
    probability: 35,
    icon: '⚪',
    color: '#8B8B8B'
  },
  {
    id: 'uncommon-1',
    name: 'Uncommon Item',
    rarity: RarityTier.UNCOMMON,
    probability: 25,
    icon: '🟢',
    color: '#4CAF50'
  },
  {
    id: 'rare-1',
    name: 'Rare Item',
    rarity: RarityTier.RARE,
    probability: 15,
    icon: '🔵',
    color: '#2196F3'
  },
  {
    id: 'very-rare-1',
    name: 'Very Rare Item',
    rarity: RarityTier.VERY_RARE,
    probability: 10,
    icon: '🟣',
    color: '#9C27B0'
  },
  {
    id: 'epic-1',
    name: 'Epic Item',
    rarity: RarityTier.EPIC,
    probability: 8,
    icon: '🟠',
    color: '#FF9800'
  },
  {
    id: 'legendary-1',
    name: 'Legendary Item',
    rarity: RarityTier.LEGENDARY,
    probability: 5,
    icon: '🔴',
    color: '#F44336'
  },
  {
    id: 'mythic-1',
    name: 'Mythic Item',
    rarity: RarityTier.MYTHIC,
    probability: 2,
    icon: '🟡',
    color: '#FFD700'
  }
];

const LuckModifierExample: React.FC = () => {
  const [selectedModifier, setSelectedModifier] = useState(getDefaultLuckModifier());
  const [spinResults, setSpinResults] = useState<WheelItem[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleSpinComplete = (result: WheelItem) => {
    setSpinResults(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 results
    setIsSpinning(false);
  };

  const handleSpinStart = () => {
    setIsSpinning(true);
  };

  const clearResults = () => {
    setSpinResults([]);
  };

  const getRarityStats = () => {
    const stats: Record<string, number> = {};
    spinResults.forEach(result => {
      stats[result.rarity] = (stats[result.rarity] || 0) + 1;
    });
    return stats;
  };

  return (
    <LuckModifierProvider>
      <div style={{ 
        padding: '20px', 
        maxWidth: '1200px', 
        margin: '0 auto',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
        minHeight: '100vh',
        color: 'white'
      }}>
        <h1 style={{ textAlign: 'center', color: '#e94560', marginBottom: '30px' }}>
          One Piece Luck Modifier System Demo
        </h1>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
          gap: '30px',
          alignItems: 'start'
        }}>
          {/* Luck Modifier Controls */}
          <div>
            <LuckModifier
              selectedModifier={selectedModifier}
              onModifierChange={setSelectedModifier}
              showProbabilityPreview={true}
            />
            
            {/* Quick Luck Buttons */}
            <div style={{ 
              marginTop: '20px', 
              display: 'flex', 
              gap: '10px', 
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              {LUCK_MODIFIERS.map(modifier => (
                <button
                  key={modifier.id}
                  onClick={() => setSelectedModifier(modifier)}
                  style={{
                    padding: '8px 16px',
                    border: selectedModifier.id === modifier.id ? '2px solid #e94560' : '1px solid #666',
                    background: selectedModifier.id === modifier.id ? 'rgba(233, 69, 96, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  {modifier.name} ({modifier.multiplier}x)
                </button>
              ))}
            </div>
          </div>

          {/* Wheel Component */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <WheelComponent
              items={exampleWheelItems}
              onSpinComplete={handleSpinComplete}
              onSpinStart={handleSpinStart}
              luckModifier={selectedModifier.multiplier}
              isSpinning={isSpinning}
              wheelId="luck-demo"
              category={WheelCategory.STATS}
              size={320}
            />
          </div>
        </div>

        {/* Results Section */}
        <div style={{ marginTop: '40px' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <h2 style={{ color: '#e94560', margin: 0 }}>
              Spin Results ({spinResults.length} spins)
            </h2>
            <button
              onClick={clearResults}
              disabled={spinResults.length === 0}
              style={{
                padding: '8px 16px',
                background: '#e94560',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: spinResults.length === 0 ? 'not-allowed' : 'pointer',
                opacity: spinResults.length === 0 ? 0.5 : 1
              }}
            >
              Clear Results
            </button>
          </div>

          {/* Statistics */}
          {spinResults.length > 0 && (
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.1)', 
              padding: '20px', 
              borderRadius: '10px',
              marginBottom: '20px'
            }}>
              <h3 style={{ color: '#f39c12', marginBottom: '15px' }}>Rarity Statistics</h3>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
                gap: '10px'
              }}>
                {Object.entries(getRarityStats()).map(([rarity, count]) => (
                  <div key={rarity} style={{ 
                    background: 'rgba(0, 0, 0, 0.3)', 
                    padding: '10px', 
                    borderRadius: '6px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
                      {rarity.replace('_', ' ')}
                    </div>
                    <div style={{ fontSize: '1.2rem', color: '#27ae60' }}>
                      {count} ({((count / spinResults.length) * 100).toFixed(1)}%)
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Results */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
            gap: '15px'
          }}>
            {spinResults.map((result, index) => (
              <div
                key={`${result.id}-${index}`}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  padding: '15px',
                  borderRadius: '8px',
                  border: `2px solid ${result.color}`,
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
                  {result.icon}
                </div>
                <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                  {result.name}
                </div>
                <div style={{ 
                  color: result.color, 
                  fontSize: '0.9rem',
                  textTransform: 'capitalize'
                }}>
                  {result.rarity.replace('_', ' ')}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#aaa', marginTop: '5px' }}>
                  Spin #{spinResults.length - index}
                </div>
              </div>
            ))}
          </div>

          {spinResults.length === 0 && (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px', 
              color: '#666',
              fontStyle: 'italic'
            }}>
              Spin the wheel to see results! Try different luck modifiers to see how they affect the outcomes.
            </div>
          )}
        </div>

        {/* Instructions */}
        <div style={{ 
          marginTop: '40px', 
          background: 'rgba(255, 255, 255, 0.05)', 
          padding: '20px', 
          borderRadius: '10px'
        }}>
          <h3 style={{ color: '#3498db', marginBottom: '15px' }}>How to Use</h3>
          <ul style={{ lineHeight: '1.6' }}>
            <li>Select different luck modifiers to see how they affect probability distributions</li>
            <li>The probability preview shows how mythic rarity chances change with each modifier</li>
            <li>Spin the wheel multiple times to observe the statistical differences</li>
            <li>Higher luck modifiers increase chances for rare outcomes while reducing common ones</li>
            <li>Visual effects become more prominent with higher luck multipliers</li>
          </ul>
        </div>
      </div>
    </LuckModifierProvider>
  );
};

export default LuckModifierExample;