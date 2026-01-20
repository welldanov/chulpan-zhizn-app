import { Pressable, ViewStyle } from 'react-native';
import React from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Ionicons from '@react-native-vector-icons/ionicons';

import { COLORS } from '@/constants/colors.ts';
import { ANIMATION_DURATION, ICON_SIZES, SPACINGS } from '@/constants';

import { useNetworkCheck } from '@/hooks/useNetworkCheck.ts';

interface ScalePressIconProps {
  iconSize: keyof typeof ICON_SIZES;
  iconName: React.ComponentProps<typeof Ionicons>['name'];
  spacing?: keyof typeof SPACINGS;
  color?: string;
  bgColor?: string;
  isNetworkRequired?: boolean;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
}

export const ScalePressIcon: React.FC<ScalePressIconProps> = ({
  iconName,
  iconSize,
  spacing = 's',
  color = COLORS.white,
  bgColor = COLORS.lightBlue,
  isNetworkRequired = true,
  style,
  onPress,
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
      (scale.value = withTiming(0.95, { duration: ANIMATION_DURATION })),
      (scale.value = withTiming(1, { duration: ANIMATION_DURATION })),
    );
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable onPress={networkCheck(handlePress)} onPressIn={onPressIn}>
      <Animated.View
        style={[
          animatedStyle,
          {
            overflow: 'hidden',
            height: ICON_SIZES[iconSize] + SPACINGS[spacing] * 2,
            width: ICON_SIZES[iconSize] + SPACINGS[spacing] * 2,
            borderRadius: (ICON_SIZES[iconSize] + SPACINGS[spacing] * 2) / 2,
            backgroundColor: bgColor,
            padding: SPACINGS[spacing],
          },
          style,
        ]}
      >
        <Ionicons name={iconName} size={ICON_SIZES[iconSize]} color={color} />
      </Animated.View>
    </Pressable>
  );
};
