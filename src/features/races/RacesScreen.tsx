import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { commonStyles } from '../../shared/styles/theme';

export const RacesScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <ScrollView style={[commonStyles.flex1, commonStyles.bgCream50]}>
      <View style={commonStyles.p4}>
        <Text style={[commonStyles.text2xl, commonStyles.fontBold, commonStyles.textWarm900, commonStyles.mb6]}>
          {t('common.races')}
        </Text>
        
        {/* Placeholder content */}
        <View style={[commonStyles.bgWhite, commonStyles.roundedXl, commonStyles.p6, commonStyles.shadowSm, commonStyles.borderCream200]}>
          <Text style={[commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarm900, commonStyles.mb2]}>
            🏃‍♂️ {t('races.activeRaces')}
          </Text>
          <Text style={[commonStyles.textWarm600, commonStyles.mb4]}>
            Henüz aktif yarışınız bulunmuyor.
          </Text>
          
          <View style={commonStyles.spaceY3}>
            <View style={[commonStyles.bgPrimary50, commonStyles.roundedLg, commonStyles.p3]}>
              <Text style={[commonStyles.textPrimary800, commonStyles.fontMedium]}>
                ➕ {t('races.createRace')}
              </Text>
            </View>
            
            <View style={[commonStyles.bgGreen50, commonStyles.roundedLg, commonStyles.p3]}>
              <Text style={[commonStyles.textGreen800, commonStyles.fontMedium]}>
                🏁 {t('races.joinRace')}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={[commonStyles.mt6, commonStyles.bgWhite, commonStyles.roundedXl, commonStyles.p6, commonStyles.shadowSm, commonStyles.borderCream200]}>
          <Text style={[commonStyles.textLg, commonStyles.fontSemibold, commonStyles.textWarm900, commonStyles.mb2]}>
            📊 {t('races.raceHistory')}
          </Text>
          <Text style={commonStyles.textWarm600}>
            Yarış geçmişiniz burada görünecek.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};
