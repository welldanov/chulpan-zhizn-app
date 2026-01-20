import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import Ionicons from '@react-native-vector-icons/ionicons';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

import { COLORS } from '@/constants/colors.ts';
import { ICON_SIZES, SPACINGS } from '@/constants';

import { IconProps } from '@/types/IconFamilyType.ts';

interface BaseIconProps {
  iconSize: keyof typeof ICON_SIZES;
  spacing?: keyof typeof SPACINGS;
  color?: string;
  bgColor?: string;
  style?: ViewStyle | ViewStyle[];
  onPress?: () => void;
}

type PlainIconProps = BaseIconProps & IconProps;

export const PlainIcon = ({
  iconName,
  iconFamily,
  iconSize,
  spacing = 's',
  color = COLORS.white,
  bgColor = 'transparent',
  style,
  onPress,
}: PlainIconProps) => {
  const size = ICON_SIZES[iconSize] + SPACINGS[spacing] * 2;

  const tap = Gesture.Tap().onEnd(() => {
    // if (!isOnline) {
    //   triggerAttention();
    //   return;
    // }
    if (onPress) scheduleOnRN(onPress);
  });

  return (
    <GestureDetector gesture={tap}>
      <View
        style={[
          styles.container,
          {
            height: size,
            width: size,
            borderRadius: size / 2,
            backgroundColor: bgColor,
            padding: SPACINGS[spacing],
          },
          style,
        ]}
      >
        {iconFamily === 'ionicons' && (
          <Ionicons name={iconName} size={ICON_SIZES[iconSize]} color={color} />
        )}
        {iconFamily === 'materialDesignIcons' && (
          <MaterialDesignIcons
            name={iconName}
            size={ICON_SIZES[iconSize]}
            color={color}
          />
        )}
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
