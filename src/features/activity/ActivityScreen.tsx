import React from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, ScrollView, Text, View, StyleSheet } from 'react-native';
import { CircularProgress } from '../../shared/components/CircularProgress';
import { useActivity } from '../../shared/hooks/useActivity';
import { formatNumber } from '../../shared/utils/rankUtils';
import { colors, commonStyles } from '../../shared/styles/theme';

export const ActivityScreen: React.FC = () => {
  const { t } = useTranslation();
  const { userStats, loading, error, refresh } = useActivity();

  if (loading) {
    return (
      <View style={[commonStyles.flex1, { backgroundColor: '#ECECEC' }, commonStyles.itemsCenter, commonStyles.justifyCenter]}>
        <Text style={commonStyles.textWarm800}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error || !userStats) {
    return (
      <View style={[commonStyles.flex1, { backgroundColor: '#ECECEC' }, commonStyles.itemsCenter, commonStyles.justifyCenter]}>
        <Text style={commonStyles.textRed500}>{error || 'Veri yüklenemedi'}</Text>
      </View>
    );
  }

  const progressPercentage = (userStats.dailySteps / userStats.dailyGoal) * 100;

  return (
    <ScrollView 
      style={[commonStyles.flex1, { backgroundColor: '#ECECEC' }]}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={refresh} />
      }
    >
      <View style={commonStyles.p4}>
        {/* Header Stats */}
        <View style={commonStyles.mb2}>
          <Text style={[commonStyles.text3xl, commonStyles.fontBold, commonStyles.textWarm900, commonStyles.mt8]}>
              {t('activity.totalSteps')} {formatNumber(userStats.totalSteps)} 
          </Text>
        </View>
        {/* Rank Info */}
        <View style={commonStyles.cardStyle}>
          <View style={[commonStyles.flexRow, commonStyles.itemsCenter, commonStyles.mb3]}>
            <Text style={[commonStyles.text2xl, commonStyles.mr2]}>🏆</Text>
            <Text style={[commonStyles.textXl, commonStyles.fontBold, commonStyles.textWarm900]}>
               {userStats.rank.name} 
            </Text>
            <Text style={[commonStyles.textBase, commonStyles.textWarm800]}>
               (<Text style={[commonStyles.fontSemibold, commonStyles.textPrimary600]}>{userStats.Rating}</Text>)
            </Text>
          </View>
          
          <Text style={[commonStyles.textSm, commonStyles.textWarm800]}>
            Bir sonraki seviye için {userStats.rank.maxRating - userStats.Rating} Rating daha!  
          </Text>
        </View>
        {/* Circular Progress */}
        <View style={[commonStyles.itemsCenter, commonStyles.mb8]}> 
            <CircularProgress
              progress={progressPercentage}
              size={180}
              strokeWidth={10}
              color="#f3770a"
              backgroundColor="#f5f1eb"
              showPercentage={false}
            >
              <View style={commonStyles.itemsCenter}>
                <Text style={[commonStyles.text4xl, commonStyles.fontBold, commonStyles.textWarm900]}>
                  {formatNumber(userStats.dailySteps)}
                </Text>
                <Text style={[commonStyles.textSm, commonStyles.textWarm800, commonStyles.fontMedium]}>
                  / {formatNumber(userStats.dailyGoal)} {t('common.steps')}
                </Text>
                <Text style={[commonStyles.textXl, commonStyles.fontBold, commonStyles.textPrimary600, commonStyles.mt2]}>
                  {Math.round(progressPercentage)}%  
                </Text>
              </View>
            </CircularProgress> 
        </View>

        {/* Streak Stats */}
        <View style={commonStyles.mb6}>
          <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWarm900, commonStyles.mb2]}>
            Seriler
          </Text>
          <Text style={[commonStyles.textWarm800, commonStyles.textBase, commonStyles.mb4]}>
            Seri devam ediyor! Muhteşem gidiyorsun! 
          </Text>
          
          <View style={[commonStyles.flexRow, commonStyles.flexWrap, commonStyles.justifyBetween]}>
                         {/* Mevcut Adım Serisi */}
             <View style={[commonStyles.streakCard, { backgroundColor: colors.orange[500] }]}>
               <View style={commonStyles.itemsCenter}>
                 <Text style={[commonStyles.textLg, commonStyles.textWhite, commonStyles.mb2]}>🔥</Text>
                 <Text style={[commonStyles.textXs, commonStyles.fontSemibold, commonStyles.textWhite, { textAlign: 'center' }, commonStyles.mb2]}>
                   Mevcut Adım Serisi
                 </Text>
                 <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWhite, { textAlign: 'center' }]}>
                   {userStats.currentStreak}
                 </Text>
               </View>
             </View>
             
             {/* En İyi Adım Serisi */}
             <View style={[commonStyles.streakCard, { backgroundColor: colors.yellow[500] }]}>
               <View style={commonStyles.itemsCenter}>
                 <Text style={[commonStyles.textLg, commonStyles.textWhite, commonStyles.mb2]}>⭐</Text>
                 <Text style={[commonStyles.textXs, commonStyles.fontSemibold, commonStyles.textWhite, { textAlign: 'center' }, commonStyles.mb2]}>
                   En İyi Adım Serisi
                 </Text>
                 <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWhite, { textAlign: 'center' }]}>
                   {userStats.bestStreak}
                 </Text>
               </View>
             </View>
             
             {/* Mevcut Galibiyet Serisi */}
             <View style={[commonStyles.streakCard, { backgroundColor: colors.green[500] }]}>
               <View style={commonStyles.itemsCenter}>
                 <Text style={[commonStyles.textLg, commonStyles.textWhite, commonStyles.mb2]}>🏆</Text>
                 <Text style={[commonStyles.textXs, commonStyles.fontSemibold, commonStyles.textWhite, { textAlign: 'center' }, commonStyles.mb2]}>
                   Mevcut Galibiyet Serisi
                 </Text>
                 <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWhite, { textAlign: 'center' }]}>
                   {Math.floor(userStats.currentStreak / 3)}
                 </Text>
               </View>
             </View>
             
             {/* En Uzun Galibiyet Serisi */}
             <View style={[commonStyles.streakCard, { backgroundColor: colors.purple[500] }]}>
               <View style={commonStyles.itemsCenter}>
                 <Text style={[commonStyles.textLg, commonStyles.textWhite, commonStyles.mb2]}>👑</Text>
                 <Text style={[commonStyles.textXs, commonStyles.fontSemibold, commonStyles.textWhite, { textAlign: 'center' }, commonStyles.mb2]}>
                   En Uzun Galibiyet Serisi
                 </Text>
                 <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWhite, { textAlign: 'center' }]}>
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
