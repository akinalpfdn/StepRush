import { DAILY_GOAL, DEFAULT_Rating } from '../constants/ranks';
import { DailyStepData, UserStats } from '../types';
import { getRankByRating } from '../utils/rankUtils';
import { HealthService } from './healthService';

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
  private static isInitialized = false;

  private static async initializeHealthServices(): Promise<void> {
    if (!this.isInitialized) {
      try {
        await HealthService.initialize();
        this.isInitialized = true;
      } catch (error) {
        console.warn('Health services initialization failed, using mock data:', error);
      }
    }
  }

  static async getUserStats(): Promise<UserStats> {
    await this.initializeHealthServices();
    
    try {
      const isHealthAvailable = await HealthService.isAvailable();
      
      if (isHealthAvailable) {
        const dailySteps = await HealthService.getTodaySteps();
        const totalSteps = await HealthService.getTotalSteps();
        
        // Calculate current streak and best streak (simplified logic)
        const weeklyData = await HealthService.getWeeklySteps();
        const currentStreak = this.calculateCurrentStreak(weeklyData);
        const bestStreak = Math.max(currentStreak, mockUserStats.bestStreak);
        
        return {
          totalSteps,
          dailySteps,
          currentStreak,
          bestStreak,
          Rating: DEFAULT_Rating,
          rank: getRankByRating(DEFAULT_Rating),
          dailyGoal: DAILY_GOAL,
        };
      }
    } catch (error) {
      console.warn('Failed to get real health data, using mock data:', error);
    }
    
    // Fallback to mock data
    return mockUserStats;
  }

  static async getDailyData(days: number = 7): Promise<DailyStepData[]> {
    await this.initializeHealthServices();
    
    try {
      const isHealthAvailable = await HealthService.isAvailable();
      
      if (isHealthAvailable) {
        const weeklyData = await HealthService.getWeeklySteps();
        return weeklyData.slice(-days);
      }
    } catch (error) {
      console.warn('Failed to get real daily data, using mock data:', error);
    }
    
    // Fallback to mock data
    return mockDailyData.slice(-days);
  }

  static async updateDailySteps(steps: number): Promise<void> {
    // This method is mainly for testing, real step data comes from health services
    mockUserStats.dailySteps = steps;
    mockUserStats.totalSteps += steps;
  }

  private static calculateCurrentStreak(dailyData: DailyStepData[]): number {
    let streak = 0;
    const goal = DAILY_GOAL;
    
    // Calculate streak from most recent days
    for (let i = dailyData.length - 1; i >= 0; i--) {
      if (dailyData[i].steps >= goal) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  }
}
