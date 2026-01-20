import React from 'react';
import { Image, Linking, StyleSheet, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';

export const BankAndChulpan = () => {
  return (
    <View style={styles.row}>
      <ScalePressContainer
        spacing="m"
        isNetworkRequired={false}
        style={styles.card}
        onPress={() => Linking.openURL('https://www.cbr.ru/')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('@/assets/img/centralBank.jpg')}
            style={{ width: 45, height: 45 }}
          />
        </View>

        <StyledText weight="medium" size="regular" color={COLORS.black}>
          Центральный банк{'\n'}Российской Федерации
        </StyledText>
      </ScalePressContainer>

      <ScalePressContainer
        spacing="m"
        isNetworkRequired={false}
        style={styles.card}
        onPress={() => Linking.openURL('http://www.chulpan.ru/main')}
      >
        <View style={styles.iconContainer}>
          <Image
            source={require('@/assets/img/chulpanLogo.png')}
            style={{ width: 80, height: 25 }}
          />
        </View>

        <StyledText weight="medium" size="regular" color={COLORS.black}>
          Страховая{'\n'}компания "Чулпан"
        </StyledText>
      </ScalePressContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'column',
    gap: SPACINGS.m,
  },
  card: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
    gap: SPACINGS.m,
  },
  iconContainer: {
    width: 85,
    alignItems: 'center',
  },
});
