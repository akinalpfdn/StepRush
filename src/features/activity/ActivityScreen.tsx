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
      <View style={{ flex: 1, backgroundColor: '#ECECEC' }} className="items-center justify-center">
        <Text className="text-warm-800">Yükleniyor...</Text>
      </View>
    );
  }

  if (error || !userStats) {
    return (
      <View style={{ flex: 1, backgroundColor: '#ECECEC' }} className="items-center justify-center">
        <Text className="text-red-500">{error || 'Veri yüklenemedi'}</Text>
      </View>
    );
  }

  const progressPercentage = (userStats.dailySteps / userStats.dailyGoal) * 100;

  return (
    <ScrollView 
      style={{ flex: 1, backgroundColor: '#ECECEC' }}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} />
      }
    >
      <View className="p-4">
        {/* Header Stats */}
        <View className="mb-2">
          <Text className="text-3xl font-bold text-warm-900  mt-8">
              {t('activity.totalSteps')} {formatNumber(userStats.totalSteps)} 
          </Text>
           
          
           
        </View>
 {/* Rank Info */}
 <View style={{
   backgroundColor: '#ECECEC',
   borderRadius: 16,
   padding: 16,
   marginBottom: 16,
   shadowColor: '#000',
   shadowOffset: { width: 8, height: 8 },
   shadowOpacity: 0.15,
   shadowRadius: 8,
   elevation: 8,
   borderWidth: 1,
   borderColor: '#F5F5F5',
 }}>
          <View className="flex-row items-center mb-3">
            <Text className="text-2xl mr-2">🏆</Text>
            <Text className="text-xl font-bold text-warm-900">
               {userStats.rank.name} 
            </Text>
            <Text className="text-base text-warm-800  ">
               (<Text className="font-semibold text-primary-600">{userStats.Rating}</Text>)
          </Text>
          </View>
          
          <Text className="text-sm text-warm-800">
            Bir sonraki seviye için {userStats.rank.maxRating - userStats.Rating} Rating daha!  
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
                  {Math.round(progressPercentage)}%  
                </Text>
              </View>
            </CircularProgress> 
        </View>

        {/* Streak Stats */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-warm-900 mb-2">
            Seriler
          </Text>
          <Text className="text-warm-800 text-base mb-4">
            Seri devam ediyor! Muhteşem gidiyorsun! 
          </Text>
          
                     <View className="flex-row flex-wrap justify-between">
                           {/* Mevcut Adım Serisi */}
              <View style={{
                backgroundColor: '#f97316', // Orange-500
                borderRadius: 16,
                padding: 12,
                width: '48%',
                marginBottom: 12,
                shadowColor: '#000',
                shadowOffset: { width: 6, height: 6 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
                elevation: 6,
                borderWidth: 1,
                borderColor: '#ea580c', // Orange-600
              }}>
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
              <View style={{
                backgroundColor: '#eab308', // Yellow-500
                borderRadius: 16,
                padding: 12,
                width: '48%',
                marginBottom: 12,
                shadowColor: '#000',
                shadowOffset: { width: 6, height: 6 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
                elevation: 6,
                borderWidth: 1,
                borderColor: '#ca8a04', // Yellow-600
              }}>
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
              <View style={{
                backgroundColor: '#22c55e', // Green-500
                borderRadius: 16,
                padding: 12,
                width: '48%',
                marginBottom: 12,
                shadowColor: '#000',
                shadowOffset: { width: 6, height: 6 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
                elevation: 6,
                borderWidth: 1,
                borderColor: '#16a34a', // Green-600
              }}>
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
              <View style={{
                backgroundColor: '#a855f7', // Purple-500
                borderRadius: 16,
                padding: 12,
                width: '48%',
                marginBottom: 12,
                shadowColor: '#000',
                shadowOffset: { width: 6, height: 6 },
                shadowOpacity: 0.12,
                shadowRadius: 6,
                elevation: 6,
                borderWidth: 1,
                borderColor: '#9333ea', // Purple-600
              }}>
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
