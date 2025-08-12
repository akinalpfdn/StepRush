export interface UserStats {
  totalSteps: number;
  dailySteps: number;
  currentStreak: number;
  bestStreak: number;
  Rating: number;
  rank: Rank;
  dailyGoal: number;
}

export interface Rank {
  name: string;
  minRating: number;
  maxRating: number;
  color: string;
}

export interface Race {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  participants: RaceParticipant[];
  status: 'active' | 'completed' | 'upcoming';
}

export interface RaceParticipant {
  userId: string;
  username: string;
  steps: number;
  rank: number;
}

export interface DailyStepData {
  date: string;
  steps: number;
  goal: number;
}
