import React from 'react';
import { View } from 'react-native';

import { SPACINGS } from '@/constants';

import { ScreenLayout } from '@/components/layout/ScreenLayout.tsx';
import { CustomScrollView } from '@/components/layout/scroll/CustomScrollView.tsx';
import { ProductCard } from '@/components/card/ProductCard.tsx';
import {
  InfoScreenNavigation,
  InfoStackParamList,
} from '@/navigation/types.tsx';

import { useNavigation } from '@react-navigation/native';

type InfoRoutesName = Exclude<
  keyof InfoStackParamList,
  'InfoScreen' | 'NewsStack'
>;

const msfos: {
  to: InfoRoutesName;
  title: string;
}[] = [
  {
    to: 'Msfo2024Screen',
    title: 'Отчетность по МСФО за 2024 год',
  },
  {
    to: 'Msfo2023Screen',
    title: 'Отчетность по МСФО за 2023 год',
  },
  {
    to: 'Msfo2022Screen',
    title: 'Отчетность по МСФО за 2022 год',
  },
  {
    to: 'Msfo2021Screen',
    title: 'Отчетность по МСФО за 2021 год',
  },
  {
    to: 'Msfo2020Screen',
    title: 'Отчетность по МСФО за 2020 год',
  },
  {
    to: 'Msfo2019Screen',
    title: 'Отчетность по МСФО за 2019 год',
  },
  {
    to: 'Msfo2018Screen',
    title: 'Отчетность по МСФО за 2018 год',
  },
  {
    to: 'Msfo2017Screen',
    title: 'Отчетность по МСФО за 2017 год',
  },
  {
    to: 'Msfo2016Screen',
    title: 'Отчетность по МСФО за 2016 год',
  },
  {
    to: 'Msfo2015Screen',
    title: 'Отчетность по МСФО за 2015 год',
  },
  {
    to: 'Msfo2014Screen',
    title: 'Отчетность по МСФО за 2014 год',
  },
  {
    to: 'Msfo2013Screen',
    title: 'Отчетность по МСФО за 2013 год',
  },
  {
    to: 'Msfo2012Screen',
    title: 'Отчетность по МСФО за 2012 год',
  },
];

export const MsfoScreen = () => {
  const navigation = useNavigation<InfoScreenNavigation>();

  return (
    <ScreenLayout title={'Отчетность по МСФО'}>
      <CustomScrollView>
        <View style={{ gap: SPACINGS.m }}>
          {msfos.map((msfo, index) => (
            <ProductCard
              key={index}
              title={msfo.title}
              icon={{
                iconFamily: 'materialDesignIcons',
                iconName: 'file-document',
              }}
              onPress={() => navigation.navigate(msfo.to)}
            />
          ))}
        </View>
      </CustomScrollView>
    </ScreenLayout>
  );
};
