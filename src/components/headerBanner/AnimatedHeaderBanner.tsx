import React from 'react';
import Animated, {
  useAnimatedStyle,
  SharedValue,
  interpolateColor,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HEADER_HEIGHT, SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { StyledText } from '@/components/text/StyledText.tsx';

export interface AnimatedNetworkBannerProps {
  variant: 'error' | 'success';
  opacity: SharedValue<number>;
  colorProgress: SharedValue<number>;
}

export const AnimatedHeaderBanner: React.FC<AnimatedNetworkBannerProps> = ({
  variant,
  opacity,
  colorProgress,
}) => {
  const insets = useSafeAreaInsets();

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    backgroundColor:
      variant === 'success'
        ? COLORS.green
        : interpolateColor(
            colorProgress.value,
            [0, 1],
            [COLORS.lightPink, COLORS.pink],
          ),
  }));

  return (
    <Animated.View
      style={[
        styles.container,
        {
          height: HEADER_HEIGHT - SPACINGS.s + insets.top,
          paddingTop: insets.top,
        },
        style,
      ]}
    >
      <StyledText
        color={variant === 'success' ? COLORS.stateSuccess : COLORS.stateRed}
      >
        {variant === 'success'
          ? 'Соединение восстановлено'
          : 'Проверьте соединение с интернетом'}
      </StyledText>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    zIndex: 20,
  },
});
