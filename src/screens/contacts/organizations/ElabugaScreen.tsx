import React from 'react';
import { Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { MapProductCard } from '@/components/card/MapProductCard.tsx';

export const ElabugaScreen = () => {
  return (
    <ScreenLayout title={'Елабуга'}>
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
              423603, Российская Федерация, Республика Татарстан, г. Елабуга,
              пр. Нефтяников, д.60А{'\n'}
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
                +7 (85557) 7-21-87
              </Text>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Режим работы
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Пн - Пт с 7:45 до 12:00, 13:15 до 17:00{'\n'}
              Сб и Вс - нерабочие дни.
            </StyledText>
          </PlainContainer>
          <MapProductCard organization={'elabuga'} />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
