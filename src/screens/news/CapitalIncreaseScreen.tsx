import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';

export const CapitalIncreaseScreen = () => {
  return (
    <ScreenLayout title={'21.10.2019'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Страховая компания Чулпан-Жизнь увеличила уставный капитал до 450
            млн. рублей
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            21.10.2019
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            СК Чулпан-Жизнь увеличила свой уставный капитал на 87,5% с 240 млн.
            рублей до 450 млн. рублей, данное изменение внесено в уставные
            документы компании и зарегистрировано ИФНС 11 октября 2019 года.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Увеличение уставного капитала является заблаговременной реакцией на
            требование законодательства.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Федеральный закон от 29.07.2018 года №251-ФЗ «О внесении изменений в
            Закон Российской Федерации «Об организации страхового дела в
            Российской Федерации» вступает в силу с 1 января 2019 года. Ключевым
            пунктом нового закона является повышение требований к уставному
            капиталу страховщиков. Для страховщиков жизни требования к капиталу
            возрастают с 240 млн. рублей до 450 млн. рублей.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Для действующих страховщиков установлен переходный период: свой
            капитал они должны привести в соответствие новым требованиям до 1
            января 2022 года. Повышение требований будет поэтапным. Капитал
            страховщиков жизни к 1 января 2020 года должен составлять не менее
            310 млн. рублей, к 1 января 2021 года – 380 млн. рублей и к 1 января
            2022 года – 450 млн. рублей.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Досрочное увеличение уставного капитала свидетельствует о высокой
            надежности и устойчивости страховой компании Чулпан-Жизнь.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
