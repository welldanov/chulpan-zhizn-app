import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { Award } from '@/components/award/Award.tsx';
import { BankAndChulpan } from '@/components/bankAndChulpan/BankAndChulpan.tsx';

import { HomeScreenNavigation } from '@/navigation/types.tsx';
import { StyledButton } from '@/components/button/StyledButton.tsx';

export const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigation>();

  const navigateToNotifications = () => {
    navigation.navigate('NewsStack', { screen: 'NewsScreen' });
  };

  return (
    <ScreenLayout
      title={'Главная'}
      onPressNotifications={navigateToNotifications}
      isInitialScreen={true}
    >
      <CustomScrollView isInitialScreen={true}>
        <View style={{ gap: SPACINGS.m }}>
          <Award />
          <PlainContainer spacing={'ml'}>
            <StyledText
              weight={'medium'}
              size={'medium'}
              style={{ marginBottom: SPACINGS.s }}
            >
              О компании
            </StyledText>
            <StyledText size={'small'} style={{ marginBottom: SPACINGS.s }}>
              Страховая Компания «Чулпан-Жизнь» является специализированной
              страховой компанией, осуществляющей страхование жизни.
            </StyledText>
            <StyledText size={'small'} style={{ marginBottom: SPACINGS.sm }}>
              Перечень видов деятельности:
              {'\n'}• добровольное страхование жизни;
              {'\n'}• добровольное личное страхование, за исключением
              добровольного страхования жизни.
            </StyledText>
            <StyledButton
              width={'s'}
              text={'Подробнее'}
              isNetworkRequired={false}
              onPress={() => navigation.navigate('AboutCompanyScreen')}
            />
          </PlainContainer>
          <BankAndChulpan />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
