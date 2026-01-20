import React from 'react';
import { FlatList, FlatListProps, StyleSheet } from 'react-native';

import { Copyright } from '@/components/layout/Copyright.tsx';
import { SPACINGS, TAB_BAR_HEIGHT } from '@/constants';

type CustomFlatListProps<T> = FlatListProps<T> & {
  isInitialScreen?: boolean;
};

export function CustomFlatList<T>({
  isInitialScreen = false,
  ...props
}: CustomFlatListProps<T>) {
  return (
    <FlatList
      {...props}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
      ListFooterComponent={isInitialScreen ? <Copyright /> : null}
    />
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: SPACINGS.m,
    paddingHorizontal: SPACINGS.m,
    paddingTop: SPACINGS.m,
    paddingBottom: TAB_BAR_HEIGHT + 16,
  },
});
