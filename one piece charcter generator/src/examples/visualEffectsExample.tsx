import React, { useState } from 'react';
import WheelComponent from '../components/Wheel/WheelComponent';
import { OnePieceButton, OnePieceCard, OnePieceBadge, OnePieceProgressBar, OnePieceLoading } from '../components/UI/OnePieceTheme';
import VisualEffects from '../components/UI/VisualEffects';
import { soundEffects } from '../utils/soundEffects';
import { WheelItem, WheelCategory, RarityTier } from '../types/core';

const VisualEffectsExample: React.FC = () => {
  const [selectedRarity, setSelectedRarity] = useState<RarityTier>(RarityTier.MYTHIC);
  const [showEffects, setShowEffects] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Sample wheel items with different rarities for testing
  const sampleWheelItems: WheelItem[] = [
    {
      id: 'common-1',
      name: 'Basic Sword',
      rarity: RarityTier.COMMON,
      probability: 35,
      icon: '⚔️',
      color: '#9ca3af'
    },
    {
      id: 'uncommon-1',
      name: 'Steel Blade',
      rarity: RarityTier.UNCOMMON,
      probability: 25,
      icon: '🗡️',
      color: '#10b981'
    },
    {
      id: 'rare-1',
      name: 'Cursed Katana',
      rarity: RarityTier.RARE,
      probability: 15,
      icon: '⚔️',
      color: '#3b82f6'
    },
    {
      id: 'very-rare-1',
      name: 'Demon Blade',
      rarity: RarityTier.VERY_RARE,
      probability: 10,
      icon: '🗡️',
      color: '#8b5cf6'
    },
    {
      id: 'epic-1',
      name: 'Legendary Cutlass',
      rarity: RarityTier.EPIC,
      probability: 8,
      icon: '⚔️',
      color: '#f59e0b'
    },
    {
      id: 'legendary-1',
      name: 'Supreme Grade Blade',
      rarity: RarityTier.LEGENDARY,
      probability: 5,
      icon: '🗡️',
      color: '#f97316'
    },
    {
      id: 'mythic-1',
      name: 'Yoru (Black Blade)',
      rarity: RarityTier.MYTHIC,
      probability: 2,
      icon: '⚔️',
      color: '#fbbf24'
    }
  ];

  const handleSpinComplete = (result: WheelItem) => {
    console.log('Spin completed with result:', result);
    setSelectedRarity(result.rarity);
    setShowEffects(true);
    
    // Reset effects after 5 seconds
    setTimeout(() => {
      setShowEffects(false);
    }, 5000);
  };

  const testSoundEffect = (rarity: RarityTier) => {
    soundEffects.playRaritySound(rarity);
  };

  const testSpecialSounds = () => {
    soundEffects.playDevilFruitSound('Mythical Zoan');
    setTimeout(() => soundEffects.playHakiSound('Conquerors'), 1000);
    setTimeout(() => soundEffects.playVictorySound(), 2000);
  };

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 className="pirate-font" style={{ textAlign: 'center', marginBottom: '30px', fontSize: '2.5rem' }}>
        🏴‍☠️ One Piece Visual Effects Showcase 🏴‍☠️
      </h1>

      {/* Wheel Component with Visual Effects */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <WheelComponent
          items={sampleWheelItems}
          onSpinComplete={handleSpinComplete}
          wheelId="demo-wheel"
          category={WheelCategory.WEAPON}
          size={350}
        />
      </div>

      {/* One Piece Themed UI Components */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        
        {/* Wanted Poster Card */}
        <OnePieceCard title="Monkey D. Luffy" variant="wanted-poster">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '10px' }}>👒</div>
            <h3>Captain of the Straw Hat Pirates</h3>
            <OnePieceBadge rarity="mythic" showGlow={true}>
              YONKO
            </OnePieceBadge>
            <OnePieceProgressBar 
              progress={95} 
              label="Bounty Progress" 
              variant="bounty" 
              animated={true}
            />
            <p style={{ marginTop: '10px', fontSize: '1.2rem', fontWeight: 'bold' }}>
              ₿ 3,000,000,000
            </p>
          </div>
        </OnePieceCard>

        {/* Devil Fruit Card */}
        <OnePieceCard title="Gomu Gomu no Mi" variant="devil-fruit">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🍎</div>
            <h3>Paramecia Type</h3>
            <OnePieceBadge rarity="legendary" showGlow={false}>
              AWAKENED
            </OnePieceBadge>
            <OnePieceProgressBar 
              progress={100} 
              label="Mastery Level" 
              variant="power" 
              animated={true}
            />
            <p style={{ marginTop: '10px' }}>
              Grants rubber properties to the user's body
            </p>
          </div>
        </OnePieceCard>

        {/* Haki Card */}
        <OnePieceCard title="Conqueror's Haki" variant="bounty">
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '10px' }}>👑</div>
            <h3>Supreme King's Will</h3>
            <OnePieceBadge rarity="mythic" showGlow={true}>
              ADVANCED
            </OnePieceBadge>
            <OnePieceProgressBar 
              progress={88} 
              label="Haki Mastery" 
              variant="haki" 
              animated={true}
            />
            <p style={{ marginTop: '10px' }}>
              The rarest form of Haki possessed by only one in a million
            </p>
          </div>
        </OnePieceCard>
      </div>

      {/* Interactive Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
        <OnePieceButton variant="pirate" onClick={() => testSoundEffect(RarityTier.COMMON)}>
          🎵 Common Sound
        </OnePieceButton>
        <OnePieceButton variant="marine" onClick={() => testSoundEffect(RarityTier.RARE)}>
          🎵 Rare Sound
        </OnePieceButton>
        <OnePieceButton variant="revolutionary" onClick={() => testSoundEffect(RarityTier.EPIC)}>
          🎵 Epic Sound
        </OnePieceButton>
        <OnePieceButton variant="yonko" onClick={() => testSoundEffect(RarityTier.MYTHIC)}>
          🎵 Mythic Sound
        </OnePieceButton>
        <OnePieceButton variant="pirate" onClick={testSpecialSounds}>
          🎵 Special Effects
        </OnePieceButton>
        <OnePieceButton variant="marine" onClick={simulateLoading} disabled={isLoading}>
          {isLoading ? 'Loading...' : '⚡ Test Loading'}
        </OnePieceButton>
      </div>

      {/* Visual Effects Demo */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <OnePieceCard title="Visual Effects Demo" variant="treasure-map">
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <VisualEffects 
              rarity={selectedRarity} 
              isActive={showEffects} 
              effectType="result"
            >
              <div style={{ 
                fontSize: '6rem', 
                marginBottom: '20px',
                filter: showEffects ? 'brightness(1.2) saturate(1.3)' : 'none',
                transition: 'all 0.3s ease'
              }}>
                {selectedRarity === RarityTier.MYTHIC ? '👑' : 
                 selectedRarity === RarityTier.LEGENDARY ? '⚡' : 
                 selectedRarity === RarityTier.EPIC ? '✨' : '💎'}
              </div>
            </VisualEffects>
            
            <OnePieceBadge rarity={selectedRarity} showGlow={showEffects}>
              {selectedRarity.replace('_', ' ').toUpperCase()}
            </OnePieceBadge>
            
            <div style={{ marginTop: '20px' }}>
              <OnePieceButton 
                variant="yonko" 
                onClick={() => setShowEffects(!showEffects)}
              >
                {showEffects ? 'Stop Effects' : 'Start Effects'}
              </OnePieceButton>
            </div>
          </div>
        </OnePieceCard>
      </div>

      {/* Loading Demo */}
      {isLoading && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <OnePieceLoading 
            message="Searching for the One Piece..." 
            variant="treasure"
          />
        </div>
      )}

      {/* Rarity Showcase */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px', marginBottom: '40px' }}>
        {Object.values(RarityTier).map((rarity) => (
          <div key={rarity} style={{ textAlign: 'center', padding: '15px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
            <OnePieceBadge rarity={rarity} showGlow={selectedRarity === rarity && showEffects}>
              {rarity.replace('_', ' ').toUpperCase()}
            </OnePieceBadge>
            <div style={{ marginTop: '10px' }}>
              <OnePieceButton 
                size="small" 
                variant="pirate" 
                onClick={() => {
                  setSelectedRarity(rarity);
                  testSoundEffect(rarity);
                }}
              >
                Test
              </OnePieceButton>
            </div>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <OnePieceCard title="How to Test" variant="treasure-map">
        <div style={{ lineHeight: '1.6' }}>
          <h4 style={{ marginBottom: '10px', color: '#fbbf24' }}>🎯 Wheel Spinning:</h4>
          <p>• Click "SPIN!" on the wheel above to see visual effects and hear sounds</p>
          <p>• Higher rarity results trigger more spectacular effects</p>
          
          <h4 style={{ marginTop: '20px', marginBottom: '10px', color: '#fbbf24' }}>🎵 Sound Effects:</h4>
          <p>• Click the sound buttons to test different rarity audio feedback</p>
          <p>• "Special Effects" plays Devil Fruit, Haki, and Victory sounds</p>
          
          <h4 style={{ marginTop: '20px', marginBottom: '10px', color: '#fbbf24' }}>✨ Visual Effects:</h4>
          <p>• Epic, Legendary, and Mythic rarities show particle effects</p>
          <p>• Conqueror's Haki effect for Mythic results</p>
          <p>• Lightning effects for Legendary outcomes</p>
          
          <h4 style={{ marginTop: '20px', marginBottom: '10px', color: '#fbbf24' }}>📱 Mobile Optimized:</h4>
          <p>• All effects are responsive and touch-friendly</p>
          <p>• Reduced motion support for accessibility</p>
        </div>
      </OnePieceCard>
    </div>
  );
};

export default VisualEffectsExample;