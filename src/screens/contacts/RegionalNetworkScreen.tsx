import React from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';

import {
  ContactsScreenNavigation,
  ContactsStackParamList,
} from '@/navigation/types.tsx';
import { IconProps } from '@/types/IconFamilyType.ts';
import { ProductCard } from '@/components/card/ProductCard.tsx';
import { useNavigation } from '@react-navigation/native';

// Interfaces
interface BaseCardsArrayProps {
  to: ContactsRoutesName;
  title: string;
  color: string;
}

// Types
type ContactsRoutesName = Exclude<
  keyof ContactsStackParamList,
  'ContactsScreen' | 'NewsStack'
>;

type CardsArrayProps = BaseCardsArrayProps & IconProps;

const cards = [
  {
    to: 'AznakayevoScreen',
    title: 'Азнакаево — ул. Ленина, 2а',
    color: COLORS.networkBlueFirst,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'BavlyScreen',
    title: 'Бавлы — ул. Пушкина, д.27',
    color: COLORS.networkBlueSecond,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'BugulmaScreen',
    title: 'Бугульма — ул. Мусы Джалиля, д.22',
    color: COLORS.networkBlueThird,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'JalilScreen',
    title: 'Джалиль — ул. Ахмадиева, д.12',
    color: COLORS.networkBlueFourth,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'ElabugaScreen',
    title: 'Елабуга — пр. Нефтяников, д.60а',
    color: COLORS.networkBlueFirst,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'ZainskScreen',
    title: 'Заинск — ул. Нефтяников, д.37',
    color: COLORS.networkBlueSecond,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'KazanScreen',
    title: 'Казань — ул. Пушкина, д.30 офис 210',
    color: COLORS.networkBlueThird,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'LeninogorskScreen',
    title: 'Лениногорск — ул. Заварыкина, д.2а',
    color: COLORS.networkBlueFourth,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'NaberezhnyeChelnyScreen',
    title: 'Набережные Челны — пр. Мира, д.40, комп.6/05',
    color: COLORS.networkBlueFirst,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'NizhnekamskScreen',
    title: 'Нижнекамск — ул. Кайманова, д.1',
    color: COLORS.networkBlueSecond,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'NurlatScreen',
    title: 'Нурлат — ул. Советская, д.193',
    color: COLORS.networkBlueThird,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
  {
    to: 'ChistopolScreen',
    title: 'Чистополь — ул. К.Маркса, д.47а',
    color: COLORS.networkBlueFourth,
    iconFamily: 'materialDesignIcons',
    iconName: 'earth',
  },
] satisfies CardsArrayProps[];

export const RegionalNetworkScreen = () => {
  const navigation = useNavigation<ContactsScreenNavigation>();

  return (
    <ScreenLayout title={'Региональная сеть'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          {cards.map((card, index) => (
            <ProductCard
              key={index}
              title={card.title}
              icon={{ iconFamily: card.iconFamily, iconName: card.iconName }}
              iconColor={card.color}
              onPress={() => navigation.navigate(card.to)}
            />
          ))}
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
