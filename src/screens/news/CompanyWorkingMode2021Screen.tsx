import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const CompanyWorkingMode2021Screen = () => {
  return (
    <ScreenLayout title={'28.04.2021'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Уважаемые партнеры и клиенты!{'\n'}
            Компания работает в штатном режиме!
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            28.04.2021
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Уважаемые партнеры и клиенты!
            {'\n'}
            Все офисы Компании в период с 4 мая по 7 мая 2021 года работают в
            штатном режиме!
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
