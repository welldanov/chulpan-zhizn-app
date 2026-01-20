import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { COLORS } from '@/constants/colors.ts';
import { SPACINGS } from '@/constants';

import {
  HeaderLayout,
  HeaderLayoutProps,
} from '@/components/layout/HeaderLayout.tsx';

type ScreenLayoutProps = HeaderLayoutProps & {
  children: React.ReactNode;
};

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  isInitialScreen = false,
  onPressNotifications,
  title = '',
  children,
}) => {
  return (
    <View style={styles.container}>
      <HeaderLayout
        isInitialScreen={isInitialScreen}
        onPressNotifications={onPressNotifications}
        title={title}
      />
      <View style={styles.contentWrapper}>
        <View style={styles.topShadow}>
          <LinearGradient
            colors={['rgba(246,246,246, 0.8)', 'rgba(246,246,246,0.00)']}
            style={{ flex: 1 }}
          />
        </View>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.blue,
  },
  contentWrapper: {
    position: 'relative',
    flex: 1,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    backgroundColor: COLORS.gray,
    overflow: 'hidden',
  },
  topShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: SPACINGS.m,

    shadowColor: 'red',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 15,
    zIndex: 10,
  },
});
