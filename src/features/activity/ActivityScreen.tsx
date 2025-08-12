import React from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { CircularProgress } from '../../shared/components/CircularProgress';
import { useActivity } from '../../shared/hooks/useActivity';
import { formatNumber } from '../../shared/utils/rankUtils';

export const ActivityScreen: React.FC = () => {
  const { t } = useTranslation();
  const { userStats, loading, error, refresh } = useActivity();

  if (loading) {
    return (
      <View className="flex-1 bg-cream-50 items-center justify-center">
        <Text className="text-warm-800">Yükleniyor...</Text>
      </View>
    );
  }

  if (error || !userStats) {
    return (
      <View className="flex-1 bg-cream-50 items-center justify-center">
        <Text className="text-red-500">{error || 'Veri yüklenemedi'}</Text>
      </View>
    );
  }

  const progressPercentage = (userStats.dailySteps / userStats.dailyGoal) * 100;

  return (
    <ScrollView 
      className="flex-1 bg-cream-50"
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} />
      }
    >
      <View className="p-4">
        {/* Header Stats */}
        <View className="mb-2">
          <Text className="text-3xl font-bold text-warm-900  mt-4">
              {t('activity.totalSteps')} {formatNumber(userStats.totalSteps)} 
          </Text>
          <Text className="text-warm-800 text-base mb-4">
            Bugün harika bir gün! Hadi adımlarını sayalım ✨
          </Text>
          
           
        </View>
 {/* Rank Info */}
 <View className="  rounded-2xl p-3   border border-cream-500 mb-4">
          <View className="flex-row items-center mb-3">
            <Text className="text-2xl mr-2">🏆</Text>
            <Text className="text-xl font-bold text-warm-900">
              {t('common.rank')}: {userStats.rank.name}
            </Text>
          </View>
          <Text className="text-base text-warm-800 mb-2">
            MMR: <Text className="font-semibold text-primary-600">{userStats.mmr}</Text> • {userStats.rank.minMmr} - {userStats.rank.maxMmr}
          </Text>
          <Text className="text-sm text-warm-800">
            Bir sonraki rank için {userStats.rank.maxMmr - userStats.mmr} MMR daha! 🚀
          </Text>
        </View>
                {/* Circular Progress */}
        <View className="items-center mb-8"> 
            <CircularProgress
              progress={progressPercentage}
              size={180}
              strokeWidth={10}
              color="#f3770a"
              backgroundColor="#f5f1eb"
              showPercentage={false}
            >
              <View className="items-center">
                <Text className="text-4xl font-bold text-warm-900">
                  {formatNumber(userStats.dailySteps)}
                </Text>
                <Text className="text-sm text-warm-800 font-medium">
                  / {formatNumber(userStats.dailyGoal)} {t('common.steps')}
                </Text>
                <Text className="text-xl font-bold text-primary-600 mt-2">
                  {Math.round(progressPercentage)}% 🎯
                </Text>
              </View>
            </CircularProgress> 
        </View>

        {/* Streak Stats */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-warm-900 mb-2">
            🔥 Seriler
          </Text>
          <Text className="text-warm-800 text-base mb-4">
            Seri devam ediyor! Muhteşem gidiyorsun! 💪
          </Text>
          
                     <View className="flex-row flex-wrap justify-between">
             {/* Mevcut Adım Serisi */}
             <View className="bg-orange-500 rounded-2xl p-3 w-[48%] mb-3 shadow-lg">
               <View className="items-center">
                 <Text className="text-white text-lg mb-1">🔥</Text>
                 <Text className="text-white text-xs font-semibold text-center mb-2">
                   Mevcut Adım Serisi
                 </Text>
                 <Text className="text-white text-2xl font-bold text-center">
                   {userStats.currentStreak}
                 </Text>
               </View>
             </View>
             
             {/* En İyi Adım Serisi */}
             <View className="bg-yellow-500 rounded-2xl p-3 w-[48%] mb-3 shadow-lg">
               <View className="items-center">
                 <Text className="text-white text-lg mb-1">⭐</Text>
                 <Text className="text-white text-xs font-semibold text-center mb-2">
                   En İyi Adım Serisi
                 </Text>
                 <Text className="text-white text-2xl font-bold text-center">
                   {userStats.bestStreak}
                 </Text>
               </View>
             </View>
             
             {/* Mevcut Galibiyet Serisi */}
             <View className="bg-green-500 rounded-2xl p-3 w-[48%] mb-3 shadow-lg">
               <View className="items-center">
                 <Text className="text-white text-lg mb-1">🏆</Text>
                 <Text className="text-white text-xs font-semibold text-center mb-2">
                   Mevcut Galibiyet Serisi
                 </Text>
                 <Text className="text-white text-2xl font-bold text-center">
                   {Math.floor(userStats.currentStreak / 3)}
                 </Text>
               </View>
             </View>
             
             {/* En Uzun Galibiyet Serisi */}
             <View className="bg-purple-500 rounded-2xl p-3 w-[48%] mb-3 shadow-lg">
               <View className="items-center">
                 <Text className="text-white text-lg mb-1">👑</Text>
                 <Text className="text-white text-xs font-semibold text-center mb-2">
                   En Uzun Galibiyet Serisi
                 </Text>
                 <Text className="text-white text-2xl font-bold text-center">
                   {Math.floor(userStats.bestStreak / 3)}
                 </Text>
               </View>
             </View>
           </View>
        </View>

       
      </View>
    </ScrollView>
  );
};
