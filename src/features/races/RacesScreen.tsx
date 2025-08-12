import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';

export const RacesScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <ScrollView className="flex-1 bg-cream-50">
      <View className="p-4">
        <Text className="text-2xl font-bold text-warm-900 mb-6">
          {t('common.races')}
        </Text>
        
        {/* Placeholder content */}
        <View className="bg-white rounded-xl p-6 shadow-sm border border-cream-200">
          <Text className="text-lg font-semibold text-warm-900 mb-2">
            🏃‍♂️ {t('races.activeRaces')}
          </Text>
          <Text className="text-warm-600 mb-4">
            Henüz aktif yarışınız bulunmuyor.
          </Text>
          
          <View className="space-y-3">
            <View className="bg-primary-50 rounded-lg p-3">
              <Text className="text-primary-800 font-medium">
                ➕ {t('races.createRace')}
              </Text>
            </View>
            
            <View className="bg-green-50 rounded-lg p-3">
              <Text className="text-green-800 font-medium">
                🏁 {t('races.joinRace')}
              </Text>
            </View>
          </View>
        </View>
        
        <View className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-cream-200">
          <Text className="text-lg font-semibold text-warm-900 mb-2">
            📊 {t('races.raceHistory')}
          </Text>
          <Text className="text-warm-600">
            Yarış geçmişiniz burada görünecek.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};
