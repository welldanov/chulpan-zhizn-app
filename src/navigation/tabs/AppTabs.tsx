import React from 'react';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { BottomTabBar } from '@/navigation/tabs/BottomTabBar.tsx';

import { HomeStack } from '@/navigation/stack/HomeStack.tsx';
import { ProductsStack } from '@/navigation/stack/ProductsStack.tsx';
import { InfoStack } from '@/navigation/stack/InfoStack.tsx';
import { ContactsStack } from '@/navigation/stack/ContactsStack.tsx';

const Tab = createBottomTabNavigator();

const renderTabBar = (props: BottomTabBarProps) => <BottomTabBar {...props} />;

export const AppTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName={'HomeTab'}
      screenOptions={{
        headerShown: false,
      }}
      tabBar={renderTabBar}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{ popToTopOnBlur: true }}
      />
      <Tab.Screen
        name="ProductsTab"
        component={ProductsStack}
        options={{ popToTopOnBlur: true }}
      />
      <Tab.Screen
        name="InfoTab"
        component={InfoStack}
        options={{ popToTopOnBlur: true }}
      />
      <Tab.Screen
        name="ContactsTab"
        component={ContactsStack}
        options={{ popToTopOnBlur: true }}
      />
    </Tab.Navigator>
  );
};
