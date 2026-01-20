import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const CompanyWorkingMode2020Screen = () => {
  return (
    <ScreenLayout title={'06.04.2020'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Уважаемые партнеры и клиенты!{'\n'}
            Компания работает в штатном режиме!
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            06.04.2020
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Уважаемые партнеры и клиенты!
            {'\n'}
            Все офисы Компании начиная с 6 апреля 2020 года работают в штатном
            режиме!
            {'\n'}
            Услуги оказываются через удаленные каналы связи и цифровые сервисы.
            {'\n'}
            По всем вопросам можете обратиться по телефонам офисов Компании или
            к своему страховому агенту.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
