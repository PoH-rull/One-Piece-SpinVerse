// Battle system interfaces for One Piece Spinverse

import { OnePieceCharacter } from './character';

export interface BattleResult {
  winner: OnePieceCharacter;
  loser: OnePieceCharacter;
  powerDifference: number;
  battleLog: string[];
  winProbability: number;
}

export interface PowerCalculation {
  totalPower: number;
  statsPower: number;
  abilitiesPower: number;
  rarityBonus: number;
}