import React from 'react';
import { Linking, Text, View } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { LinkCard } from '@/components/card/LinkCard.tsx';

export const SiteMarkingScreen = () => {
  return (
    <ScreenLayout title={'18.10.2019'}>
      <CustomScrollView>
        <PlainContainer spacing={'ml'}>
          <StyledText size={'medium'} weight={'medium'} color={COLORS.blue}>
            Маркировка сайтов финансовых организаций появилась на Mail.ru
          </StyledText>
          <StyledText weight={'medium'} style={{ marginTop: SPACINGS.xs }}>
            18.10.2019
          </StyledText>
          <View style={{ marginTop: SPACINGS.m }}>
            <LinkCard
              title={'Источник — www.asn-news.ru'}
              onPress={() =>
                Linking.openURL(
                  'https://www.asn-news.ru/news/71707#ixzz62W5redJD',
                )
              }
            />
          </View>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            В поисковой выдаче Mail.ru появился специальный значок (синий кружок
            с галочкой), информирующий потребителя о том, что на
            промаркированном сайте предлагаются услуги финансовой организации,
            которая находится под надзором Банка России.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Услуга доступна пользователям как в мобильной версии, так и в версии
            для ПК. Таким образом, получил развитие проект, ранее реализованный
            Банком России совместно с компанией «Яндекс», сообщает ЦБ.
          </StyledText>
          <StyledText color={COLORS.black} style={{ marginTop: SPACINGS.s }}>
            Проект по маркировке в поисковой системе «Яндекс» был начат
            регулятором в июне 2017 г., и первыми маркер получили
            микрофинансовые организации. Впоследствии к проекту присоединились
            страховщики и другие участники финансового рынка. Инструмент
            предоставляет потребителю возможность выбирать в онлайн-пространстве
            компании, которые работают законно и обладают соответствующим
            статусом. Кроме того, минимизирована возможность для действующих в
            Интернете нелегальных компаний, в том числе двойников, вводить в
            заблуждение потребителя финансовых услуг.
          </StyledText>
        </PlainContainer>
      </CustomScrollView>
    </ScreenLayout>
  );
};
