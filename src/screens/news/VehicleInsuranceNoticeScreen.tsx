import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const VehicleInsuranceNoticeScreen = () => {
  return (
    <ScreenLayout title={'20.12.2017'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Уважаемые страхователи, начиная с 1 января 2017 года
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            20.12.2017
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Уважаемые страхователи, начиная с 1 января 2017 года Страховая
            компания «Чулпан» предоставляет возможность заключения договоров
            обязательного страхования гражданской ответственности владельцев
            транспортных средств, в виде электронного документа. Данной услугой
            вы можете воспользоваться пройдя в «Личный кабинет» на сайте
            компании.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
