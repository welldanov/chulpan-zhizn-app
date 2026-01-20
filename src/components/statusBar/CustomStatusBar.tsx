import React from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/colors.ts';

export const CustomStatusBar = () => {
  const insets = useSafeAreaInsets();

  const height =
    Platform.OS === 'android'
      ? StatusBar.currentHeight ?? insets.top
      : insets.top;

  return (
    <View
      pointerEvents="none"
      style={[
        styles.container,
        { height: height, backgroundColor: COLORS.blue },
      ]}
    >
      <StatusBar
        translucent={true}
        backgroundColor="transparent"
        barStyle={'light-content'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
});
