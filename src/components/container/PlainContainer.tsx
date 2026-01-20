import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

export type PlainContainerProps = {
  spacing?: keyof typeof SPACINGS;
  color?: string;
  style?: ViewStyle | ViewStyle[];
  children: React.ReactNode;
}

export const PlainContainer: React.FC<PlainContainerProps> = ({
  spacing = 's',
  color = COLORS.white,
  style,
  children,
}) => {
  return (
    <Animated.View
      style={[
        styles.container,
        {
          padding: SPACINGS[spacing],
          backgroundColor: color,
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: 20,
  },
});
