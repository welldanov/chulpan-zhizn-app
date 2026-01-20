import React from 'react';
import BootSplash from 'react-native-bootsplash';
import { StyleSheet, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { RootStack } from '@/navigation/stack/RootStack.tsx';

export const AppNavigationContainer = () => {
  return (
    <NavigationContainer onReady={() => BootSplash.hide({ fade: true })}>
      <View style={styles.navigationLayout}>
        <RootStack />
      </View>
    </NavigationContainer>
  );
};

export const AppNavigator = () => {
  return (
    <GestureHandlerRootView style={styles.navigationLayout}>
      <AppNavigationContainer />
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  navigationLayout: {
    flex: 1,
  },
});
