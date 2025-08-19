// Luck Modifier UI Component for One Piece Spinverse Character Generator

import React, { useState } from 'react';
import { LuckModifier as LuckModifierType } from '../../types/core';
import { LUCK_MODIFIERS, getDefaultLuckModifier, calculateProbabilityAdjustment } from '../../data/luckModifiers';
import './LuckModifier.module.scss';

interface LuckModifierProps {
  selectedModifier: LuckModifierType;
  onModifierChange: (modifier: LuckModifierType) => void;
  showProbabilityPreview?: boolean;
}

const LuckModifier: React.FC<LuckModifierProps> = ({
  selectedModifier,
  onModifierChange,
  showProbabilityPreview = true
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleModifierSelect = (modifier: LuckModifierType) => {
    onModifierChange(modifier);
    setIsExpanded(false);
  };

  const renderProbabilityPreview = () => {
    if (!showProbabilityPreview) return null;

    // Show example for Mythic rarity (2% base probability)
    const mythicBaseProbability = 2;
    const adjustment = calculateProbabilityAdjustment(mythicBaseProbability, selectedModifier.multiplier);

    return (
      <div className="luck-modifier__probability-preview">
        <h4>Probability Preview (Mythic Rarity)</h4>
        <div className="probability-comparison">
          <div className="probability-item">
            <span className="label">Original:</span>
            <span className="value">{adjustment.originalProbability.toFixed(2)}%</span>
          </div>
          <div className="probability-arrow">→</div>
          <div className="probability-item enhanced">
            <span className="label">With {selectedModifier.name}:</span>
            <span className="value">{adjustment.adjustedProbability.toFixed(2)}%</span>
          </div>
        </div>
        {adjustment.percentageIncrease > 0 && (
          <div className="probability-increase">
            <span className="increase-indicator">
              +{adjustment.percentageIncrease.toFixed(1)}% increase
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderLuckIndicator = () => {
    if (selectedModifier.multiplier === 1.0) return null;

    return (
      <div className={`luck-indicator luck-indicator--${selectedModifier.id}`}>
        <span className="luck-icon">✨</span>
        <span className="luck-text">{selectedModifier.name} Active</span>
        <span className="luck-multiplier">{selectedModifier.multiplier}x</span>
      </div>
    );
  };

  return (
    <div className="luck-modifier">
      <div className="luck-modifier__header">
        <h3>Luck Modifier</h3>
        <button
          className="luck-modifier__toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? 'Hide Options' : 'Change Luck'}
        </button>
      </div>

      <div className="luck-modifier__current">
        <div className="current-selection">
          <span className="current-label">Current:</span>
          <span className={`current-value current-value--${selectedModifier.id}`}>
            {selectedModifier.name}
          </span>
        </div>
        <p className="current-description">{selectedModifier.description}</p>
      </div>

      {renderLuckIndicator()}

      {isExpanded && (
        <div className="luck-modifier__options">
          <div className="options-grid">
            {LUCK_MODIFIERS.map((modifier) => (
              <button
                key={modifier.id}
                className={`option-card ${
                  selectedModifier.id === modifier.id ? 'option-card--selected' : ''
                } option-card--${modifier.id}`}
                onClick={() => handleModifierSelect(modifier)}
              >
                <div className="option-header">
                  <span className="option-name">{modifier.name}</span>
                  <span className="option-multiplier">
                    {modifier.multiplier === 1.0 ? 'Standard' : `${modifier.multiplier}x`}
                  </span>
                </div>
                <p className="option-description">{modifier.description}</p>
                {modifier.multiplier > 1.0 && (
                  <div className="option-boost">
                    <span className="boost-text">
                      Boosts rare outcomes by {((modifier.multiplier - 1) * 100).toFixed(0)}%
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {isExpanded && renderProbabilityPreview()}
    </div>
  );
};

export default LuckModifier;