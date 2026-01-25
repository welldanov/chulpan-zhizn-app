import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { SPACINGS } from '@/constants';
import { FILES } from '@/constants/files.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';
import { PlainContainer } from '@/components/container/PlainContainer.tsx';
import { ProductCard } from '@/components/card/ProductCard.tsx';

import { downloadFile } from '@/services/downloadFile.ts';

import {
  InfoScreenNavigation,
  InfoStackParamList,
} from '@/navigation/types.tsx';
import { IconProps } from '@/types/IconFamilyType.ts';
import { StyledButton } from '@/components/button/StyledButton.tsx';

// Interfaces
interface BaseCardsArrayProps {
  isNetworkRequired: boolean;
  to: InfoRoutesName;
  title: string;
}

// Types
type InfoRoutesName = Exclude<
  keyof InfoStackParamList,
  'InfoScreen' | 'NewsStack'
>;

type CardsArrayProps = BaseCardsArrayProps & IconProps;

const cards = [
  {
    isNetworkRequired: false,
    to: 'FinancialStatementsScreen',
    title: 'Годовая бухгалтерская отчетность',
    iconFamily: 'materialDesignIcons',
    iconName: 'account-file',
  },
  {
    isNetworkRequired: false,
    to: 'MsfoScreen',
    title: 'Отчетность по МСФО',
    iconFamily: 'materialDesignIcons',
    iconName: 'file-document-check',
  },
  {
    isNetworkRequired: false,
    to: 'BasicStandardsScreen',
    title: 'Базовые стандарты ВСС',
    iconFamily: 'materialDesignIcons',
    iconName: 'file',
  },
  {
    isNetworkRequired: true,
    to: 'AgentsRegistryScreen',
    title: 'Реестр страховых агентов',
    iconFamily: 'materialDesignIcons',
    iconName: 'account-multiple',
  },
  {
    isNetworkRequired: false,
    to: 'InactiveRulesReservePositionsScreen',
    title: 'Недействующие правила страхования и положения о резервах',
    iconFamily: 'materialDesignIcons',
    iconName: 'file-document-remove',
  },
  {
    isNetworkRequired: false,
    to: 'WorkingConditionsScreen',
    title: 'Результаты проведения специальной оценки условий труда',
    iconFamily: 'materialDesignIcons',
    iconName: 'check-decagram',
  },
] satisfies CardsArrayProps[];

const files: { title: string; onPress: () => {} }[] = [
  {
    title: 'Политика информационной безопасности ООО СК "Чулпан-Жизнь"',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_INFOBEZ_POLICY,
        filename: 'InfobezPolicy',
        extension: 'pdf',
      }),
  },
  {
    title: 'Порядок расторжения договоров страхования',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_RESERVES_FORMATION,
        filename: 'ReservesFormation',
        extension: 'pdf',
      }),
  },
  {
    title: 'Карточка предприятия',
    onPress: () =>
      downloadFile({
        url: FILES.REACT_APP_ENTERPRISE_CARD,
        filename: 'EnterpriseCard',
        extension: 'doc',
      }),
  },
];

export const InfoScreen = () => {
  const navigation = useNavigation<InfoScreenNavigation>();

  const navigateToNotifications = () => {
    navigation.navigate('NewsStack', { screen: 'NewsScreen' });
  };

  return (
    <ScreenLayout
      isInitialScreen={true}
      onPressNotifications={navigateToNotifications}
      title={'Информация'}
    >
      <CustomScrollView isInitialScreen={true}>
        <View style={{ gap: SPACINGS.m }}>
          <PlainContainer spacing={'ml'}>
            <StyledText
              weight={'medium'}
              size={'medium'}
              style={{ marginBottom: SPACINGS.s }}
            >
              Информация для клиентов
            </StyledText>
            <StyledText size={'small'} style={{ marginBottom: SPACINGS.sm }}>
              • Надзорная и контрольная функция
              {'\n'}• Обращение получателей страховых услуг
              {'\n'}• Информация о способах защиты прав получателей страховых
              услуг
              {'\n'}• Рекомендации получателю страховых услуг по включению в
              обращение к страховой организации информации и документов
              {'\n'}• Рекомендации для потребителей по подготовке жалоб и
              обращений в страховую организацию
            </StyledText>
            <StyledButton
              width={'s'}
              text={'Читать'}
              isNetworkRequired={false}
              onPress={() => navigation.navigate('InfoClientsScreen')}
            />
          </PlainContainer>

          <View style={{ gap: SPACINGS.m }}>
            {cards.map((card, index) => (
              <ProductCard
                key={index}
                icon={{
                  iconFamily: card.iconFamily,
                  iconName: card.iconName,
                }}
                title={card.title}
                isNetworkRequired={card.isNetworkRequired}
                onPress={() => navigation.navigate(card.to)}
              />
            ))}
            {files.map((file, index) => (
              <ProductCard
                key={index}
                title={file.title}
                isNetworkRequired={true}
                icon={{
                  iconFamily: 'materialDesignIcons',
                  iconName: 'arrow-down-circle',
                }}
                onPress={file.onPress}
              />
            ))}
          </View>
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
