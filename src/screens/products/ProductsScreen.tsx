import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { ProductCard } from '@/components/card/ProductCard.tsx';

import {
  ProductsScreenNavigation,
  ProductsStackParamList,
} from '@/navigation/types.tsx';
import { IconProps } from '@/types/IconFamilyType.ts';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';

// Interfaces
interface BaseProductsArrayProps {
  to: ProductsRoutesName;
  title: string;
}

// Types
type ProductsRoutesName = Exclude<
  keyof ProductsStackParamList,
  'ProductsScreen' | 'NewsStack'
>;

type ProductsArrayProps = BaseProductsArrayProps & IconProps;

const products = [
  {
    to: 'VoluntaryMixedInsuranceScreen',
    title: 'Добровольное смешанное страхование жизни граждан и детей',
    iconFamily: 'materialDesignIcons',
    iconName: 'human-female-female-child',
  },
  {
    to: 'MixedInsuranceScreen',
    title: 'Смешанное страхование жизни',
    iconFamily: 'materialDesignIcons',
    iconName: 'heart-pulse',
  },
  {
    to: 'AccidentsScreen',
    title: 'Добровольное страхование от несчастных случаев граждан и детей',
    iconFamily: 'materialDesignIcons',
    iconName: 'shield-account',
  },
  {
    to: 'GroupInsuranceScreen',
    title:
      'Добровольное коллективное страхование от несчастных \n' +
      'случаев работников за счет средств предприятий и организаций',
    iconFamily: 'materialDesignIcons',
    iconName: 'account-hard-hat',
  },
  {
    to: 'PensionInsuranceScreen',
    title: 'Пенсионное страхование',
    iconFamily: 'materialDesignIcons',
    iconName: 'human-cane',
  },
  {
    to: 'AccidentsIllnessesScreen',
    title: 'Добровольное страхование от несчастных случаев и болезней',
    iconFamily: 'materialDesignIcons',
    iconName: 'shield-plus',
  },
] satisfies ProductsArrayProps[];

export const ProductsScreen = () => {
  const navigation = useNavigation<ProductsScreenNavigation>();

  const navigateToNotifications = () => {
    navigation.navigate('NewsStack', { screen: 'NewsScreen' });
  };

  return (
    <ScreenLayout
      isInitialScreen={true}
      onPressNotifications={navigateToNotifications}
      title={'Продукты'}
    >
      <CustomScrollView isInitialScreen={true}>
        <View style={{ gap: SPACINGS.m }}>
          {products.map((product, index) => (
            <ProductCard
              key={index}
              icon={{
                iconFamily: product.iconFamily,
                iconName: product.iconName,
              }}
              title={product.title}
              onPress={() => navigation.navigate(product.to)}
            />
          ))}
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
