import React from 'react';
import { StyleSheet } from 'react-native';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { PlainIcon } from '@/components/icon/PlainIcon.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';

import { IconProps } from '@/types/IconFamilyType.ts';

interface BaseProductCardProps {
  title: string;
  iconColor?: string;
  textColor?: string;
  isNetworkRequired?: boolean;
  onPress?: () => void;
}

type ProductCardProps = BaseProductCardProps & {
  icon: IconProps;
};

export const ProductCard = ({
  title,
  icon,
  iconColor = COLORS.blue,
  textColor = COLORS.black,
  isNetworkRequired = false,
  onPress,
}: ProductCardProps) => {
  return (
    <ScalePressContainer
      spacing="m"
      isNetworkRequired={isNetworkRequired}
      style={styles.card}
      onPress={onPress}
    >
      <PlainIcon
        {...icon}
        iconSize={'extra-big'}
        spacing={'xs'}
        color={iconColor}
      />
      <StyledText
        weight="medium"
        size="regular"
        color={textColor}
        numberOfLines={2}
        ellipsizeMode="tail"
        style={{ flex: 1, paddingRight: SPACINGS.xs }}
      >
        {title}
      </StyledText>
    </ScalePressContainer>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACINGS.sm,
  },
});
