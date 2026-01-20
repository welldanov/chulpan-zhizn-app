import React from 'react';
import { Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { MapProductCard } from '@/components/card/MapProductCard.tsx';

export const NurlatScreen = () => {
  return (
    <ScreenLayout title={'Нурлат'}>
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
              Российская Федерация, Республика Татарстан, г. Нурлат,
              ул. Советская, д.193{'\n'}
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
                +7 (84345) 2-72-22
              </Text>
              {'\n'}
              Дополнительный номер телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                +7 (84345) 2-72-10
              </Text>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Режим работы
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Пн - Пт с 07:45 до 17:00{'\n'}
              Сб и Вс - нерабочие дни.
            </StyledText>
          </PlainContainer>
          <MapProductCard organization={'nurlat'} />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
