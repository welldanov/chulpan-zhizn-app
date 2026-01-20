import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const NewYearCongratulationsScreen = () => {
  return (
    <ScreenLayout title={'28.12.2021'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Уважаемые клиенты!{'\n'}
            Примите наши искренние поздравления с наступающим Новым годом!
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            28.12.2021
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Хотим пожелать вам всем веры в себя и в свои силы, чтобы наступающий
            новый год стал для вас годом реализации самых смелых решений,
            открытия новых горизонтов и достижения новых вершин.Пусть новый год
            станет для вас самым счастливым и щедрым, а в домах будет уютно от
            сердечной теплоты близких и родных для вас людей!
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
