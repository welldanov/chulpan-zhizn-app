import React from 'react';

import { COLORS } from '@/constants/colors.ts';
import { ORGANIZATIONS } from '@/constants/organization.ts';

import { ProductCard } from '@/components/card/ProductCard.tsx';
import { openYandexMaps } from '@/services/openYandexMaps.ts';

export const MapProductCard = ({
  organization,
}: {
  organization: keyof typeof ORGANIZATIONS;
}) => {
  return (
    <ProductCard
      title={'Открыть в Яндекс Картах'}
      icon={{ iconFamily: 'materialDesignIcons', iconName: 'map-marker' }}
      iconColor={COLORS.yandexRed}
      onPress={() => openYandexMaps(ORGANIZATIONS[organization])}
    />
  );
};
