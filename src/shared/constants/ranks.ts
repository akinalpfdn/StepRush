import { Rank } from '../types';

export const RANKS: Rank[] = [
  {
    name: 'Bronz',
    minRating: 0,
    maxRating: 799,
    color: '#cd7f32',
  },
  {
    name: 'Gümüş',
    minRating: 800,
    maxRating: 1199,
    color: '#c0c0c0',
  },
  {
    name: 'Altın',
    minRating: 1200,
    maxRating: 1599,
    color: '#ffd700',
  },
  {
    name: 'Platin',
    minRating: 1600,
    maxRating: 1999,
    color: '#e5e4e2',
  },
  {
    name: 'Elmas',
    minRating: 2000,
    maxRating: 2499,
    color: '#b9f2ff',
  },
  {
    name: 'Usta',
    minRating: 2500,
    maxRating: 2999,
    color: '#ff6b6b',
  },
  {
    name: 'Büyük Usta',
    minRating: 3000,
    maxRating: Infinity,
    color: '#ff1493',
  },
];

export const DEFAULT_Rating = 800;
export const DAILY_GOAL = 5000;
