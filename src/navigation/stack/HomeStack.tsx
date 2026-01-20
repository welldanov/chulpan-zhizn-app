import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREEN_OPTIONS } from '@/constants';

import { HomeScreen } from '@/screens/home/HomeScreen.tsx';
import { AboutCompanyScreen } from '@/screens/home/AboutCompanyScreen.tsx';
import { LicensesScreen } from '@/screens/home/LicensesScreen.tsx';
import { NewsStack } from '@/navigation/stack/NewsStack.tsx';

import { HomeStackParamList } from '@/navigation/types.tsx';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export const HomeStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen
        name="AboutCompanyScreen"
        component={AboutCompanyScreen}
        options={SCREEN_OPTIONS}
      />
      <Stack.Screen
        name="LicensesScreen"
        component={LicensesScreen}
        options={SCREEN_OPTIONS}
      />
      {/*News Stack*/}
      <Stack.Screen
        name="NewsStack"
        component={NewsStack}
        options={SCREEN_OPTIONS}
      />
    </Stack.Navigator>
  );
};
