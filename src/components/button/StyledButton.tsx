import React from 'react';

import { COLORS } from '@/constants/colors.ts';

import { ScalePressContainer } from '@/components/container/ScalePressContainer.tsx';
import { StyledText } from '@/components/text/StyledText.tsx';

export const BUTTON_WIDTHS = {
  xs: 104,
  s: 128,
  m: 152,
  l: 176,
  xl: 200,
  xxl: 224,
};

interface RippleButtonProps {
  width: keyof typeof BUTTON_WIDTHS;
  text: string;
  color?: string;
  textColor?: string;
  isNetworkRequired?: boolean;
  onPress?: () => void;
}

export const StyledButton: React.FC<RippleButtonProps> = ({
  width,
  color = COLORS.lightBlue,
  textColor = COLORS.white,
  isNetworkRequired = true,
  onPress,
  text,
}) => {
  return (
    <ScalePressContainer
      color={color}
      isNetworkRequired={isNetworkRequired}
      onPress={onPress}
      style={{ alignItems: 'center', width: BUTTON_WIDTHS[width] }}
    >
      <StyledText weight={'medium'} size={'regular'} color={textColor}>
        {text}
      </StyledText>
    </ScalePressContainer>
  );
};
