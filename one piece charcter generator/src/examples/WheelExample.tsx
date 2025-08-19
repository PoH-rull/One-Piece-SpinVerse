import React, { useState } from 'react';
import WheelComponent from '../components/Wheel/WheelComponent';
import { createStatWheelItems } from '../data/statTiers';
import { WheelCategory, WheelItem } from '../types/core';

const WheelExample: React.FC = () => {
  const [selectedResult, setSelectedResult] = useState<WheelItem | null>(null);
  const [currentStatType, setCurrentStatType] = useState<'strength' | 'speed' | 'endurance' | 'intelligence' | 'battleIQ' | 'luck'>('strength');

  const handleSpinComplete = (result: WheelItem) => {
    setSelectedResult(result);
    console.log('Wheel spin result:', result);
  };

  const statItems = createStatWheelItems(currentStatType);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>One Piece Wheel Component Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="stat-select">Select Stat Type: </label>
        <select 
          id="stat-select"
          value={currentStatType} 
          onChange={(e) => setCurrentStatType(e.target.value as any)}
          style={{ padding: '5px', marginLeft: '10px' }}
        >
          <option value="strength">Strength</option>
          <option value="speed">Speed</option>
          <option value="endurance">Endurance</option>
          <option value="intelligence">Intelligence</option>
          <option value="battleIQ">Battle IQ</option>
          <option value="luck">Luck</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <WheelComponent
          items={statItems}
          wheelId={`${currentStatType}-example`}
          category={WheelCategory.STATS}
          onSpinComplete={handleSpinComplete}
          size={350}
        />

        <div style={{ flex: '1', minWidth: '300px' }}>
          <h3>Wheel Information</h3>
          <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
            <p><strong>Stat Type:</strong> {currentStatType.toUpperCase()}</p>
            <p><strong>Total Items:</strong> {statItems.length}</p>
            <p><strong>Probability Distribution:</strong></p>
            <ul style={{ fontSize: '0.9rem' }}>
              {statItems.map((item, index) => (
                <li key={item.id} style={{ marginBottom: '5px' }}>
                  <span style={{ color: item.color, fontWeight: 'bold' }}>
                    Tier {item.tier}: {item.name}
                  </span>
                  {' '}({item.probability.toFixed(1)}% - {item.rarity.replace('_', ' ').toUpperCase()})
                </li>
              ))}
            </ul>
          </div>

          {selectedResult && (
            <div style={{ marginTop: '20px' }}>
              <h3>Last Result</h3>
              <div style={{ 
                background: selectedResult.color + '20', 
                border: `2px solid ${selectedResult.color}`,
                padding: '15px', 
                borderRadius: '8px' 
              }}>
                <p><strong>Result:</strong> {selectedResult.name}</p>
                <p><strong>Tier:</strong> {selectedResult.tier}</p>
                <p><strong>Rarity:</strong> {selectedResult.rarity.replace('_', ' ').toUpperCase()}</p>
                <p><strong>Probability:</strong> {selectedResult.probability.toFixed(1)}%</p>
                <p><strong>Power Level:</strong> {selectedResult.powerLevel}</p>
                <p><strong>Icon:</strong> {selectedResult.icon}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '30px' }}>
        <h3>How to Use</h3>
        <ol>
          <li>Select a stat type from the dropdown above</li>
          <li>Click the "SPIN!" button to start the wheel animation</li>
          <li>Watch the wheel spin with realistic deceleration for 2-4 seconds</li>
          <li>The wheel uses a 7-tier rarity system with probability-based slice sizes</li>
          <li>Higher tier results (like Tier 7 "Mythic") have smaller slices and lower probability</li>
          <li>Each stat type has themed labels (e.g., Speed: Snail → Omnipresent)</li>
          <li>The selected result will be highlighted with a golden glow effect</li>
        </ol>
      </div>
    </div>
  );
};

export default WheelExample;