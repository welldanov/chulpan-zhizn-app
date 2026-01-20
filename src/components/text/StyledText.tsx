import { StyleSheet, Text, TextProps } from 'react-native';
import React from 'react';

import { FONTS } from '@/constants/fonts.ts';
import { COLORS } from '@/constants/colors.ts';

type StyledTextProps = TextProps & {
  weight?: 'regular' | 'medium' | 'bold' | 'light';
  size?: 'extra-small' | 'small' | 'regular' | 'medium' | 'big';
  color?: string;
};

export const StyledText: React.FC<StyledTextProps> = ({
  style,
  weight = 'regular',
  size = 'regular',
  color = COLORS.navy,
  ...props
}) => {
  return (
    <Text
      style={[
        styles.base,
        { color: color },
        weight === 'regular' ? styles.regular : null,
        weight === 'medium' ? styles.medium : null,
        weight === 'bold' ? styles.bold : null,
        weight === 'light' ? styles.light : null,

        size === 'extra-small' ? styles.fsExtraSmall : null,
        size === 'small' ? styles.fsSmall : null,
        size === 'regular' ? styles.fsRegular : null,
        size === 'medium' ? styles.fsMedium : null,
        size === 'big' ? styles.fsBig : null,

        style,
      ]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  base: {},
  // fontWeights
  regular: {
    fontFamily: FONTS.regular,
  },
  medium: {
    fontFamily: FONTS.medium,
  },
  bold: {
    fontFamily: FONTS.bold,
  },
  light: {
    fontFamily: FONTS.light,
  },
  // fontSizes
  fsExtraSmall: {
    fontSize: 12,
  },
  fsSmall: {
    fontSize: 14,
  },
  fsRegular: {
    fontSize: 16,
  },
  fsMedium: {
    fontSize: 20,
  },
  fsBig: {
    fontSize: 24,
  },
});
