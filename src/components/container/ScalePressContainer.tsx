import React from 'react';
import { Pressable, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { ANIMATION_DURATION, SPACINGS } from '@/constants';
import { COLORS } from '@/constants/colors.ts';

import { useNetworkCheck } from '@/hooks/useNetworkCheck.ts';

interface ScalePressContainerProps {
  spacing?: keyof typeof SPACINGS;
  color?: string;
  isNetworkRequired?: boolean;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
  children: React.ReactNode;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const ScalePressContainer: React.FC<ScalePressContainerProps> = ({
  spacing = 's',
  color = COLORS.white,
  isNetworkRequired = true,
  style,
  onPress,
  children,
}) => {
  const networkCheck = useNetworkCheck();
  const scale = useSharedValue(1);

  const handlePress = () => {
    if (!onPress) return;

    if (isNetworkRequired) networkCheck(onPress)();
    else onPress();
  };

  const onPressIn = () => {
    scale.value = withSequence(
      (scale.value = withTiming(0.97, { duration: ANIMATION_DURATION })),
      (scale.value = withTiming(1, { duration: ANIMATION_DURATION })),
    );
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={onPressIn}
      style={[
        animatedStyle,
        {
          overflow: 'hidden',
          borderRadius: 20,
          backgroundColor: color,
          padding: SPACINGS[spacing],
        },
        style,
      ]}
    >
      {children}
    </AnimatedPressable>
  );
};
