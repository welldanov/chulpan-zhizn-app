import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const PensionTimeScreen = () => {
  return (
    <ScreenLayout title={'16.10.2019'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Время пенсии определяем сами!
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            16.10.2019
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Каждый человек с приближением старости все чаще начинает
            задумываться о размерах будущей пенсии.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Тот факт, что накопления в рамках пенсионной системы с 2014 года
            заморожены (не индексируются), а так же увеличение пенсионного
            возраста, побудило россиян заняться накопительным пенсионным
            страхованием. Страховая компания Чулпан-Жизнь идёт в ногу со
            временем и с 2013 года предлагает программу пенсионного страхования.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Программа пенсионного страхования ООО СК «Чулпан-Жизнь» даёт
            возможность клиенту не только решить полностью либо частично вопросы
            своей пенсии, но и выгодно вложить свои финансы. Помимо высокой
            разницы между взносами и страховыми выплатами у страхователя есть
            возможность возврата НДФЛ, что фактически даёт дополнительный доход
            13% на сумму страховых взносов.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Пенсионное страхование в Чулпан-Жизнь позволяет застрахованному лицу
            самостоятельно определять время, когда начнутся выплаты. Это значит,
            что страховую пенсию можно начать получать еще до того, как
            страхователь достигнет пенсионного возраста.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Указанный в договоре страхования выгодоприобретатель сможет получить
            выплату, в случае смерти страхователя до наступления страхового
            случая, в размере годовой страховой суммы и выкупной суммы. А в
            случае смерти страхователя после наступления страхового случая в
            размере годовой страховой суммы.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Для наших граждан гораздо привычнее доверить деньги банку. И может
            возникнуть мысль: а может лучше положить деньги в банк? На практике
            же получается, что банковские вклады приносят достаточно скромные
            проценты, а значит, с учетом инфляции, отложенные на определенном
            этапе жизни средства могут не оправдать в будущем надежд на
            безбедную жизнь.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            О выгоде пенсионного страхования твердит весь мировой опыт. Именно
            добровольное страхование для наших пенсионеров позволяет
            самостоятельно определить размер обеспечения на том этапе жизни,
            когда работать будет уже сложно.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Приглашаем Вас в офисы страховой компании Чулпан-Жизнь для получения
            более подробной информации по пенсионному страхованию.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
