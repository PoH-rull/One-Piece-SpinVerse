// Luck Modifier Context for managing luck state across the application

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LuckModifier } from '../types/core';
import { getDefaultLuckModifier } from '../data/luckModifiers';

interface LuckModifierContextType {
  currentLuckModifier: LuckModifier;
  setLuckModifier: (modifier: LuckModifier) => void;
  isLuckActive: boolean;
  resetLuck: () => void;
}

const LuckModifierContext = createContext<LuckModifierContextType | undefined>(undefined);

interface LuckModifierProviderProps {
  children: ReactNode;
}

export const LuckModifierProvider: React.FC<LuckModifierProviderProps> = ({ children }) => {
  const [currentLuckModifier, setCurrentLuckModifier] = useState<LuckModifier>(getDefaultLuckModifier());

  const setLuckModifier = (modifier: LuckModifier) => {
    setCurrentLuckModifier(modifier);
  };

  const resetLuck = () => {
    setCurrentLuckModifier(getDefaultLuckModifier());
  };

  const isLuckActive = currentLuckModifier.multiplier > 1.0;

  const value: LuckModifierContextType = {
    currentLuckModifier,
    setLuckModifier,
    isLuckActive,
    resetLuck
  };

  return (
    <LuckModifierContext.Provider value={value}>
      {children}
    </LuckModifierContext.Provider>
  );
};

export const useLuckModifier = (): LuckModifierContextType => {
  const context = useContext(LuckModifierContext);
  if (context === undefined) {
    throw new Error('useLuckModifier must be used within a LuckModifierProvider');
  }
  return context;
};

export default LuckModifierContext;