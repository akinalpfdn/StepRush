import { RANKS } from '../constants/ranks';
import { Rank } from '../types';

export const getRankByMmr = (mmr: number): Rank => {
  return RANKS.find(rank => mmr >= rank.minMmr && mmr <= rank.maxMmr) || RANKS[0];
};

export const getRankProgress = (mmr: number): number => {
  const currentRank = getRankByMmr(mmr);
  const rankRange = currentRank.maxMmr - currentRank.minMmr;
  const progressInRank = mmr - currentRank.minMmr;
  
  return Math.min((progressInRank / rankRange) * 100, 100);
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};
