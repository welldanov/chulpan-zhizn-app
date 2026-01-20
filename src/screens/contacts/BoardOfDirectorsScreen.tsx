import React from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const BoardOfDirectorsScreen = () => {
  return (
    <ScreenLayout title={'Совет директоров и руководство'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Совет директоров ООО СК «Чулпан-Жизнь»
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Председатель Совета директоров ООО СК «Чулпан-Жизнь»
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Вафин Фарит Салихович – генеральный директор АО СК «Чулпан».
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Члены Совета директоров ООО СК «Чулпан-Жизнь»
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Леухина Елена Петровна - главный бухгалтер – начальник Управления
              бухгалтерского учета и отчетности АО СК «Чулпан».
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Кулемина Эльвира Ринатовна - начальник Управления экономики и
              финансов АО СК «Чулпан».
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Яковлева Светлана Петровна - начальник Административно-правового
              управления АО СК «Чулпан».
            </StyledText>
            <StyledText style={{ marginTop: SPACINGS.xs }} color={COLORS.black}>
              Бареева Фарида Фоатовна - начальник экономического отдела АО СК
              «Чулпан».
            </StyledText>
          </PlainContainer>
          <PlainContainer spacing={'ml'}>
            <StyledText weight={'medium'} size={'medium'} color={COLORS.blue}>
              Руководство ООО СК «Чулпан-Жизнь»
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.s }}>
              Садыков Рустем Исмагилович{' '}
              <StyledText color={COLORS.black}>
                – Единоличный исполнительный орган-директор
              </StyledText>
            </StyledText>
            <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
              Вильданова Наталья Павловна{' '}
              <StyledText color={COLORS.black}>– Главный бухгалтер</StyledText>
            </StyledText>
          </PlainContainer>
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
