import { RANKS } from '../constants/ranks';
import { Rank } from '../types';

export const getRankByRating = (Rating: number): Rank => {
  return RANKS.find(rank => Rating >= rank.minRating && Rating <= rank.maxRating) || RANKS[0];
};

export const getRankProgress = (Rating: number): number => {
  const currentRank = getRankByRating(Rating);
  const rankRange = currentRank.maxRating - currentRank.minRating;
  const progressInRank = Rating - currentRank.minRating;
  
  return Math.min((progressInRank / rankRange) * 100, 100);
};

export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }  
  // Binlik ayırıcı virgül ekle
  return num.toLocaleString('en-US');
};
