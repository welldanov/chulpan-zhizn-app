import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors.ts';
import { HEADER_HEIGHT, SPACINGS } from '@/constants';

import { StyledText } from '@/components/text/StyledText.tsx';

export interface NoNetworkProps {
  variant: 'error' | 'success';
}

export const HeaderBanner: React.FC<NoNetworkProps> = ({ variant }) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          height: HEADER_HEIGHT - SPACINGS.s + insets.top,
          paddingTop: insets.top,
          backgroundColor: variant === 'error' ? COLORS.pink : COLORS.green,
        },
      ]}
    >
      <StyledText
        color={variant === 'error' ? COLORS.stateRed : COLORS.stateSuccess}
      >
        {variant === 'error'
          ? 'Проверьте соединение с интернетом'
          : 'Соединение восстановлено'}
      </StyledText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
});
