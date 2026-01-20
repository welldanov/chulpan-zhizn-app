import React from 'react';
import { Text, View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { MapProductCard } from '@/components/card/MapProductCard.tsx';

export const CentralOfficeScreen = () => {
  return (
    <ScreenLayout title={'Центральный офис'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Центральный офис ООО СК «Чулпан-Жизнь»
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Адрес
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              423462, Российская Федерация, Республика Татарстан, Альметьевский
              район, г. Альметьевск, ул. Советская, д.178.{'\n'}
              Адрес местонахождения совпадает с юридическим адресом.
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Телефоны
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Номер многоканального телефона:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                (8553) 37-55-10
              </Text>
              {'\n'}
              Факс:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                (8553) 37-55-12{'\n'}
              </Text>
              Горячая бесплатная телефонная линия:{'\n'}
              <Text style={{ textDecorationLine: 'underline' }}>
                8-800-700-44-90
              </Text>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Режим работы
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Пн - Пт с 07:45 до 17:00{'\n'}
              Время обеденного перерыва - с 12:00 до 13:15{'\n'}
              Сб и Вс - нерабочие дни.
            </StyledText>
          </PlainContainer>
          <MapProductCard organization={'almetyevsk'} />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
