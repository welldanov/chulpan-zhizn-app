import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';

import {
  NewsScreenNavigation,
  NewsStackParamList,
} from '@/navigation/types.tsx';

const links: {
  to: keyof NewsStackParamList;
  time: string;
  text: string;
}[] = [
  {
    to: 'NewYearCongratulationsScreen',
    time: '28.12.2021',
    text: 'Уважаемые клиенты! Примите наши искренние поздравления с наступающим Новым годом!',
  },
  {
    to: 'WorkScheduleNovemberScreen',
    time: '27.10.2021',
    text: 'График работы с 1-7 ноября 2021г.',
  },
  {
    to: 'CompanyWorkingMode2021Screen',
    time: '28.04.2021',
    text: 'Уважаемые партнеры и клиенты! Компания работает в штатном режиме!',
  },
  {
    to: 'CompanyWorkingMode2020Screen',
    time: '06.04.2020',
    text: 'Уважаемые партнеры и клиенты! Компания работает в штатном режиме!',
  },
  {
    to: 'LicenseReissueScreen',
    time: '03.12.2019',
    text: 'О переоформлении лицензий ООО СК «Чулпан-Жизнь»',
  },
  {
    to: 'InsuranceProtectionScreen',
    time: '24.10.2019',
    text: 'Как повысить страховую защиту?',
  },
  {
    to: 'CapitalIncreaseScreen',
    time: '21.10.2019',
    text: 'Страховая компания Чулпан-Жизнь увеличила уставный капитал до 450 млн. рублей',
  },
  {
    to: 'SiteMarkingScreen',
    time: '18.10.2019',
    text: 'Маркировка сайтов финансовых организаций появилась на Mail.ru',
  },
  {
    to: 'PensionTimeScreen',
    time: '16.10.2019',
    text: 'Время пенсии определяем сами!',
  },
  {
    to: 'VehicleInsuranceNoticeScreen',
    time: '20.12.2017',
    text: 'Уважаемые страхователи, начиная с 1 января 2017 года',
  },
  {
    to: 'AnnualMeetingNoticeScreen',
    time: '20.12.2017',
    text: 'Сообщение о проведении годового общего собрания акционеров АО СК "Чулпан"',
  },
  {
    to: 'PortfolioTransferCompletionScreen',
    time: '20.12.2017',
    text: 'Сообщение о завершении передачи страхового портфеля',
  },
];

const longestLink = {
  time: '28.12.2021',
  text: 'Уважаемые клиенты! Примите наши искренние поздравления с наступающим Новым годом!',
};

export const NewsScreen = () => {
  const navigation = useNavigation<NewsScreenNavigation>();
  const [itemHeight, setItemHeight] = React.useState<number | null>(null);

  return (
    <ScreenLayout title={'Новости'}>
      <CustomScrollView>
        {itemHeight === null && (
          <View
            style={{
              padding: SPACINGS.m,
              position: 'absolute',
              opacity: 0,
            }}
            onLayout={e => setItemHeight(e.nativeEvent.layout.height)}
          >
            <StyledText weight={'medium'} color={COLORS.blue}>
              {longestLink.time}
            </StyledText>
            <StyledText>{longestLink.text}</StyledText>
          </View>
        )}

        <View style={{ gap: SPACINGS.m }}>
          {links.map((link, index) => (
            <ScalePressContainer
              key={index}
              spacing={'ml'}
              onPress={() => navigation.navigate(link.to)}
              style={[
                {
                  flexDirection: 'column',
                  justifyContent: 'center',
                },
                itemHeight ? { height: itemHeight } : {},
              ]}
            >
              <StyledText weight={'medium'} color={COLORS.blue}>
                {link.time}
              </StyledText>
              <StyledText>{link.text}</StyledText>
            </ScalePressContainer>
          ))}
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
