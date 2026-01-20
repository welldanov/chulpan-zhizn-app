import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppTabs } from '@/navigation/tabs/AppTabs';

import { RootStackParamList } from '@/navigation/types.tsx';

const Root = createNativeStackNavigator<RootStackParamList>();

export const RootStack = () => {
  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      <Root.Screen name="AppTabs" component={AppTabs} />
    </Root.Navigator>
  );
};
