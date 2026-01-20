import React from 'react';
import { Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { MapProductCard } from '@/components/card/MapProductCard.tsx';

export const ChistopolScreen = () => {
  return (
    <ScreenLayout title={'Чистополь'}>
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
              Российская Федерация, Республика Татарстан, г. Чистополь,
              ул. Карла Маркса, д.47А{'\n'}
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
                +7 (84342) 5-20-96
              </Text>
              {'\n'}
              Дополнительный номер телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                +7 (84342) 5-16-35
              </Text>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Режим работы
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Пн - Пт с 07:45 до 18:00{'\n'}
              Сб с 08:00 до 12:00{'\n'}
              Вс - нерабочие дни.
            </StyledText>
          </PlainContainer>
          <MapProductCard organization={'chistopol'} />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
