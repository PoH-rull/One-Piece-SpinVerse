import React, { useState, useCallback, useEffect } from 'react';
import { OnePieceCharacter } from '../../types/character';
import { BattleResult } from '../../types/battle';
import { loadCharacterCollection } from '../../utils/characterStorage';
import { comparePowerLevels, BattleAnalysis, getPowerLevelCategory } from '../../utils/powerCalculation';
import WheelComponent from '../Wheel/WheelComponent';
import { WheelItem, WheelCategory, RarityTier } from '../../types/core';
import styles from './BattleSystem.module.scss';

interface BattleSystemProps {
  onBattleComplete?: (result: BattleResult) => void;
}

interface BattleWheelItem extends WheelItem {
  isWinner: boolean;
  character: OnePieceCharacter;
}

const BattleSystem: React.FC<BattleSystemProps> = ({ onBattleComplete }) => {
  const [characters, setCharacters] = useState<OnePieceCharacter[]>([]);
  const [selectedCharacter1, setSelectedCharacter1] = useState<OnePieceCharacter | null>(null);
  const [selectedCharacter2, setSelectedCharacter2] = useState<OnePieceCharacter | null>(null);
  const [battleAnalysis, setBattleAnalysis] = useState<BattleAnalysis | null>(null);
  const [battleWheelItems, setBattleWheelItems] = useState<BattleWheelItem[]>([]);
  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [isWheelSpinning, setIsWheelSpinning] = useState(false);
  const [showBattleWheel, setShowBattleWheel] = useState(false);

  // Load characters on component mount
  useEffect(() => {
    const loadedCharacters = loadCharacterCollection();
    setCharacters(loadedCharacters);
  }, []);

  // Generate battle analysis when both characters are selected
  useEffect(() => {
    if (selectedCharacter1 && selectedCharacter2) {
      const analysis = comparePowerLevels(selectedCharacter1, selectedCharacter2);
      setBattleAnalysis(analysis);
      
      // Create battle wheel items based on power analysis
      const wheelItems = createBattleWheelItems(selectedCharacter1, selectedCharacter2, analysis);
      setBattleWheelItems(wheelItems);
    } else {
      setBattleAnalysis(null);
      setBattleWheelItems([]);
    }
  }, [selectedCharacter1, selectedCharacter2]);

  const createBattleWheelItems = useCallback((
    char1: OnePieceCharacter, 
    char2: OnePieceCharacter, 
    analysis: BattleAnalysis
  ): BattleWheelItem[] => {
    const winProbability = analysis.winProbability;
    const loseProbability = 1 - winProbability;

    // Determine which character is stronger
    const isChar1Stronger = analysis.stronger.id === char1.id;
    
    return [
      {
        id: `winner-${analysis.stronger.id}`,
        name: `${analysis.stronger.name} Wins!`,
        rarity: winProbability > 0.9 ? RarityTier.COMMON : winProbability > 0.8 ? RarityTier.UNCOMMON : winProbability > 0.7 ? RarityTier.RARE : RarityTier.VERY_RARE,
        probability: winProbability * 100,
        icon: '👑',
        color: '#FFD700',
        powerLevel: analysis.stronger.overallPower,
        isWinner: true,
        character: analysis.stronger
      },
      {
        id: `loser-${analysis.weaker.id}`,
        name: `${analysis.weaker.name} Wins!`,
        rarity: loseProbability > 0.4 ? RarityTier.RARE : loseProbability > 0.2 ? RarityTier.VERY_RARE : loseProbability > 0.1 ? RarityTier.EPIC : RarityTier.LEGENDARY,
        probability: loseProbability * 100,
        icon: '⚔️',
        color: '#FF6B6B',
        powerLevel: analysis.weaker.overallPower,
        isWinner: false,
        character: analysis.weaker
      }
    ];
  }, []);

  const generateBattleLog = useCallback((
    winner: OnePieceCharacter,
    loser: OnePieceCharacter,
    analysis: BattleAnalysis
  ): string[] => {
    const log: string[] = [];
    
    log.push(`🏴‍☠️ BATTLE BEGINS: ${winner.name} vs ${loser.name}!`);
    log.push('');
    
    // Power level comparison
    const winnerPowerCategory = getPowerLevelCategory(winner.overallPower);
    const loserPowerCategory = getPowerLevelCategory(loser.overallPower);
    
    log.push(`💪 Power Levels:`);
    log.push(`   ${winner.name}: ${winner.overallPower} (${winnerPowerCategory.category})`);
    log.push(`   ${loser.name}: ${loser.overallPower} (${loserPowerCategory.category})`);
    log.push('');
    
    // Battle factors
    log.push(`⚔️ Battle Analysis:`);
    log.push(`   Power Gap: ${analysis.battleFactors.powerGap}`);
    log.push(`   Win Probability: ${(analysis.winProbability * 100).toFixed(1)}%`);
    log.push('');
    
    // Key advantages
    if (analysis.battleFactors.keyAdvantages.length > 0) {
      log.push(`🌟 Key Advantages for ${winner.name}:`);
      analysis.battleFactors.keyAdvantages.forEach(advantage => {
        log.push(`   • ${advantage}`);
      });
      log.push('');
    }
    
    // Power breakdown
    const winnerBreakdown = analysis.powerBreakdown.character1.character?.id === winner.id 
      ? analysis.powerBreakdown.character1 
      : analysis.powerBreakdown.character2;
    
    log.push(`📊 ${winner.name}'s Power Breakdown:`);
    log.push(`   Base Stats: ${winnerBreakdown.breakdown.baseStats}`);
    if (winnerBreakdown.breakdown.devilFruit > 0) {
      log.push(`   Devil Fruit: +${winnerBreakdown.breakdown.devilFruit}`);
    }
    if (winnerBreakdown.breakdown.haki > 0) {
      log.push(`   Haki: +${winnerBreakdown.breakdown.haki}`);
    }
    if (winnerBreakdown.breakdown.race > 0) {
      log.push(`   Race Bonus: +${winnerBreakdown.breakdown.race}`);
    }
    if (winnerBreakdown.breakdown.weapon > 0) {
      log.push(`   Weapon: +${winnerBreakdown.breakdown.weapon}`);
    }
    if (winnerBreakdown.breakdown.willOfD > 0) {
      log.push(`   Will of D.: +${winnerBreakdown.breakdown.willOfD}`);
    }
    log.push(`   Rarity Bonus: +${winnerBreakdown.rarityBonus}`);
    log.push('');
    
    // Battle outcome
    log.push(`🏆 BATTLE RESULT:`);
    log.push(`   ${analysis.battleFactors.battleOutcome}`);
    log.push(`   Winner: ${winner.name}!`);
    
    return log;
  }, []);

  const handleCharacter1Select = useCallback((character: OnePieceCharacter) => {
    setSelectedCharacter1(character);
    setBattleResult(null);
    setBattleLog([]);
    setShowBattleWheel(false);
  }, []);

  const handleCharacter2Select = useCallback((character: OnePieceCharacter) => {
    setSelectedCharacter2(character);
    setBattleResult(null);
    setBattleLog([]);
    setShowBattleWheel(false);
  }, []);

  const handleStartBattle = useCallback(() => {
    if (!selectedCharacter1 || !selectedCharacter2 || !battleAnalysis) return;
    
    setShowBattleWheel(true);
    setBattleResult(null);
    setBattleLog([]);
  }, [selectedCharacter1, selectedCharacter2, battleAnalysis]);

  const handleBattleWheelComplete = useCallback((result: WheelItem) => {
    if (!selectedCharacter1 || !selectedCharacter2 || !battleAnalysis) return;
    
    const battleWheelResult = result as BattleWheelItem;
    const winner = battleWheelResult.character;
    const loser = winner.id === selectedCharacter1.id ? selectedCharacter2 : selectedCharacter1;
    
    // Generate battle log
    const log = generateBattleLog(winner, loser, battleAnalysis);
    setBattleLog(log);
    
    // Create battle result
    const battleResult: BattleResult = {
      winner,
      loser,
      powerDifference: battleAnalysis.powerDifference,
      battleLog: log,
      winProbability: battleAnalysis.winProbability
    };
    
    setBattleResult(battleResult);
    
    if (onBattleComplete) {
      onBattleComplete(battleResult);
    }
  }, [selectedCharacter1, selectedCharacter2, battleAnalysis, generateBattleLog, onBattleComplete]);

  const handleWheelSpinStart = useCallback(() => {
    setIsWheelSpinning(true);
  }, []);

  const handleWheelSpinComplete = useCallback((result: WheelItem) => {
    setIsWheelSpinning(false);
    handleBattleWheelComplete(result);
  }, [handleBattleWheelComplete]);

  const resetBattle = useCallback(() => {
    setSelectedCharacter1(null);
    setSelectedCharacter2(null);
    setBattleAnalysis(null);
    setBattleResult(null);
    setBattleLog([]);
    setShowBattleWheel(false);
    setIsWheelSpinning(false);
  }, []);

  if (characters.length === 0) {
    return (
      <div className={styles.battleSystem}>
        <div className={styles.emptyState}>
          <h2>No Characters Available</h2>
          <p>You need at least 2 characters to start a battle.</p>
          <p>Create some characters first using the Character Generator!</p>
        </div>
      </div>
    );
  }

  if (characters.length < 2) {
    return (
      <div className={styles.battleSystem}>
        <div className={styles.emptyState}>
          <h2>Need More Characters</h2>
          <p>You have {characters.length} character(s), but need at least 2 to battle.</p>
          <p>Create more characters using the Character Generator!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.battleSystem}>
      <div className={styles.battleHeader}>
        <h1>⚔️ One Piece Battle Arena ⚔️</h1>
        <p>Select two characters to see who would win in an epic battle!</p>
      </div>

      <div className={styles.characterSelection}>
        <div className={styles.characterSelector}>
          <h3>Fighter 1</h3>
          <select 
            value={selectedCharacter1?.id || ''} 
            onChange={(e) => {
              const character = characters.find(c => c.id === e.target.value);
              if (character) handleCharacter1Select(character);
            }}
            className={styles.characterSelect}
          >
            <option value="">Select Character 1</option>
            {characters.map(character => (
              <option 
                key={character.id} 
                value={character.id}
                disabled={character.id === selectedCharacter2?.id}
              >
                {character.name} (Power: {character.overallPower})
              </option>
            ))}
          </select>
          
          {selectedCharacter1 && (
            <div className={styles.characterCard}>
              <h4>{selectedCharacter1.name}</h4>
              <div className={styles.characterStats}>
                <p><strong>Race:</strong> {selectedCharacter1.race.mainRace.name}</p>
                <p><strong>Power Level:</strong> {selectedCharacter1.overallPower}</p>
                <p><strong>Bounty:</strong> {selectedCharacter1.bounty.toLocaleString()} Berry</p>
                {selectedCharacter1.devilFruit?.hasFruit && (
                  <p><strong>Devil Fruit:</strong> {selectedCharacter1.devilFruit.type}</p>
                )}
                {selectedCharacter1.haki.conquerors && (
                  <p><strong>Conqueror's Haki:</strong> Level {selectedCharacter1.haki.conquerors.level}</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className={styles.vsIndicator}>
          <span>VS</span>
        </div>

        <div className={styles.characterSelector}>
          <h3>Fighter 2</h3>
          <select 
            value={selectedCharacter2?.id || ''} 
            onChange={(e) => {
              const character = characters.find(c => c.id === e.target.value);
              if (character) handleCharacter2Select(character);
            }}
            className={styles.characterSelect}
          >
            <option value="">Select Character 2</option>
            {characters.map(character => (
              <option 
                key={character.id} 
                value={character.id}
                disabled={character.id === selectedCharacter1?.id}
              >
                {character.name} (Power: {character.overallPower})
              </option>
            ))}
          </select>
          
          {selectedCharacter2 && (
            <div className={styles.characterCard}>
              <h4>{selectedCharacter2.name}</h4>
              <div className={styles.characterStats}>
                <p><strong>Race:</strong> {selectedCharacter2.race.mainRace.name}</p>
                <p><strong>Power Level:</strong> {selectedCharacter2.overallPower}</p>
                <p><strong>Bounty:</strong> {selectedCharacter2.bounty.toLocaleString()} Berry</p>
                {selectedCharacter2.devilFruit?.hasFruit && (
                  <p><strong>Devil Fruit:</strong> {selectedCharacter2.devilFruit.type}</p>
                )}
                {selectedCharacter2.haki.conquerors && (
                  <p><strong>Conqueror's Haki:</strong> Level {selectedCharacter2.haki.conquerors.level}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {battleAnalysis && (
        <div className={styles.battleAnalysis}>
          <h3>📊 Battle Analysis</h3>
          <div className={styles.analysisGrid}>
            <div className={styles.analysisCard}>
              <h4>Power Comparison</h4>
              <p><strong>Stronger:</strong> {battleAnalysis.stronger.name} ({battleAnalysis.stronger.overallPower})</p>
              <p><strong>Weaker:</strong> {battleAnalysis.weaker.name} ({battleAnalysis.weaker.overallPower})</p>
              <p><strong>Power Gap:</strong> {battleAnalysis.battleFactors.powerGap}</p>
            </div>
            
            <div className={styles.analysisCard}>
              <h4>Win Probability</h4>
              <div className={styles.probabilityBar}>
                <div 
                  className={styles.probabilityFill}
                  style={{ width: `${battleAnalysis.winProbability * 100}%` }}
                />
              </div>
              <p>{battleAnalysis.stronger.name}: {(battleAnalysis.winProbability * 100).toFixed(1)}%</p>
              <p>{battleAnalysis.weaker.name}: {((1 - battleAnalysis.winProbability) * 100).toFixed(1)}%</p>
            </div>
            
            {battleAnalysis.battleFactors.keyAdvantages.length > 0 && (
              <div className={styles.analysisCard}>
                <h4>Key Advantages</h4>
                <ul>
                  {battleAnalysis.battleFactors.keyAdvantages.map((advantage, index) => (
                    <li key={index}>{advantage}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          
          <div className={styles.battleControls}>
            <button 
              onClick={handleStartBattle}
              disabled={isWheelSpinning}
              className={styles.startBattleButton}
            >
              {showBattleWheel ? 'Battle in Progress...' : 'Start Battle!'}
            </button>
            <button 
              onClick={resetBattle}
              className={styles.resetButton}
            >
              Reset Battle
            </button>
          </div>
        </div>
      )}

      {showBattleWheel && battleWheelItems.length > 0 && (
        <div className={styles.battleWheelSection}>
          <h3>🎯 Battle Resolution Wheel</h3>
          <p>The wheel will determine the battle outcome based on power calculations!</p>
          
          <WheelComponent
            items={battleWheelItems}
            onSpinComplete={handleWheelSpinComplete}
            onSpinStart={handleWheelSpinStart}
            isSpinning={isWheelSpinning}
            wheelId="battle-wheel"
            category={WheelCategory.BATTLE}
            size={400}
          />
        </div>
      )}

      {battleResult && (
        <div className={styles.battleResult}>
          <div className={styles.resultHeader}>
            <h2>🏆 Battle Complete! 🏆</h2>
            <h3>Winner: {battleResult.winner.name}!</h3>
          </div>
          
          <div className={styles.battleLogSection}>
            <h4>📜 Battle Log</h4>
            <div className={styles.battleLogContainer} data-testid="battle-log">
              {battleLog.map((logEntry, index) => (
                <div key={index} className={styles.logEntry}>
                  {logEntry}
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.resultActions}>
            <button 
              onClick={resetBattle}
              className={styles.newBattleButton}
            >
              Start New Battle
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BattleSystem;