import React from 'react';
import { ScrollView, ScrollViewProps, StyleSheet } from 'react-native';

import { Copyright } from '@/components/layout/Copyright.tsx';
import { SPACINGS, TAB_BAR_HEIGHT } from '@/constants';

type CustomScrollViewPropsProps = ScrollViewProps & {
  isInitialScreen?: boolean;
  children: React.ReactNode;
};

export const CustomScrollView: React.FC<CustomScrollViewPropsProps> = ({
  isInitialScreen = false,
  children,
  ...props
}) => {
  return (
    <ScrollView
      {...props}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {children}
      {isInitialScreen && <Copyright />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: SPACINGS.m,
    paddingTop: SPACINGS.m,
    paddingBottom: TAB_BAR_HEIGHT + 16,
  },
});
