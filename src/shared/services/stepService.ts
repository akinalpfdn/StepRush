import { DAILY_GOAL, DEFAULT_Rating } from '../constants/ranks';
import { DailyStepData, UserStats } from '../types';
import { getRankByRating } from '../utils/rankUtils';

// Mock data - gerçek uygulamada bu veriler API'den gelecek
export const mockUserStats: UserStats = {
  totalSteps: 125782,
  dailySteps: 3200,
  currentStreak: 7,
  bestStreak: 15,
  Rating: DEFAULT_Rating,
  rank: getRankByRating(DEFAULT_Rating),
  dailyGoal: DAILY_GOAL,
};

export const mockDailyData: DailyStepData[] = [
  { date: '2024-01-01', steps: 4500, goal: DAILY_GOAL },
  { date: '2024-01-02', steps: 5200, goal: DAILY_GOAL },
  { date: '2024-01-03', steps: 3800, goal: DAILY_GOAL },
  { date: '2024-01-04', steps: 6100, goal: DAILY_GOAL },
  { date: '2024-01-05', steps: 4900, goal: DAILY_GOAL },
  { date: '2024-01-06', steps: 5500, goal: DAILY_GOAL },
  { date: '2024-01-07', steps: 3200, goal: DAILY_GOAL },
];

export class StepService {
  static async getUserStats(): Promise<UserStats> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockUserStats;
  }

  static async getDailyData(days: number = 7): Promise<DailyStepData[]> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockDailyData.slice(-days);
  }

  static async updateDailySteps(steps: number): Promise<void> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 200));
    mockUserStats.dailySteps = steps;
    mockUserStats.totalSteps += steps;
  }
}
