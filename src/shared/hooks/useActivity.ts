import { useEffect, useState } from 'react';
import { StepService } from '../services/stepService';
import { DailyStepData, UserStats } from '../types';

export const useActivity = () => {
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [dailyData, setDailyData] = useState<DailyStepData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserStats = async () => {
    try {
      setLoading(true);
      const stats = await StepService.getUserStats();
      setUserStats(stats);
    } catch (err) {
      setError('Kullanıcı verileri yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  const fetchDailyData = async () => {
    try {
      const data = await StepService.getDailyData(7);
      setDailyData(data);
    } catch (err) {
      setError('Günlük veriler yüklenirken hata oluştu');
    }
  };

  const updateSteps = async (steps: number) => {
    try {
      await StepService.updateDailySteps(steps);
      await fetchUserStats(); // Refresh stats
    } catch (err) {
      setError('Adım verileri güncellenirken hata oluştu');
    }
  };

  useEffect(() => {
    fetchUserStats();
    fetchDailyData();
  }, []);

  return {
    userStats,
    dailyData,
    loading,
    error,
    refresh: () => {
      fetchUserStats();
      fetchDailyData();
    },
    updateSteps,
  };
};
