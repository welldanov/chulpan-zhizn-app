import React from 'react';
import { Linking, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';

import {
  ContactsScreenNavigation,
  ContactsStackParamList,
} from '@/navigation/types.tsx';
import { IconProps } from '@/types/IconFamilyType.ts';
import { ProductCard } from '@/components/card/ProductCard.tsx';

// Interfaces
interface BaseCardsArrayProps {
  to: ContactsRoutesName;
  title: string;
}

// Types
type ContactsRoutesName = Exclude<
  keyof ContactsStackParamList,
  'ContactsScreen' | 'NewsStack'
>;

type CardsArrayProps = BaseCardsArrayProps & IconProps;

const cards = [
  {
    to: 'BoardOfDirectorsScreen',
    title: 'Совет директоров и руководство',
    iconFamily: 'materialDesignIcons',
    iconName: 'human-queue',
  },
  {
    to: 'CentralOfficeScreen',
    title: 'Центральный офис',
    iconFamily: 'materialDesignIcons',
    iconName: 'home',
  },
  {
    to: 'RegionalNetworkScreen',
    title: 'Региональная сеть',
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'WriteUsScreen',
    title: 'Напишите нам',
    iconFamily: 'materialDesignIcons',
    iconName: 'pen',
  },
  {
    to: 'CallUsScreen',
    title: 'Перезвонить вам?',
    iconFamily: 'materialDesignIcons',
    iconName: 'phone',
  },
] satisfies CardsArrayProps[];

export const ContactsScreen = () => {
  const navigation = useNavigation<ContactsScreenNavigation>();

  const navigateToNotifications = () => {
    navigation.navigate('NewsStack', { screen: 'NewsScreen' });
  };

  return (
    <ScreenLayout
      isInitialScreen={true}
      onPressNotifications={navigateToNotifications}
      title={'Контакты'}
    >
      <CustomScrollView isInitialScreen={true}>
        <View style={{ gap: SPACINGS.m }}>
          {cards.map((card, index) => (
            <ProductCard
              key={index}
              icon={{
                iconFamily: card.iconFamily,
                iconName: card.iconName,
              }}
              title={card.title}
              onPress={() => navigation.navigate(card.to)}
            />
          ))}
          <ProductCard
            icon={{
              iconFamily: 'materialDesignIcons',
              iconName: 'message-draw',
            }}
            title={'Опрос для клиентов'}
            onPress={() =>
              Linking.openURL('https://forms.gle/xa8kUf1JTcX8VSJh6')
            }
          />
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
