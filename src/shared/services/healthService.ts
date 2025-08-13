import { PlatformService } from './platformService';
import { DailyStepData, UserStats } from '../types';

// iOS HealthKit types
interface HealthKitPermissions {
  permissions: {
    read: string[];
  };
}

interface HealthKitStepData {
  value: number;
  startDate: string;
  endDate: string;
}

// Android Health Connect types
interface HealthConnectStepData {
  count: number;
  startTime: string;
  endTime: string;
}

export class HealthService {
  private static iosHealth: any = null;
  private static androidHealthConnect: any = null;

  private static async initializeIOS() {
    if (this.iosHealth) return true;
    
    try {
      const RNHealth = require('react-native-health').default;
      this.iosHealth = RNHealth;

      const permissions: HealthKitPermissions = {
        permissions: {
          read: ['Steps'],
        },
      };

      const isAuthorized = await RNHealth.isAvailable();
      if (isAuthorized) {
        await RNHealth.initHealthKit(permissions);
        return true;
      }
      return false;
    } catch (error) {
      console.error('iOS HealthKit initialization failed:', error);
      return false;
    }
  }

  private static async initializeAndroid() {
    if (this.androidHealthConnect) return true;
    
    try {
      const HealthConnect = require('expo-health-connect');
      this.androidHealthConnect = HealthConnect;

      const isAvailable = await HealthConnect.isAvailable();
      if (isAvailable) {
        await HealthConnect.requestPermission([
          { accessType: 'read', recordType: 'Steps' }
        ]);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Android Health Connect initialization failed:', error);
      return false;
    }
  }

  static async initialize(): Promise<boolean> {
    if (PlatformService.isIOS()) {
      return await this.initializeIOS();
    } else if (PlatformService.isAndroid()) {
      return await this.initializeAndroid();
    }
    return false;
  }

  static async getTodaySteps(): Promise<number> {
    try {
      if (PlatformService.isIOS() && this.iosHealth) {
        const today = new Date();
        const startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const endDate = new Date();

        const stepData: HealthKitStepData[] = await this.iosHealth.getDailyStepCountSamples({
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        });

        return stepData.reduce((total, data) => total + data.value, 0);
      } 
      else if (PlatformService.isAndroid() && this.androidHealthConnect) {
        const today = new Date();
        const startTime = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const endTime = new Date();

        const stepData: HealthConnectStepData[] = await this.androidHealthConnect.readRecords('Steps', {
          timeRangeFilter: {
            operator: 'between',
            startTime: startTime.toISOString(),
            endTime: endTime.toISOString(),
          },
        });

        return stepData.reduce((total, data) => total + data.count, 0);
      }
      
      return 0;
    } catch (error) {
      console.error('Failed to get today steps:', error);
      return 0;
    }
  }

  static async getWeeklySteps(): Promise<DailyStepData[]> {
    try {
      const weeklyData: DailyStepData[] = [];
      const today = new Date();
      
      for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 1);

        let steps = 0;

        if (PlatformService.isIOS() && this.iosHealth) {
          const stepData: HealthKitStepData[] = await this.iosHealth.getDailyStepCountSamples({
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
          });
          steps = stepData.reduce((total, data) => total + data.value, 0);
        } 
        else if (PlatformService.isAndroid() && this.androidHealthConnect) {
          const stepData: HealthConnectStepData[] = await this.androidHealthConnect.readRecords('Steps', {
            timeRangeFilter: {
              operator: 'between',
              startTime: startDate.toISOString(),
              endTime: endDate.toISOString(),
            },
          });
          steps = stepData.reduce((total, data) => total + data.count, 0);
        }

        weeklyData.push({
          date: startDate.toISOString().split('T')[0],
          steps,
          goal: 10000 // Default goal
        });
      }

      return weeklyData;
    } catch (error) {
      console.error('Failed to get weekly steps:', error);
      return [];
    }
  }

  static async getTotalSteps(): Promise<number> {
    try {
      // Get steps for the last 30 days for total calculation
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const today = new Date();

      if (PlatformService.isIOS() && this.iosHealth) {
        const stepData: HealthKitStepData[] = await this.iosHealth.getDailyStepCountSamples({
          startDate: thirtyDaysAgo.toISOString(),
          endDate: today.toISOString(),
        });
        return stepData.reduce((total, data) => total + data.value, 0);
      } 
      else if (PlatformService.isAndroid() && this.androidHealthConnect) {
        const stepData: HealthConnectStepData[] = await this.androidHealthConnect.readRecords('Steps', {
          timeRangeFilter: {
            operator: 'between',
            startTime: thirtyDaysAgo.toISOString(),
            endTime: today.toISOString(),
          },
        });
        return stepData.reduce((total, data) => total + data.count, 0);
      }
      
      return 0;
    } catch (error) {
      console.error('Failed to get total steps:', error);
      return 0;
    }
  }

  static async isAvailable(): Promise<boolean> {
    if (PlatformService.isIOS()) {
      try {
        const RNHealth = require('react-native-health').default;
        return await RNHealth.isAvailable();
      } catch {
        return false;
      }
    } else if (PlatformService.isAndroid()) {
      try {
        const HealthConnect = require('expo-health-connect');
        return await HealthConnect.isAvailable();
      } catch {
        return false;
      }
    }
    return false;
  }
}