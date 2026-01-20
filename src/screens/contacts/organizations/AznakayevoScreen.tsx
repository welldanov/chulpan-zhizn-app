import React from 'react';
import { Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { MapProductCard } from '@/components/card/MapProductCard.tsx';

export const AznakayevoScreen = () => {
  return (
    <ScreenLayout title={'Азнакаево'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              АО СК «Чулпан»
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Адрес
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              423330, Российская Федерация, Республика Татарстан, г. Азнакаево,
              ул. Ленина, д.2А{'\n'}
              Адрес местонахождения совпадает с юридическим адресом.
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Телефоны
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Основной номер телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                8 (800) 700-44-90
              </Text>
              {'\n'}
              Дополнительный номер телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                +7 (85592) 7-37-62
              </Text>
              {'\n'}
              Дополнительный номер телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                +7 (85592) 7-41-17
              </Text>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Режим работы
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Пн - Пт с 7:45 до 17:00{'\n'}
              Сб и Вс - нерабочие дни.
            </StyledText>
          </PlainContainer>
          <MapProductCard organization={'aznakayevo'} />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
