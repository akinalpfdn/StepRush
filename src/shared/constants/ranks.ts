import { Rank } from '../types';

export const RANKS: Rank[] = [
  {
    name: 'Bronz',
    minMmr: 0,
    maxMmr: 799,
    color: '#cd7f32',
  },
  {
    name: 'Gümüş',
    minMmr: 800,
    maxMmr: 1199,
    color: '#c0c0c0',
  },
  {
    name: 'Altın',
    minMmr: 1200,
    maxMmr: 1599,
    color: '#ffd700',
  },
  {
    name: 'Platin',
    minMmr: 1600,
    maxMmr: 1999,
    color: '#e5e4e2',
  },
  {
    name: 'Elmas',
    minMmr: 2000,
    maxMmr: 2499,
    color: '#b9f2ff',
  },
  {
    name: 'Usta',
    minMmr: 2500,
    maxMmr: 2999,
    color: '#ff6b6b',
  },
  {
    name: 'Büyük Usta',
    minMmr: 3000,
    maxMmr: Infinity,
    color: '#ff1493',
  },
];

export const DEFAULT_MMR = 800;
export const DAILY_GOAL = 5000;
